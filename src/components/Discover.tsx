import React, { useState } from 'react'
import './Discover.css'

type Tab = 'venues' | 'studios' | 'groups'

const sample = {
  venues: [
    { id: 1, title: 'RRS Restaurant and Music Bar', subtitle: 'Bar around Pullan', img: 'https://picsum.photos/seed/rrs/300/160' },
    { id: 2, title: 'Junction 88 Music Bar', subtitle: 'Resto Bar around Plaridel', img: 'https://picsum.photos/seed/j88/300/160' },
    { id: 3, title: 'The Rhythm RRS', subtitle: 'Great cocktails Live music', img: 'https://picsum.photos/seed/rhythm/300/160' },
    { id: 4, title: 'Pearl Diamond KTV & Resto', subtitle: 'Happy hour food Private dining room', img: 'https://picsum.photos/seed/pearl/300/160' },
    { id: 5, title: 'Rock Venue', subtitle: 'Great cocktails Food at bar', img: 'https://picsum.photos/seed/rock/300/160' },
    { id: 6, title: '7RS Resto & Music Lounge', subtitle: 'Live music Dancing', img: 'https://picsum.photos/seed/7rs/300/160' }
  ],
  studios: [
    { id: 1, title: 'Studio A', subtitle: 'Recording studio', img: 'https://picsum.photos/seed/studioA/300/160' },
    { id: 2, title: 'Studio B', subtitle: 'Mixing and mastering', img: 'https://picsum.photos/seed/studioB/300/160' },
  ],
  groups: [
    { id: 1, title: 'The Local Band', subtitle: 'Acoustic / Pop', img: 'https://picsum.photos/seed/group1/300/160' },
    { id: 2, title: 'Indie Collective', subtitle: 'Indie / Rock', img: 'https://picsum.photos/seed/group2/300/160' },
  ]
}

const Discover: React.FC = () => {
  const [tab, setTab] = useState<Tab>('venues')
  const [query, setQuery] = useState('')

  const items = sample[tab].filter(item => item.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="discover-page container">
      <h2 className="discover-title">Venues, Studios, and Groups</h2>

      <div className="discover-controls">
        <input
          className="discover-search"
          placeholder="Search for venues, studios, or groups"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />

        <div className="discover-tabs">
          <button className={`tab ${tab === 'venues' ? 'active' : ''}`} onClick={() => setTab('venues')}>Venues</button>
          <button className={`tab ${tab === 'studios' ? 'active' : ''}`} onClick={() => setTab('studios')}>Studios</button>
          <button className={`tab ${tab === 'groups' ? 'active' : ''}`} onClick={() => setTab('groups')}>Groups</button>
        </div>
      </div>

      <div className="discover-grid">
        {items.map(item => (
          <article key={item.id} className="discover-card">
            <img src={item.img} alt={item.title} />
            <div className="card-body">
              <h4>{item.title}</h4>
              <p className="muted">{item.subtitle}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Discover
