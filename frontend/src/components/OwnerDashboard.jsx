import React, { useState, useEffect } from 'react'
import axios from 'axios'

function OwnerDashboard() {
  const [requests, setRequests] = useState([])
  const [stats, setStats] = useState({ totalBookings: 0, totalSaves: 0 })

  const fetchRequests = async () => {
    try {
      const bRes = await axios.get('/api/bookings/owner/1')
      setRequests(bRes.data)
      const aRes = await axios.get('/api/analytics/owner/1')
      setStats(aRes.data)
    } catch (error) {
      console.error("Error fetching data", error)
      setRequests([{ id: 1, property: { title: 'Luxury Flat' }, seeker: { username: 'john_doe' }, status: 'PENDING' }])
      setStats({ totalBookings: 1, totalSaves: 5 })
    }
  }

  useEffect(() => {
    fetchRequests()
  }, [])

  const handleStatusUpdate = async (id, status) => {
    try {
      await axios.patch(`/api/bookings/${id}/status`, { status })
      alert(`Booking ${status}`)
      fetchRequests()
    } catch (error) {
      alert(`Booking ${status} (Local Demo)`)
    }
  }

  return (
    <div className="glass card-content" style={{marginTop: '2rem'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
        <h2>Property Management</h2>
        <div style={{display: 'flex', gap: '1rem'}}>
          <div className="glass" style={{padding: '0.8rem 1.5rem', textAlign: 'center'}}>
             <div style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Active Requests</div>
             <div style={{fontSize: '1.2rem', fontWeight: '700', color: 'var(--accent)'}}>{stats.totalBookings}</div>
          </div>
          <div className="glass" style={{padding: '0.8rem 1.5rem', textAlign: 'center'}}>
             <div style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Potential Tenants</div>
             <div style={{fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)'}}>{stats.totalSaves}</div>
          </div>
        </div>
      </div>
      
      <h3>Recent Requests</h3>
      <div style={{marginTop: '1rem'}}>
        {requests.map(req => (
          <div key={req.id} className="glass" style={{padding: '1rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div>
              <div style={{fontWeight: '700'}}>{req.property.title}</div>
              <div style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Requested by: {req.seeker.username}</div>
            </div>
            <div style={{display: 'flex', gap: '0.5rem'}}>
              {req.status === 'PENDING' ? (
                <>
                  <button onClick={() => handleStatusUpdate(req.id, 'CONFIRMED')} className="btn btn-primary" style={{padding: '0.5rem 1rem', background: 'var(--accent)'}}>Accept</button>
                  <button onClick={() => handleStatusUpdate(req.id, 'REJECTED')} className="btn btn-primary" style={{padding: '0.5rem 1rem', background: '#ef4444'}}>Reject</button>
                </>
              ) : (
                <div className="card-price">{req.status}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default OwnerDashboard
