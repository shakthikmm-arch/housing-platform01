import React from 'react'

function LocationInsights({ location }) {
  const scores = {
    safety: 8.5,
    transport: 9.0,
    lifestyle: 7.8,
    nearby: ['Metro Station (5 min)', 'Starbucks (2 min)', 'University Gate (10 min)']
  }

  return (
    <div className="glass" style={{padding: '1.5rem', marginTop: '2rem', border: '1px solid var(--primary)'}}>
      <h3>Location Insights 📍</h3>
      <div style={{marginTop: '1rem', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', textAlign: 'center'}}>
        <div className="glass" style={{padding: '1rem'}}>
           <div style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Safety</div>
           <div style={{fontSize: '1.2rem', fontWeight: '800', color: 'var(--accent)'}}>{scores.safety}/10</div>
        </div>
        <div className="glass" style={{padding: '1rem'}}>
           <div style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Transport</div>
           <div style={{fontSize: '1.2rem', fontWeight: '800', color: 'var(--primary)'}}>{scores.transport}/10</div>
        </div>
        <div className="glass" style={{padding: '1rem'}}>
           <div style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Lifestyle</div>
           <div style={{fontSize: '1.2rem', fontWeight: '800', color: '#f59e0b'}}>{scores.lifestyle}/10</div>
        </div>
      </div>
      
      <div style={{marginTop: '1.5rem'}}>
        <h4 style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Nearby Landmarks in {location}:</h4>
        <ul style={{marginTop: '0.5rem', paddingLeft: '1.2rem', fontSize: '0.9rem'}}>
          {scores.nearby.map((n, i) => <li key={i} style={{marginBottom: '0.3rem'}}>{n}</li>)}
        </ul>
      </div>
    </div>
  )
}

export default LocationInsights
