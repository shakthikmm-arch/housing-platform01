import React, { useState } from 'react'
import axios from 'axios'

function PropertyForm({ onPropertyCreated }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    type: 'PG',
    price: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/api/properties', formData)
      alert("Property Listed Successfully!")
      setFormData({ title: '', description: '', location: '', type: 'PG', price: '' })
      if(onPropertyCreated) onPropertyCreated()
    } catch (error) {
       console.error("Error listing property", error)
    }
  }

  return (
    <div className="glass card-content" style={{maxWidth: '500px', margin: '2rem auto'}}>
      <h2 style={{marginBottom: '1.5rem'}}>List Your Property</h2>
      <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
        <input 
          className="search-input" 
          placeholder="Property Title" 
          value={formData.title} 
          onChange={e => setFormData({...formData, title: e.target.value})} 
          required
        />
        <textarea 
          className="search-input" 
          placeholder="Description" 
          style={{height: '100px'}}
          value={formData.description} 
          onChange={e => setFormData({...formData, description: e.target.value})} 
        />
        <input 
          className="search-input" 
          placeholder="Location (Area, City)" 
          value={formData.location} 
          onChange={e => setFormData({...formData, location: e.target.value})} 
          required
        />
        <select 
          className="search-input" 
          value={formData.type} 
          onChange={e => setFormData({...formData, type: e.target.value})}
        >
          <option value="PG">PG</option>
          <option value="Flat">Flat</option>
          <option value="Room">Single Room</option>
        </select>
        <input 
          className="search-input" 
          type="number" 
          placeholder="Monthly Rent (₹)" 
          value={formData.price} 
          onChange={e => setFormData({...formData, price: e.target.value})} 
          required
        />
        <div className="glass" style={{padding: '1rem', borderStyle: 'dashed', textAlign: 'center'}}>
           <label style={{cursor: 'pointer'}}>
             <span style={{color: 'var(--primary)'}}>Click to upload images</span>
             <input type="file" style={{display: 'none'}} multiple accept="image/*" />
           </label>
           <p style={{fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.5rem'}}>Supports JPG, PNG up to 5MB</p>
        </div>
        <button type="submit" className="btn btn-primary">Publish Listing</button>
      </form>
    </div>
  )
}

export default PropertyForm
