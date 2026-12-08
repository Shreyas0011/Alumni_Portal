import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { User, LIST_COLLECTIONS, Setting, Message } from './models/index.js';
import { writeList, writeSetting } from './routes/data.js';
import {
  initialAchievements, initialPosts, initialPendingProfiles, initialAlumniList,
  initialBroadcasts, initialEvents, initialAutomationSettings, initialJobs,
  initialVolunteering, initialInterviews, upcomingSampleEvents,
} from '../src/data/seedData.js';

const getDemoPassword = () => process.env.SEED_DEMO_PASSWORD || '';

/* One sign-in email per role (RBAC). All use SEED_DEMO_PASSWORD from server/.env.
   Alumni sign in with their own registered email (e.g. the seeded alumni list). */
export const ROLE_ACCOUNTS = [
  { email: 'superadmin@startsmart.edu', institutionalId: 'SS-SUP-001', name: 'Super Admin', role: 'superadmin' },
  { email: 'admin@startsmart.edu', institutionalId: 'SS-ADM-001', name: 'Dean of Commerce / Admin', role: 'admin' },
  { email: 'professor@startsmart.edu', institutionalId: 'SS-PRF-001', name: 'Prof. Demo Faculty', role: 'professor' },
  { email: 'student@startsmart.edu', institutionalId: 'SS-STU-001', name: 'Demo Student', role: 'student', profileStatus: 'incomplete' },
];

const SEEDED_DEMO_EMAILS = [
  ...ROLE_ACCOUNTS.map((a) => a.email.toLowerCase()),
  ...initialAlumniList.map((p) => p.email?.toLowerCase()).filter(Boolean),
  ...initialPendingProfiles.map((p) => p.email?.toLowerCase()).filter(Boolean),
];

/**
 * Seeds an empty database with the portal's starter content and demo accounts.
 * Demo credentials come from server/.env (SEED_*), never from source code.
 * Runs only when the users collection is empty, so it never overwrites real data.
 */
// Sample volunteering posts belong to the faculty account, so a professor can manage them
async function withFaculty(items) {
  const prof = await User.findOne({ role: 'professor' }).lean();
  return items.map((i) => (i.postedById === 'faculty' && prof ? { ...i, postedById: String(prof._id) } : i));
}

export async function seedIfEmpty({ force = false } = {}) {
  if (!force && (await User.estimatedDocumentCount()) > 0) return false;

  const demoPassword = getDemoPassword();
  if (!demoPassword) {
    console.warn('[seed] SEED_DEMO_PASSWORD missing in server/.env — skipping seed.');
    return false;
  }

  if (force) {
    await Promise.all([
      User.deleteMany({}),
      Setting.deleteMany({}),
      ...Object.values(LIST_COLLECTIONS).map((M) => M.deleteMany({})),
    ]);
  }

  const passwordHash = await bcrypt.hash(demoPassword, 10);

  const staff = ROLE_ACCOUNTS.map((a) => ({ ...a, passwordHash }));

  // Every seeded alumnus and pending applicant can sign in with the demo password,
  // so the approval flow can be tried end to end.
  const people = [...initialAlumniList, ...initialPendingProfiles];
  const seen = new Set();
  const alumniUsers = people
    .filter((p) => p.email && !seen.has(p.email.toLowerCase()) && seen.add(p.email.toLowerCase()))
    .map((p) => ({
      email: p.email.toLowerCase(),
      name: p.name,
      role: 'alumni',
      passwordHash,
      profileStatus: initialAlumniList.includes(p) ? 'approved' : 'pending',
      batch: p.batch || p.eduEndYear,
      branch: p.branch || p.degree,
    }));

  await User.insertMany([...staff, ...alumniUsers]);

  await writeList('achievements', initialAchievements);
  await writeList('posts', initialPosts);
  await writeList('pendingProfiles', initialPendingProfiles);
  await writeList('alumniList', initialAlumniList);
  await writeList('broadcasts', initialBroadcasts);
  await writeList('events', [...initialEvents, ...upcomingSampleEvents]);
  await writeList('jobs', initialJobs);
  await writeList('volunteering', await withFaculty(initialVolunteering));
  await writeList('interviews', initialInterviews);
  await writeList('notifications', []);
  await writeList('birthdayLogs', []);
  await writeSetting('automationSettings', initialAutomationSettings);
  await writeSetting('wishedAlumni', {});

  console.log(`[seed] Seeded ${staff.length + alumniUsers.length} users and portal content.`);
  return true;
}

/* Bump when adding a new one-time fix below; databases that already ran the
   current version skip them all with a single lookup. */
const ONE_TIME_FIXES_VERSION = 1;

/**
 * Data fixes run at start-up. On a sleeping free host (Render) the server
 * restarts after every idle spell, and the first sign-in waits for this to
 * finish, so it must stay cheap:
 *  - one-time fixes (renames, removed features, old images) run once per
 *    database and are recorded in Settings;
 *  - the remaining checks are batched and run in parallel.
 */
export async function migrateData() {
  const doneFixes = await Setting.findOne({ key: '_oneTimeFixesVersion' }).lean();
  if ((doneFixes?.value ?? 0) < ONE_TIME_FIXES_VERSION) {
    await runOneTimeFixes();
    await Setting.updateOne(
      { key: '_oneTimeFixesVersion' },
      { $set: { value: ONE_TIME_FIXES_VERSION } },
      { upsert: true }
    );
  }

  await Promise.all([
    // Sample messages and volunteering need the role accounts to exist first
    ensureRoleAccounts().then(() => Promise.all([seedSampleMessages(), seedLaterLists()])),
    ensureUpcomingEvents(),
  ]);
}

/* Fixes that only ever need to run once per database (all idempotent). */
async function runOneTimeFixes() {
  // Prototype rebrand: move the demo accounts from @transcendgroup.org to
  // @startsmart.edu in place (same account, password and history)
  await moveToStartSmartEmails();
  await renameToStartSmart();

  // PIN sign-in was removed: drop the old warden / mess staff accounts
  const removed = await User.collection.deleteMany({ role: { $in: ['warden', 'mess'] } });
  if (removed.deletedCount) console.log(`[migrate] Removed ${removed.deletedCount} PIN-only account(s).`);
  await User.collection.updateMany({ pinHash: { $exists: true } }, { $unset: { pinHash: '' } });

  // Replace the old text-baked placeholder event images (they got cropped in
  // the layout) with real photos or with the drawn cover (empty image)
  const Events = LIST_COLLECTIONS.events;
  const stale = await Events.find({ image: /placehold\.co/i }).lean();
  if (stale.length) {
    const replacements = Object.fromEntries(initialEvents.map((e) => [e.id, e.image]));
    await Promise.all(
      stale.map((e) => Events.updateOne({ id: e.id }, { $set: { image: replacements[e.id] ?? '' } }))
    );
    console.log(`[migrate] Updated ${stale.length} event image(s).`);
  }
}

/* RBAC: every role has its sign-in account (never overwrites existing ones),
   and the seeded demo accounts follow SEED_DEMO_PASSWORD when it changes. */
async function ensureRoleAccounts() {
  const demoPassword = getDemoPassword();
  if (!demoPassword) return;
  const pwFingerprint = crypto.createHash('sha256').update(demoPassword).digest('hex');
  const [existing, savedFp] = await Promise.all([
    User.find({ email: { $in: ROLE_ACCOUNTS.map((a) => a.email) } }, { email: 1 }).lean(),
    Setting.findOne({ key: '_demoPasswordFingerprint' }).lean(),
  ]);
  const missing = ROLE_ACCOUNTS.filter((a) => !existing.some((u) => u.email === a.email));
  const passwordChanged = savedFp?.value !== pwFingerprint;
  if (!missing.length && !passwordChanged) return;

  const passwordHash = await bcrypt.hash(demoPassword, 10);
  if (missing.length) {
    await User.insertMany(missing.map((account) => ({ ...account, passwordHash })));
    missing.forEach((a) => console.log(`[migrate] Created ${a.role} account ${a.email}`));
  }
  if (passwordChanged) {
    const res = await User.updateMany(
      { email: { $in: SEEDED_DEMO_EMAILS } },
      { $set: { passwordHash } }
    );
    await Setting.updateOne(
      { key: '_demoPasswordFingerprint' },
      { $set: { value: pwFingerprint } },
      { upsert: true }
    );
    if (res.modifiedCount) {
      console.log(`[migrate] Synced default demo password for ${res.modifiedCount} seeded account(s).`);
    }
  }
}

/* Keep something on the calendar: add the sample upcoming events when every
   event in the database is already in the past. */
async function ensureUpcomingEvents() {
  const Events = LIST_COLLECTIONS.events;
  const today = new Date().toISOString().slice(0, 10);
  if (await Events.exists({ date: { $gte: today } })) return;
  const events = await Events.find({}, { id: 1 }).lean();
  const known = new Set(events.map((e) => e.id));
  const add = upcomingSampleEvents.filter((e) => !known.has(e.id));
  if (!add.length) return;
  await Events.insertMany(add.map((e, i) => ({ ...e, _order: events.length + i })));
  console.log(`[migrate] Added ${add.length} upcoming sample event(s).`);
}

/* Lists added after launch (jobs & referrals, volunteering, interviews):
   seed sample content once. */
async function seedLaterLists() {
  await Promise.all(
    [['jobs', initialJobs], ['volunteering', initialVolunteering], ['interviews', initialInterviews]].map(async ([key, items]) => {
      if (await LIST_COLLECTIONS[key].estimatedDocumentCount()) return;
      await writeList(key, key === 'volunteering' ? await withFaculty(items) : items);
      console.log(`[migrate] Added ${items.length} sample ${key} item(s).`);
    })
  );
}

/* Sample conversations between the demo accounts, so Messages isn't empty.
   Added once per database. */
const SAMPLE_THREADS = [
  ['student@startsmart.edu', 'priya@goldman.com', [
    ['a', 'Hi Priya! I’m a final-year B.Com student. Could I ask you a few questions about breaking into investment banking?'],
    ['b', 'Of course! Happy to help. What would you like to know?'],
    ['a', 'How much financial modelling should I know before applying for analyst roles?'],
    ['b', 'Be comfortable building a 3-statement model and a simple DCF. I can share the practice case we use — request a session on the Mentorship page and we’ll go through it.'],
  ]],
  ['student@startsmart.edu', 'rahul@kpmg.com', [
    ['a', 'Hello Rahul, I saw your Audit Associate posting. Is the role open to students finishing CA Inter this year?'],
    ['b', 'Yes, CA Inter candidates are welcome. Send a referral request from the Jobs page with your resume and I’ll forward it.'],
  ]],
  ['professor@startsmart.edu', 'priya@goldman.com', [
    ['a', 'Priya, thank you for signing up for the guest lecture. Could we fix the topic as “A day in investment banking”?'],
    ['b', 'Sounds perfect, Professor. I’ll keep it to 45 minutes with time for questions.'],
    ['a', 'Great. The final-year batch is very excited. I’ll send the room details closer to the date.'],
  ]],
  ['priya@goldman.com', 'rahul@kpmg.com', [
    ['a', 'Rahul! It’s been a while. Are you coming to the year-end networking night?'],
    ['b', 'Wouldn’t miss it. I’m bringing two people from our audit team who want to hire juniors.'],
    ['a', 'Brilliant — I’ll introduce you to the placement cell there.'],
  ]],
  ['admin@startsmart.edu', 'priya@goldman.com', [
    ['a', 'Hi Priya, we’re putting together alumni speakers for the FinTech summit in January. Would you be open to joining a panel?'],
    ['b', 'Yes, happy to. Please share the panel topic and timings.'],
  ]],
  ['student@startsmart.edu', 'professor@startsmart.edu', [
    ['a', 'Good morning, Professor. I’ve uploaded my resume in the Career Hub for review — could you take a look when you have time?'],
    ['b', 'Morning! I’ll review it this week. Make sure your internship section lists the results, not just the tasks.'],
  ]],
];

async function uidForEmail(email) {
  const user = await User.findOne({ email }).lean();
  if (!user) return null;
  if (user.role !== 'alumni') return { uid: String(user._id), name: user.name };
  const a = await LIST_COLLECTIONS.alumniList.findOne({ email }).lean();
  return a ? { uid: a.id, name: a.name } : null;
}

async function seedSampleMessages() {
  // One-time: a flag (not "no messages yet") so real chats don't block it
  if (await Setting.exists({ key: '_sampleMessagesSeeded' })) return;
  const docs = [];
  let threadIndex = 0;
  for (const [emailA, emailB, lines] of SAMPLE_THREADS) {
    const [a, b] = await Promise.all([uidForEmail(emailA), uidForEmail(emailB)]);
    if (!a || !b) continue;
    // Spread threads over the last few days; messages a few minutes apart
    const start = Date.now() - (threadIndex * 26 + 3) * 3600 * 1000;
    lines.forEach(([who, text], i) => {
      const from = who === 'a' ? a : b;
      const to = who === 'a' ? b : a;
      const at = new Date(start + i * 7 * 60 * 1000);
      docs.push({ from: from.uid, fromName: from.name, to: to.uid, toName: to.name, text, read: i < lines.length - 1, createdAt: at, updatedAt: at });
    });
    threadIndex += 1;
  }
  if (!docs.length) return;
  await Message.insertMany(docs, { timestamps: false });
  await Setting.updateOne({ key: '_sampleMessagesSeeded' }, { $set: { value: true } }, { upsert: true });
  console.log(`[migrate] Added ${docs.length} sample message(s) in ${threadIndex} conversation(s).`);
}

/* Prototype rebrand: "Transcend …" names saved in earlier data become
   "Start Smart …". Sign-in emails are left alone so accounts keep working. */
async function renameToStartSmart() {
  const swap = (v) => (typeof v === 'string' ? v.replace(/Transcend/g, 'Start Smart') : v);
  let changed = 0;
  for (const key of ['alumniList', 'pendingProfiles', 'events', 'broadcasts', 'posts', 'achievements']) {
    const Model = LIST_COLLECTIONS[key];
    const docs = await Model.find({}).lean();
    for (const doc of docs) {
      const set = {};
      for (const [field, value] of Object.entries(doc)) {
        if (field === '_id' || field === 'email') continue;
        if (typeof value === 'string' && value.includes('Transcend')) set[field] = swap(value);
      }
      if (Object.keys(set).length) { await Model.updateOne({ _id: doc._id }, { $set: set }); changed += 1; }
    }
  }
  const settings = await Setting.find({}).lean();
  for (const st of settings) {
    const json = JSON.stringify(st.value ?? null);
    if (json && json.includes('Transcend')) {
      await Setting.updateOne({ _id: st._id }, { $set: { value: JSON.parse(json.replace(/Transcend/g, 'Start Smart')) } });
      changed += 1;
    }
  }
  if (changed) console.log(`[migrate] Renamed Transcend to Start Smart in ${changed} record(s).`);
}

const OLD_DOMAIN = '@transcendgroup.org';
const NEW_DOMAIN = '@startsmart.edu';

async function moveToStartSmartEmails() {
  const users = (await User.find({ email: /@transcendgroup\.org$/ })).filter((u) => u.email.endsWith(OLD_DOMAIN));
  let moved = 0;
  for (const u of users) {
    const email = u.email.replace(OLD_DOMAIN, NEW_DOMAIN);
    if (await User.exists({ email })) continue; // already moved / taken
    u.email = email;
    if (u.institutionalId?.startsWith('TGI-')) u.institutionalId = u.institutionalId.replace(/^TGI-/, 'SS-');
    await u.save();
    moved += 1;
  }
  // Copies of those emails inside saved items (e.g. referral requests)
  let items = 0;
  for (const key of Object.keys(LIST_COLLECTIONS)) {
    const Model = LIST_COLLECTIONS[key];
    const docs = await Model.find({}).lean();
    for (const doc of docs) {
      const json = JSON.stringify(doc);
      if (!json.includes(OLD_DOMAIN)) continue;
      const rest = JSON.parse(json.split(OLD_DOMAIN).join(NEW_DOMAIN));
      delete rest._id;
      await Model.updateOne({ _id: doc._id }, { $set: rest });
      items += 1;
    }
  }
  if (moved || items) console.log(`[migrate] Moved ${moved} account(s) to ${NEW_DOMAIN}; updated ${items} saved item(s).`);
}
