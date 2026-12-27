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
      <section className="hero" id="top">
        <div className="hero-inner"><p className="eyebrow">Namanga, Kenya &amp; Tanzania</p><h1>Come explore<br />with our community.</h1><p className="hero-copy">Hikes, homestays, local food and community visits, starting with a conversation in Namanga.</p><div className="hero-actions"><a className="button" href="#experiences">Explore our experiences</a><a className="textlink light" href="#plan">Talk to Roy</a></div></div>
        <aside className="hero-note"><span>Based in Namanga</span><strong>Two countries.<br />One community.</strong><p>EL-SHADAI COMMUNITY TOURISM is an initiative by Elshadai Neighbourhood Community.</p><a href="#community">About our community</a></aside>
      </section>
      <div className="place-strip"><span>Namanga</span><span>Amboseli</span><span>Nairobi</span><span>Mount Meru</span><span>Kilimanjaro</span></div>
      <section className="section experiences" id="experiences"><div className="section-head"><div><p className="eyebrow">What we offer</p><h2>Choose how you<br />want to explore.</h2></div><p>Explore the activities below, then ask Roy about availability, costs and arrangements for your visit.</p></div><div className="filters" aria-label="Filter experiences">{['All', 'Adventure', 'Culture', 'Stay', 'Explore'].map((category) => <button key={category} className={filter === category ? 'active' : ''} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}</div><div className="grid">{visible.map((experience) => <article className="card" key={experience.name}><span className="card-category">{experience.category}</span><div className="card-details"><h3>{experience.name}</h3><p>{experience.description}</p></div><a href="#plan" onClick={() => setTrip({ ...trip, experience: experience.name })}>Enquire <span className="sr-only">about {experience.name}</span></a></article>)}</div><p className="availability">Contact us for current prices, availability and trip details.</p></section>
      <section className="section community" id="community">
        <div className="community-heading"><p className="eyebrow">About El-Shadai</p><h2>Tourism rooted<br />in community.</h2><p className="community-lead">Together we grow.</p></div>
        <div className="community-copy"><p>Based in Namanga, on the border between Kenya and Tanzania, EL-SHADAI COMMUNITY TOURISM brings visitors together with local experiences, people and places.</p><p>Our experiences include family homestays, local food, Maasai community visits and trips across the region. Get in touch to find out what is available for your visit.</p><a className="textlink" href="#plan">Plan a visit with Roy</a></div>
      </section>
      <section className="section gallery" id="gallery">
        <div className="gallery-copy"><p className="eyebrow">Follow along</p><h2>Get to know<br />El-Shadai.</h2><p>See more of our community and the experiences we offer on Instagram.</p><a className="textlink" href={instagram}>Visit our Instagram</a></div>
        <figure className="gallery-feature"><img src="/flyer.jpg" alt="EL-SHADAI COMMUNITY TOURISM flyer with scenes from its activities" /><figcaption>Our community tourism flyer</figcaption></figure>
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

