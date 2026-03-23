import React from 'react'

function ComparisonModal({ items, onClose }) {
  if (items.length === 0) return null;

  return (
    <div className="glass" style={{
      position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
      width: '95%', maxWidth: '1000px', zIndex: 3000, 
      padding: '2rem', maxHeight: '90vh', overflowY: 'auto'
    }}>
      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '2rem'}}>
        <h2>Compare Properties</h2>
        <button onClick={onClose} className="btn" style={{background: 'rgba(255,255,255,0.1)'}}>Close</button>
      </div>

      <div style={{display: 'flex', gap: '1rem', overflowX: 'auto'}}>
        {items.map(item => (
          <div key={item.id} className="glass" style={{flex: 1, minWidth: '250px', padding: '1rem'}}>
             <div style={{height: '150px', background: 'linear-gradient(45deg, #1e293b, #334155)', borderRadius: '8px'}}></div>
             <h3 style={{margin: '1rem 0'}}>{item.title}</h3>
             <div style={{display: 'grid', gap: '0.8rem'}}>
                <div className="glass" style={{padding: '0.5rem'}}>
                   <label style={{fontSize: '0.7rem', color: 'var(--text-muted)'}}>Price</label>
                   <div>₹{item.price.toLocaleString()}/mo</div>
                </div>
                <div className="glass" style={{padding: '0.5rem'}}>
                   <label style={{fontSize: '0.7rem', color: 'var(--text-muted)'}}>Type</label>
                   <div>{item.type}</div>
                </div>
                <div className="glass" style={{padding: '0.5rem'}}>
                   <label style={{fontSize: '0.7rem', color: 'var(--text-muted)'}}>Location</label>
                   <div>{item.location}</div>
                </div>
                <div className="glass" style={{padding: '0.5rem'}}>
                   <label style={{fontSize: '0.7rem', color: 'var(--text-muted)'}}>Security Deposit</label>
                   <div>₹{(item.price * 2).toLocaleString()}</div>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ComparisonModal
