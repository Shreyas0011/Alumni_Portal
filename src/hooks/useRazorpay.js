/**
 * useRazorpay - Shared hook to launch Razorpay checkout for event payments.
 *
 * Usage:
 *   const pay = useRazorpay();
 *   pay({ amount: 500, name: 'Event Title', user, onSuccess });
 *
 * NOTE: Set VITE_RAZORPAY_KEY in your local .env or Vercel environment variables.
 */
const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY || '';

const useRazorpay = () => {
  const openCheckout = ({ amount, eventTitle, description, user, onSuccess, onFailure }) => {
    if (!RAZORPAY_KEY) {
      if (onFailure) onFailure('Razorpay key is not configured (VITE_RAZORPAY_KEY).');
      return;
    }
    if (typeof window.Razorpay === 'undefined') {
      alert('Razorpay SDK failed to load. Please check your internet connection and try again.');
      return;
    }

    const options = {
      key: RAZORPAY_KEY,
      amount: amount * 100,          // Razorpay expects paise
      currency: 'INR',
      name: 'Start Smart Alumni Portal',
      description: description || eventTitle,
      handler: function (response) {
        // Called when payment is successful
        if (onSuccess) onSuccess(response);
      },
      prefill: {
        name: user?.name || '',
        email: user?.email || '',
        contact: user?.phone || '',
      },
      notes: {
        event: eventTitle,
      },
      theme: {
        color: '#1d4ed8',
      },
      modal: {
        ondismiss: function () {
          if (onFailure) onFailure('Payment cancelled by user.');
        },
      },
    };

    const rzp = new window.Razorpay(options);

    rzp.on('payment.failed', function (response) {
      if (onFailure) onFailure(response.error.description);
    });

    rzp.open();
  };

  return openCheckout;
};

export default useRazorpay;
