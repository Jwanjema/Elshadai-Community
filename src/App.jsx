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
  const visible = filter === 'All' ? experiences : experiences.filter((experience) => experience.category === filter);
  const closeMenu = () => setMenuOpen(false);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <a className="brand" href="#top" onClick={closeMenu}><img src="logo.jpg" alt="" /><span><strong>EL-SHADAI</strong><small>COMMUNITY TOURISM</small></span></a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
      <nav id="site-nav" className={menuOpen ? 'open' : ''} aria-label="Main navigation"><a href="#experiences" onClick={closeMenu}>Experiences</a><a href="#community" onClick={closeMenu}>Our community</a><a href={instagram}>Instagram</a><a className="button button-small" href={whatsapp('Hello Roy, I would like to plan a visit with EL-SHADAI COMMUNITY TOURISM.')}>Plan your visit</a></nav>
    </header>
    <main id="main">
      <section className="hero" id="top"><div className="hero-inner"><p className="eyebrow">Community-led travel · Kenya & Tanzania</p><h1>Discover our home,<br /><span>travel with us.</span></h1><p className="hero-copy">Explore Amboseli, meet local families, share a meal and discover the places and traditions that make this region special.</p><div className="hero-actions"><a className="button" href={whatsapp('Hello Roy, I would like to learn more about your experiences.')}>Plan your journey</a><a className="textlink light" href="#experiences">Explore experiences</a></div></div><div className="hero-caption">EL-SHADAI COMMUNITY TOURISM</div></section>
      <div className="ribbon"><span>Real people</span><span>Real culture</span><span>Real impact</span><span>Together we grow</span></div>
      <section className="section intro"><div><p className="eyebrow">Welcome to EL-SHADAI</p><h2>A warm welcome,<br />close to home.</h2></div><div><p>EL-SHADAI COMMUNITY TOURISM is a community-based tourism initiative by Elshadai Neighbourhood Community, based in Namanga on the border between Kenya and Tanzania. Whether you want a mountain hike, a homestay or a taste of local food, we would love to help you plan your visit.</p><p>Talk to Roy about what you would like to see and do.</p><a className="textlink" href="#community">Meet the community</a></div></section>
      <section className="section experiences" id="experiences"><div className="section-head"><div><p className="eyebrow">Find your adventure</p><h2>Find your kind<br />of adventure.</h2></div><p>From motorbike rides to homestays, there is plenty to discover. Ask us about the experiences that interest you.</p></div><div className="filters" aria-label="Filter experiences">{['All', 'Adventure', 'Culture', 'Stay', 'Explore'].map((category) => <button key={category} className={filter === category ? 'active' : ''} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}</div><div className="grid">{visible.map((experience) => <article className="card" key={experience.name}><span className="card-category">{experience.category}</span><h3>{experience.name}</h3><p>{experience.description}</p><a href={whatsapp(`Hello Roy, I would like to ask about ${experience.name}.`)}>Ask about this experience</a></article>)}</div><p className="availability">Contact us for current prices, availability and trip details.</p></section>
      <section className="section impact" id="community"><div className="poster-wrap"><img className="poster" src="flyer.jpg" alt="EL-SHADAI COMMUNITY TOURISM flyer showing local experiences and landscapes" /></div><div><p className="eyebrow">Travel with purpose</p><h2>Together we grow.</h2><p>Our community tourism work is built around local families, culture and the natural places we call home. We welcome visitors who want to learn, share and explore with us.</p><ul><li>Support local families</li><li>Create employment</li><li>Preserve culture and conservation</li><li>Experience local hospitality</li></ul><a className="textlink" href={instagram}>Follow our community on Instagram</a></div></section>
      <section className="cta"><p className="eyebrow">Your journey starts here</p><h2>Come explore with us.</h2><p>Tell Roy what you are interested in and ask about prices, availability and planning your trip.</p><a className="button" href={whatsapp('Hello Roy, I would like to plan a visit with EL-SHADAI COMMUNITY TOURISM.')}>Message Roy on WhatsApp</a><p className="phone">Or call <a href="tel:+254797896694">+254 797 896 694</a></p></section>
    </main><footer><div><strong>EL-SHADAI COMMUNITY TOURISM</strong> · Together we grow.</div><div><a href={instagram}>Instagram</a><span> · </span><a href="tel:+254797896694">+254 797 896 694</a></div></footer>
  </>;
}

