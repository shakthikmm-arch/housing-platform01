import React, { useState, useEffect } from 'react'
import axios from 'axios'
import EscrowPayment from './EscrowPayment'

function SeekerDashboard() {
  const [bookings, setBookings] = useState([])
  const [saved, setSaved] = useState([])
  const [view, setView] = useState('bookings') // 'bookings' or 'saved'
  const [payProperty, setPayProperty] = useState(null)

  const fetchData = async () => {
    try {
      const bRes = await axios.get('/api/bookings/seeker/1')
      setBookings(bRes.data)
      const sRes = await axios.get('/api/saved/user/1')
      setSaved(sRes.data)
    } catch (error) {
      setBookings([{ id: 1, property: { title: 'Modern PG', price: 8000 }, status: 'ACCEPTED', bookingDate: '2026-03-21' }])
      setSaved([{ id: 1, property: { title: 'Luxury Flat', price: 25000, location: 'Indiranagar' } }])
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className="glass card-content" style={{marginTop: '2rem'}}>
      {payProperty ? (
        <div style={{position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', zIndex: 5000, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
           <div style={{background: 'var(--bg-dark)', borderRadius: '1rem', padding: '1rem'}}>
              <EscrowPayment 
                amount={payProperty.price * 2} 
                propertyTitle={payProperty.title} 
                onComplete={() => setPayProperty(null)} 
              />
              <button onClick={() => setPayProperty(null)} className="btn" style={{marginTop: '1rem', width: '100%', background: 'transparent', color: 'white'}}>Cancel</button>
           </div>
        </div>
      ) : null}

      <div style={{display: 'flex', gap: '1rem', marginBottom: '1.5rem'}}>
        <button onClick={() => setView('bookings')} className={`btn ${view === 'bookings' ? 'btn-primary' : ''}`} style={{background: view === 'bookings' ? '' : 'rgba(255,255,255,0.1)'}}>My Bookings</button>
        <button onClick={() => setView('saved')} className={`btn ${view === 'saved' ? 'btn-primary' : ''}`} style={{background: view === 'saved' ? '' : 'rgba(255,255,255,0.1)'}}>Saved Listings</button>
      </div>

      {view === 'bookings' ? (
        <div>
          <h2>Booking Requests</h2>
          <div style={{marginTop: '1rem'}}>
            {bookings.map(b => (
              <div key={b.id} className="glass" style={{padding: '1rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <div>
                  <div style={{fontWeight: '700'}}>{b.property.title}</div>
                  <div style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>{b.status === 'ACCEPTED' ? '✓ Accepted by Owner' : `Requested on: ${b.bookingDate}`}</div>
                </div>
                <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
                  {b.status === 'ACCEPTED' && (
                    <button 
                      onClick={() => setPayProperty(b.property)}
                      className="btn btn-primary" 
                      style={{fontSize: '0.8rem', padding: '0.5rem 1rem'}}
                    >
                      Pay Deposit
                    </button>
                  )}
                  <div className="card-price" style={{fontSize: '0.9rem', color: b.status === 'PENDING' ? 'var(--primary)' : 'var(--accent)'}}>{b.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <h2>Saved Properties</h2>
          <div className="grid" style={{marginTop: '1rem'}}>
            {saved.map(s => (
              <div key={s.id} className="card glass" style={{padding: '1rem'}}>
                <div style={{fontWeight: '700'}}>{s.property.title}</div>
                <div style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>{s.property.location}</div>
                <div className="card-price" style={{marginTop: '0.5rem', color: 'var(--accent)'}}>₹{s.property.price.toLocaleString()}/mo</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default SeekerDashboard
