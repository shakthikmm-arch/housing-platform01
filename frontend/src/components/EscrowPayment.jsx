import React, { useState } from 'react'

function EscrowPayment({ amount, propertyTitle, onComplete }) {
  const [step, setStep] = useState('initial') // initial, processing, success

  const handlePay = () => {
    setStep('processing')
    setTimeout(() => {
      setStep('success')
      if (onComplete) setTimeout(onComplete, 2000)
    }, 2500)
  }

  return (
    <div className="glass" style={{padding: '2rem', textAlign: 'center', maxWidth: '400px', margin: '2rem auto', border: '1px solid var(--primary)'}}>
      {step === 'initial' && (
        <>
          <h2 style={{color: 'var(--primary)'}}>Secure Escrow 🛡️</h2>
          <p style={{marginTop: '1rem', fontSize: '0.9rem'}}>You are paying the security deposit for <strong>{propertyTitle}</strong>.</p>
          <div style={{fontSize: '2rem', fontWeight: '800', margin: '1.5rem 0'}}>₹{amount.toLocaleString()}</div>
          <p style={{fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1.5rem'}}>
            Funds will be held in escrow and released to the owner only after you move in.
          </p>
          <button onClick={handlePay} className="btn btn-primary" style={{width: '100%'}}>Pay Securely</button>
        </>
      )}

      {step === 'processing' && (
        <div style={{padding: '2rem'}}>
           <div className="loader" style={{margin: '0 auto'}}></div>
           <h3 style={{marginTop: '1.5rem'}}>Verifying Transaction...</h3>
           <p style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Connecting to secure gateway</p>
        </div>
      )}

      {step === 'success' && (
        <div style={{padding: '2rem'}}>
           <div style={{fontSize: '4rem', color: 'var(--accent)'}}>✓</div>
           <h2 style={{color: 'var(--accent)'}}>Payment Successful!</h2>
           <p style={{marginTop: '1rem'}}>Your deposit is now secured in escrow.</p>
        </div>
      )}
    </div>
  )
}

export default EscrowPayment
