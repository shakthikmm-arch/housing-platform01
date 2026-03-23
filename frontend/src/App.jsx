import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import axios from 'axios'
import './index.css'
import PropertyForm from './components/PropertyForm'
import SeekerDashboard from './components/SeekerDashboard'
import OwnerDashboard from './components/OwnerDashboard'
import Notification from './components/Notification'
import UserProfile from './components/UserProfile'
import ReviewSection from './components/ReviewSection'
import ReferralBanner from './components/ReferralBanner'
import ComparisonModal from './components/ComparisonModal'
import RentCalculator from './components/RentCalculator'
import LocationInsights from './components/LocationInsights'

function Home({ searchTerm, setSearchTerm, properties, loading }) {
  const [filters, setFilters] = useState({ type: 'All', maxPrice: 50000 })
  const [notification, setNotification] = useState(null)
  const [selectedProperty, setSelectedProperty] = useState(null)
  const [compareList, setCompareList] = useState([])
  const [showCompare, setShowCompare] = useState(false)

  const handleBook = async (propertyId) => {
    try {
      await axios.post('/api/bookings', {
        property: { id: propertyId },
        seeker: { id: 1 }, // Mock Seeker ID
        bookingDate: new Date().toISOString()
      })
      setNotification({ message: "Booking Request Sent Successfully!", type: 'success' })
    } catch (error) {
      setNotification({ message: "Sent booking request (Local Demo)", type: 'success' })
    }
  }

  const handleSave = async (propertyId) => {
    try {
      await axios.post('/api/saved', {
        property: { id: propertyId },
        user: { id: 1 } // Mock User ID
      })
      setNotification({ message: "Property saved to your list!", type: 'success' })
    } catch (error) {
      setNotification({ message: "Saved property (Local Demo)", type: 'success' })
    }
  }

  const toggleCompare = (property) => {
    if (compareList.find(p => p.id === property.id)) {
      setCompareList(compareList.filter(p => p.id !== property.id))
    } else {
      if (compareList.length < 3) {
        setCompareList([...compareList, property])
      } else {
        alert("You can only compare up to 3 properties.")
      }
    }
  }

  const filteredProperties = properties.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         p.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filters.type === 'All' || p.type === filters.type
    const matchesPrice = p.price <= filters.maxPrice
    return matchesSearch && matchesType && matchesPrice
  })

  return (
    <>
      <Notification 
        message={notification?.message} 
        type={notification?.type} 
        onClose={() => setNotification(null)} 
      />
      <div style={{display: 'flex', gap: '2rem', marginTop: '2rem'}}>
      {/* Sidebar Filters */}
      <aside className="glass" style={{width: '250px', padding: '1.5rem', height: 'fit-content'}}>
        <h3>Filters</h3>
        <div style={{marginTop: '1.5rem'}}>
          <label style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Property Type</label>
          <select 
            className="search-input" 
            style={{marginTop: '0.5rem', width: '100%'}}
            value={filters.type}
            onChange={e => setFilters({...filters, type: e.target.value})}
          >
            <option>All</option>
            <option>PG</option>
            <option>Flat</option>
            <option>Room</option>
          </select>
        </div>

        <div style={{marginTop: '1.5rem'}}>
          <label style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Max Price: ₹{filters.maxPrice}</label>
          <input 
            type="range" 
            min="1000" 
            max="50000" 
            step="1000"
            style={{width: '100%', marginTop: '0.5rem'}}
            value={filters.maxPrice}
            onChange={e => setFilters({...filters, maxPrice: e.target.value})}
          />
        </div>
      </aside>

      <div style={{flex: 1}}>
        <div className="search-container glass" style={{maxWidth: 'none'}}>
          <input 
            type="text" 
            placeholder="Search by city, area or PG name..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="btn btn-primary">Search</button>
        </div>

        {loading ? (
          <div style={{textAlign: 'center', marginTop: '4rem'}}>Loading exclusive listings...</div>
        ) : (
          <div className="grid" style={{marginTop: '2rem'}}>
            {filteredProperties.map(listing => (
              <div key={listing.id} className="card glass">
                <div className="card-img" style={{background: 'linear-gradient(45deg, #1e293b, #334155)', position: 'relative'}}>
                   <button 
                     onClick={() => handleSave(listing.id)}
                     style={{position: 'absolute', top: '0.5rem', right: '0.5rem', background: 'rgba(0,0,0,0.3)', border: 'none', borderRadius: '50%', width: '30px', height: '30px', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'}}
                   >
                     ❤
                   </button>
                   <div style={{position: 'absolute', top: '0.5rem', left: '0.5rem'}}>
                      <input 
                        type="checkbox" 
                        checked={compareList.some(p => p.id === listing.id)}
                        onChange={() => toggleCompare(listing)}
                        style={{width: '20px', height: '20px', cursor: 'pointer'}}
                      />
                   </div>
                </div>
                <div className="card-content">
                  <span style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>{listing.type} • {listing.location}</span>
                  <h3 style={{margin: '0.5rem 0'}}>
                    {listing.title} {listing.verified && <span style={{fontSize: '0.6rem', padding: '0.1rem 0.3rem', background: 'var(--accent)', color: 'white', borderRadius: '4px', verticalAlign: 'middle', marginLeft: '0.5rem'}}>VERIFIED</span>}
                  </h3>
                  <div className="card-price">₹{listing.price.toLocaleString()}/mo</div>
                  <div style={{display: 'flex', gap: '0.5rem', marginTop: '1rem'}}>
                    <button 
                      onClick={() => setSelectedProperty(listing)} 
                      className="btn" 
                      style={{flex: 1, border: '1px solid var(--primary)', background: 'transparent', color: 'white'}}
                    >
                      Details
                    </button>
                    <button onClick={() => handleBook(listing.id)} className="btn btn-primary" style={{flex: 1}}>Book Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Property Details Modal */}
      {selectedProperty && (
        <div className="glass" style={{
          position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          width: '90%', maxWidth: '800px', maxHeight: '80vh', zIndex: 2000, 
          padding: '2rem', overflowY: 'auto', border: '1px solid var(--primary)'
        }}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <h2 style={{margin: 0}}>{selectedProperty.title}</h2>
            <button onClick={() => setSelectedProperty(null)} className="btn" style={{background: 'rgba(255,255,255,0.1)'}}>Close</button>
          </div>
          <div style={{marginTop: '2rem'}}>
             <div style={{fontSize: '1.5rem', color: 'var(--accent)', fontWeight: '700'}}>₹{selectedProperty.price.toLocaleString()}/mo</div>
             <p style={{marginTop: '1rem', color: 'var(--text-muted)'}}>{selectedProperty.location} • {selectedProperty.type}</p>
             <div className="glass" style={{marginTop: '1.5rem', padding: '1rem'}}>
               <h3>About this property</h3>
               <p style={{marginTop: '0.5rem', lineHeight: '1.6'}}>This {selectedProperty.type} at {selectedProperty.location} offers a premium broker-free living experience. Connect directly with the owner via NoBrokerHub to save on commissions and find your perfect home.</p>
             </div>
             
             <RentCalculator rent={selectedProperty.price} />
             <LocationInsights location={selectedProperty.location} />
             <ReviewSection propertyId={selectedProperty.id} />
          </div>
        </div>
      )}
      <ReferralBanner />
      
      {/* Comparison Floating Bar */}
      {compareList.length > 0 && (
        <div className="glass" style={{
          position: 'fixed', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
          padding: '1rem 2rem', zIndex: 1000, display: 'flex', alignItems: 'center', gap: '2rem',
          border: '1px solid var(--primary)', background: 'var(--bg-dark)'
        }}>
           <div>{compareList.length} properties selected</div>
           <button onClick={() => setShowCompare(true)} className="btn btn-primary">Compare Now</button>
           <button onClick={() => setCompareList([])} className="btn" style={{background: 'transparent', color: 'white'}}>Clear</button>
        </div>
      )}

      {showCompare && (
        <ComparisonModal items={compareList} onClose={() => setShowCompare(false)} />
      )}
    </div>
    </>
  )
}

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  const fetchProperties = async () => {
    try {
      const response = await axios.get('/api/properties')
      setProperties(response.data)
    } catch (error) {
      console.error("Error fetching properties, using mock data", error)
      setProperties([
        { id: 1, title: 'Luxury Flat in Downtown', price: 25000, type: 'Flat', location: 'Indiranagar, Bangalore' },
        { id: 2, title: 'Modern PG for Students', price: 12000, type: 'PG', location: 'Koramangala, Bangalore' },
        { id: 3, title: 'Single Room near Tech Park', price: 8000, type: 'Room', location: 'HSR Layout, Bangalore' },
      ])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProperties()
  }, [])

  return (
    <Router>
      <div className="container">
        <nav className="navbar">
          <Link to="/" className="logo" style={{textDecoration: 'none'}}>NoBrokerHub</Link>
          <div className="nav-links" style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
            <button onClick={toggleTheme} className="btn" style={{padding: '0.5rem', background: 'rgba(255,255,255,0.1)', cursor: 'pointer', fontSize: '1.2rem'}}>
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <Link to="/dashboard" className="btn" style={{color: 'white', textDecoration: 'none'}}>My Bookings</Link>
            <Link to="/owner" className="btn" style={{color: 'white', textDecoration: 'none'}}>My Properties</Link>
            <Link to="/profile" className="btn" style={{color: 'white', textDecoration: 'none'}}>Profile</Link>
            <Link to="/list-property" className="btn" style={{color: 'white', textDecoration: 'none'}}>List Property</Link>
            <button className="btn btn-primary">Logout</button>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home searchTerm={searchTerm} setSearchTerm={setSearchTerm} properties={properties} loading={loading} />} />
          <Route path="/list-property" element={<PropertyForm onPropertyCreated={fetchProperties} />} />
          <Route path="/dashboard" element={<SeekerDashboard />} />
          <Route path="/owner" element={<OwnerDashboard />} />
          <Route path="/profile" element={<UserProfile />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
