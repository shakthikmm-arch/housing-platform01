import React from 'react'

function ReferralBanner() {
  return (
    <div className="glass" style={{
      marginTop: '3rem', 
      padding: '2rem', 
      textAlign: 'center', 
      background: 'linear-gradient(45deg, rgba(99, 102, 241, 0.2), rgba(16, 185, 129, 0.2))',
      border: '1px solid var(--accent)'
    }}>
      <h2 style={{color: 'var(--accent)'}}>Invite Friends, Save on Brokerage! 🚀</h2>
      <p style={{marginTop: '0.5rem', color: 'var(--text-main)'}}>
        Share your referral link with a friend. If they list or book a property, both of you get premium verification for free.
      </p>
      <div style={{marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center'}}>
        <input 
          readOnly 
          className="search-input" 
          value="nobrokerhub.com/ref/shakthi123" 
          style={{maxWidth: '300px'}}
        />
        <button className="btn btn-primary" onClick={() => alert("Copied to clipboard!")}>Copy Link</button>
      </div>
    </div>
  )
}

export default ReferralBanner
