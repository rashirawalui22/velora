export function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true)
      return
    }

    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

export function openRazorpayCheckout({
  keyId,
  amount,
  currency,
  orderId,
  orderNumber,
  user,
  onSuccess,
  onDismiss,
}) {
  const options = {
    key: keyId,
    amount,
    currency,
    name: 'Velora',
    description: `Order ${orderNumber || ''}`.trim(),
    order_id: orderId,
    prefill: {
      name: user?.name || '',
      email: user?.email || '',
    },
    theme: {
      color: '#1B1B1B',
    },
    handler: onSuccess,
    modal: {
      ondismiss: onDismiss,
    },
  }

  const rzp = new window.Razorpay(options)
  rzp.open()
  return rzp
}
