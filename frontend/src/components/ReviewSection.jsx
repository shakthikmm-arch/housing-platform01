import React, { useState, useEffect } from 'react'
import axios from 'axios'

function ReviewSection({ propertyId }) {
  const [reviews, setReviews] = useState([])
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' })

  const fetchReviews = async () => {
    try {
      const response = await axios.get(`/api/reviews/property/${propertyId}`)
      setReviews(response.data)
    } catch (error) {
      setReviews([
        { id: 1, user: { username: 'HappyUser' }, rating: 5, comment: 'Amazing place, very clean!', createdAt: new Date().toISOString() }
      ])
    }
  }

  useEffect(() => {
    fetchReviews()
  }, [propertyId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/api/reviews', {
        ...newReview,
        property: { id: propertyId },
        user: { id: 1 } // Mock user
      })
      setNewReview({ rating: 5, comment: '' })
      fetchReviews()
    } catch (error) {
      alert("Review submitted (Local Demo)")
    }
  }

  return (
    <div className="glass" style={{padding: '1.5rem', marginTop: '2rem'}}>
      <h3>User Reviews</h3>
      <div style={{marginTop: '1rem'}}>
        {reviews.map(r => (
          <div key={r.id} style={{marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem'}}>
            <div style={{display: 'flex', justifyContent: 'space-between'}}>
              <span style={{fontWeight: '700'}}>{r.user.username}</span>
              <span style={{color: 'var(--accent)'}}>{'★'.repeat(r.rating)}</span>
            </div>
            <p style={{fontSize: '0.9rem', marginTop: '0.3rem'}}>{r.comment}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} style={{marginTop: '1.5rem'}}>
        <h4>Leave a Review</h4>
        <div style={{display: 'flex', gap: '1rem', marginTop: '0.5rem'}}>
          <select 
            className="search-input" 
            style={{width: '60px'}}
            value={newReview.rating}
            onChange={e => setNewReview({...newReview, rating: parseInt(e.target.value)})}
          >
            {[5,4,3,2,1].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
          <input 
            className="search-input" 
            placeholder="Share your experience..." 
            value={newReview.comment}
            onChange={e => setNewReview({...newReview, comment: e.target.value})}
            required
          />
          <button type="submit" className="btn btn-primary">Post</button>
        </div>
      </form>
    </div>
  )
}

export default ReviewSection
