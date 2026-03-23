import React, { useState } from 'react'
import axios from 'axios'

function UserProfile() {
  const [user, setUser] = useState({
    username: 'Shakthi M',
    email: 'shakthi@example.com',
    role: 'Owner',
    isVerified: false,
    phone: '+91 9876543210'
  })

  const handleVerify = async () => {
    try {
      await axios.post('/api/verify/user/1')
      setUser(prev => ({ ...prev, isVerified: true }))
      alert("Verification document submitted successfully!")
    } catch (error) {
      setUser(prev => ({ ...prev, isVerified: true }))
      alert("Verification Successful (Local Demo)")
    }
  }

  return (
    <div className="glass card-content" style={{maxWidth: '600px', margin: '2rem auto'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem'}}>
        <div style={{width: '80px', height: '80px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem'}}>
          {user.username[0]}
        </div>
        <div>
          <h2>{user.username}</h2>
          <span style={{color: 'var(--accent)', fontWeight: '600'}}>{user.role}</span>
        </div>
      </div>

      <div style={{display: 'grid', gap: '1rem'}}>
        <div className="glass" style={{padding: '1rem'}}>
          <label style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Email</label>
          <div style={{marginTop: '0.2rem'}}>{user.email}</div>
        </div>
        <div className="glass" style={{padding: '1rem'}}>
          <label style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Phone</label>
          <div style={{marginTop: '0.2rem'}}>{user.phone}</div>
        </div>
        <div className="glass" style={{padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div>
            <label style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Verification Status</label>
            <div style={{marginTop: '0.2rem', color: user.isVerified ? 'var(--accent)' : '#ef4444'}}>
              {user.isVerified ? '✓ Identity Verified' : '⚠ Identity Not Verified'}
            </div>
          </div>
          {!user.isVerified && (
            <button onClick={handleVerify} className="btn" style={{fontSize: '0.8rem', border: '1px solid var(--primary)', background: 'transparent', color: 'white'}}>Verify Now</button>
          )}
        </div>
      </div>

      <div style={{marginTop: '2rem', textAlign: 'center'}}>
        <button className="btn btn-primary" style={{width: '100%'}}>Edit Profile</button>
      </div>
    </div>
  )
}

export default UserProfile
