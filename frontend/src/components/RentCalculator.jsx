import React, { useState } from 'react'

function RentCalculator({ rent }) {
  const [months, setMonths] = useState(6)
  const deposit = rent * 2
  const maintenance = 1500
  const totalMoveIn = rent + deposit + maintenance
  const totalStay = (rent + maintenance) * months + deposit

  return (
    <div className="glass" style={{padding: '1.5rem', marginTop: '2rem', border: '1px solid var(--accent)'}}>
      <h3 style={{color: 'var(--accent)'}}>Cost Calculator 🧮</h3>
      <div style={{marginTop: '1rem', display: 'grid', gap: '0.8rem', fontSize: '0.9rem'}}>
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
          <span>Monthly Rent:</span>
          <span>₹{rent.toLocaleString()}</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
          <span>Security Deposit (2x):</span>
          <span>₹{deposit.toLocaleString()}</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
          <span>Est. Maintenance:</span>
          <span>₹{maintenance.toLocaleString()}</span>
        </div>
        <hr style={{opacity: 0.1}} />
        <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: '800', fontSize: '1rem'}}>
          <span>Total Move-in Cost:</span>
          <span>₹{totalMoveIn.toLocaleString()}</span>
        </div>
        
        <div style={{marginTop: '1.5rem'}}>
           <label style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Stay Duration: {months} months</label>
           <input 
             type="range" 
             min="1" max="24" 
             value={months} 
             onChange={e => setMonths(parseInt(e.target.value))}
             style={{width: '100%', marginTop: '0.5rem'}}
           />
           <div style={{marginTop: '0.5rem', textAlign: 'right', fontWeight: '700'}}>
             Total Exp. for {months} months: ₹{totalStay.toLocaleString()}
           </div>
        </div>
      </div>
    </div>
  )
}

export default RentCalculator
