import React, { useState } from 'react';

const instagram = 'https://www.instagram.com/elshadaineighbourhoodcommunity/';
const experiences = [
  { category: 'Adventure', name: 'Amboseli motorbike rides', description: 'Explore the plains, wildlife and sweeping views on two wheels.' },
  { category: 'Culture', name: 'Local cuisine', description: 'Taste Kenyan flavours and discover food rooted in local culture.' },
  { category: 'Culture', name: 'Maasai homestead visits', description: 'Meet, learn and experience the Maasai way of life.' },
  { category: 'Stay', name: 'Local family homestays', description: 'Stay with local families and experience their hospitality.' },
  { category: 'Adventure', name: 'Mt Ol Donyo Orok hikes', description: 'Explore mountain scenery, caves, history and waterfalls.' },
  { category: 'Adventure', name: 'Kilimanjaro summit hikes', description: 'Ask us about a journey to the Roof of Africa.' },
  { category: 'Adventure', name: 'Mount Meru hikes', description: 'Discover Mount Meru in Tanzania on a hike.' },
  { category: 'Culture', name: 'Maasai community interactions', description: 'Learn about local lifestyles, cultures and traditions.' },
  { category: 'Explore', name: 'Namanga border town strolls', description: 'Explore the Kenyan and Tanzanian sides of this border town.' },
  { category: 'Explore', name: 'Nairobi city strolls', description: 'Discover Nairobi on a city stroll.' },
];
const whatsapp = (message) => `https://wa.me/254797896694?text=${encodeURIComponent(message)}`;

export default function App() {
  const [filter, setFilter] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [trip, setTrip] = useState({ experience: '', date: '', guests: '', name: '', notes: '' });
  const updateTrip = (event) => setTrip({ ...trip, [event.target.name]: event.target.value });
  const sendEnquiry = (event) => {
    event.preventDefault();
    const lines = ['Hello Roy, I would like to enquire about a trip with EL-SHADAI COMMUNITY TOURISM.', `Experience: ${trip.experience}`, `Preferred date: ${trip.date || 'Not decided'}`, `Number of people: ${trip.guests || 'Not decided'}`];
    if (trip.name.trim()) lines.push(`Name: ${trip.name.trim()}`);
    if (trip.notes.trim()) lines.push(`Message: ${trip.notes.trim()}`);
    window.location.href = whatsapp(lines.join('\n'));
  };
  const visible = filter === 'All' ? experiences : experiences.filter((experience) => experience.category === filter);
  const closeMenu = () => setMenuOpen(false);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <a className="brand" href="#top" onClick={closeMenu}><img src="logo.jpg" alt="" /><span><strong>EL-SHADAI</strong><small>COMMUNITY TOURISM</small></span></a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
      <nav id="site-nav" className={menuOpen ? 'open' : ''} aria-label="Main navigation"><a href="#experiences" onClick={closeMenu}>Experiences</a><a href="#community" onClick={closeMenu}>Our community</a><a href="#gallery" onClick={closeMenu}>Gallery</a><a className="button button-small" href="#plan" onClick={closeMenu}>Plan your visit</a></nav>
    </header>
    <main id="main">
      <section className="hero" id="top"><div className="hero-inner"><p className="eyebrow">Community-led travel · Kenya & Tanzania</p><h1>Discover our home,<br /><span>travel with us.</span></h1><p className="hero-copy">Explore Amboseli, meet local families, share a meal and discover the places and traditions that make this region special.</p><div className="hero-actions"><a className="button" href="#plan">Plan your journey</a><a className="textlink light" href="#experiences">Explore experiences</a></div></div><div className="hero-caption">EL-SHADAI COMMUNITY TOURISM</div></section>
      <div className="ribbon"><span>Real people</span><span>Real culture</span><span>Real impact</span><span>Together we grow</span></div>
      <section className="section intro"><div><p className="eyebrow">Welcome to EL-SHADAI</p><h2>A warm welcome,<br />close to home.</h2></div><div><p>EL-SHADAI COMMUNITY TOURISM is a community-based tourism initiative by Elshadai Neighbourhood Community, based in Namanga on the border between Kenya and Tanzania. Whether you want a mountain hike, a homestay or a taste of local food, we would love to help you plan your visit.</p><p>Talk to Roy about what you would like to see and do.</p><a className="textlink" href="#community">Meet the community</a></div></section>
      <section className="section experiences" id="experiences"><div className="section-head"><div><p className="eyebrow">Find your adventure</p><h2>Find your kind<br />of adventure.</h2></div><p>From motorbike rides to homestays, there is plenty to discover. Ask us about the experiences that interest you.</p></div><div className="filters" aria-label="Filter experiences">{['All', 'Adventure', 'Culture', 'Stay', 'Explore'].map((category) => <button key={category} className={filter === category ? 'active' : ''} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}</div><div className="grid">{visible.map((experience) => <article className="card" key={experience.name}><span className="card-category">{experience.category}</span><h3>{experience.name}</h3><p>{experience.description}</p><a href="#plan" onClick={() => setTrip({ ...trip, experience: experience.name })}>Ask about this experience</a></article>)}</div><p className="availability">Contact us for current prices, availability and trip details.</p></section>
      <section className="section community" id="community">
        <div className="community-heading"><p className="eyebrow">Our community</p><h2>From Namanga,<br />with a welcome.</h2><p className="community-lead">A community-based tourism initiative by Elshadai Neighbourhood Community.</p></div>
        <div className="community-copy"><p>Based in Namanga, on the border between Kenya and Tanzania, EL-SHADAI COMMUNITY TOURISM brings visitors together with local experiences, people and places.</p><p>From sharing a meal to exploring a mountain trail, our aim is to create opportunities for local families while sharing the culture and natural beauty of the region.</p><div className="community-values"><span>Local families</span><span>Culture</span><span>Nature</span></div></div>
      </section>
      <section className="section gallery" id="gallery">
        <div className="gallery-copy"><p className="eyebrow">A glimpse of EL-SHADAI</p><h2>See where the journey can take you.</h2><p>From the plains of Amboseli to local homes and mountain trails, there is a lot to explore with our community.</p><a className="textlink" href={instagram}>See more on Instagram</a></div>
        <figure className="gallery-feature"><img src="/flyer.jpg" alt="EL-SHADAI COMMUNITY TOURISM flyer with scenes from its activities" /><figcaption>Explore, experience and support community tourism.</figcaption></figure>
      </section>
      <section className="section planning" id="plan">
        <div className="planning-intro"><p className="eyebrow">Plan your visit</p><h2>Tell us what you have in mind.</h2><p>Share a few details with Roy and we will help you plan your experience. Ask us about availability, prices and what to bring.</p><p className="planning-contact">Prefer to call? <a href="tel:+254797896694">+254 797 896 694</a></p></div>
        <form className="trip-form" onSubmit={sendEnquiry}>
          <label htmlFor="experience">Experience <span aria-hidden="true">*</span></label>
          <select id="experience" name="experience" value={trip.experience} onChange={updateTrip} required><option value="">Choose an experience</option>{experiences.map((experience) => <option key={experience.name} value={experience.name}>{experience.name}</option>)}<option value="Not sure yet">Not sure yet</option></select>
          <div className="form-row"><div><label htmlFor="date">Preferred date <span className="optional">(optional)</span></label><input id="date" name="date" type="date" value={trip.date} onChange={updateTrip} /></div><div><label htmlFor="guests">Number of people <span className="optional">(optional)</span></label><input id="guests" name="guests" type="number" min="1" max="1000" placeholder="e.g. 2" value={trip.guests} onChange={updateTrip} /></div></div>
          <label htmlFor="name">Your name <span className="optional">(optional)</span></label><input id="name" name="name" type="text" autoComplete="name" maxLength="100" value={trip.name} onChange={updateTrip} />
          <label htmlFor="notes">Anything else? <span className="optional">(optional)</span></label><textarea id="notes" name="notes" rows="3" maxLength="1000" placeholder="Tell us about your plans or questions" value={trip.notes} onChange={updateTrip} />
          <button className="button form-submit" type="submit">Continue to WhatsApp</button><p className="form-note">This opens WhatsApp with your message ready to review before sending.</p>
        </form>
      </section>
    </main><footer><div><strong>EL-SHADAI COMMUNITY TOURISM</strong> · Together we grow.</div><div><a href={instagram}>Instagram</a><span> · </span><a href="tel:+254797896694">+254 797 896 694</a></div></footer>
  </>;
}

