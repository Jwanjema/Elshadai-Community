import React, { useEffect, useState } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useSearchParams } from 'react-router';
import { galleryAlt } from './gallery-alts';

import { instagramUrl as instagram, openInstagram } from './instagram';
const experiences = [
  { category: 'Adventure', name: 'Amboseli motorbike rides', destination: 'Amboseli', description: 'Explore the plains, wildlife and sweeping views on two wheels.' },
  { category: 'Explore', name: 'Lake Amboseli visits', destination: 'Amboseli', description: 'Explore the seasonal lake and surrounding wetlands. Ask us about wildlife, including hippos, crocodiles and occasional flamingos. Water levels and sightings vary.' },
  { category: 'Culture', name: 'Local cuisine', destination: 'Ask about location', description: 'Ask about local favourites such as nyama choma and other Kenyan dishes.' },
  { category: 'Culture', name: 'Maasai homestead visits', destination: 'Ask about location', description: 'Meet, learn and experience the Maasai way of life.' },
  { category: 'Stay', name: 'Local family homestays', destination: 'Ask about location', description: 'Stay with local families and experience their hospitality.' },
  { category: 'Stay', name: 'El-Shadai private guest residences', destination: 'Ask about location', description: 'Ask us about our private accommodation for guests and the arrangements for your stay.' },
  { category: 'Adventure', name: 'Mt Ol Donyo Orok hikes', destination: 'Mt Ol Donyo Orok', description: 'Explore mountain scenery, caves, history and waterfalls.' },
  { category: 'Adventure', name: 'Kilimanjaro summit hikes', destination: 'Kilimanjaro', description: 'Ask us about a journey to the Roof of Africa.' },
  { category: 'Adventure', name: 'Mount Meru hikes', destination: 'Mount Meru', description: 'Discover Mount Meru in Tanzania on a hike.' },
  { category: 'Culture', name: 'Maasai community interactions', destination: 'Ask about location', description: 'Learn about local lifestyles, cultures and traditions.' },
  { category: 'Explore', name: 'Namanga border town strolls', destination: 'Namanga', description: 'Explore the Kenyan and Tanzanian sides of this border town.' },
  { category: 'Explore', name: 'Nairobi city strolls', destination: 'Nairobi', description: 'Discover Nairobi on a city stroll.' },
];
const destinations = ['Amboseli', 'Namanga', 'Mt Ol Donyo Orok', 'Kilimanjaro', 'Mount Meru', 'Nairobi', 'Ask about location'];
const destinationId = destination => `destination-${destination.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
const planLink = (name, ideas = []) => `/plan?${new URLSearchParams([['experience', name], ...ideas.map(idea => ['idea', idea])]).toString()}`;
const ideasLink = (ideas) => `/plan?${new URLSearchParams(ideas.map(name => ['idea', name])).toString()}`;
const validIdea = name => experiences.some(item => item.name === name);
const loadIdeas = () => { try { const saved = JSON.parse(localStorage.getItem('elshadai-trip-ideas') || '[]'); return Array.isArray(saved) ? [...new Set(saved.filter(validIdea))] : []; } catch { return []; } };
const whatsapp = (message) => `https://wa.me/254797896694?text=${encodeURIComponent(message)}`;

function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);
  useEffect(() => { setMenuOpen(false); }, [location.pathname, location.search]);
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.animate([{ opacity: 0.35, transform: 'translateY(18px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 600, easing: 'cubic-bezier(.2,.7,.2,1)' });
      observer.unobserve(entry.target);
    }), { threshold: 0.12 });
    document.querySelectorAll('main .section, main .home-contact').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [location.pathname]);
  useEffect(() => { const title = { '/': 'Home', '/experiences': 'Experiences', '/about': 'Our community', '/gallery': 'Gallery', '/plan': 'Plan your visit', '/support': 'Support our community' }[location.pathname] || 'Page not found'; document.title = `${title} | EL-SHADAI COMMUNITY TOURISM`; }, [location.pathname]);
  return <><a className="skip-link" href="#main">Skip to content</a><header className="site-header">
    <Link className="brand" to="/" onClick={() => setMenuOpen(false)}><img src="/logo.jpg" alt="" /><span><strong>EL-SHADAI</strong><small>COMMUNITY TOURISM</small></span></Link>
    <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
    <nav id="site-nav" className={menuOpen ? 'open' : ''} aria-label="Main navigation"><NavLink to="/" end>Home</NavLink><NavLink to="/experiences">Experiences</NavLink><NavLink to="/about">Our community</NavLink><NavLink to="/gallery">Gallery</NavLink><NavLink to="/support">Get involved</NavLink><Link className="button button-small" to="/plan">Plan your visit</Link></nav>
  </header><main id="main">{children}</main><footer className="site-footer"><div className="footer-main"><div className="footer-about"><Link className="footer-brand" to="/"><img src="/logo.jpg" alt="" /><span><strong>EL-SHADAI</strong><small>COMMUNITY TOURISM</small></span></Link><p>Community-based tourism by Elshadai Neighbourhood Community, based in Namanga.</p><span className="footer-tagline">Together we grow.</span></div><nav className="footer-column" aria-label="Footer navigation"><h2>Explore</h2><Link to="/">Home</Link><Link to="/experiences">Experiences</Link><Link to="/about">Our community</Link><Link to="/gallery">Gallery</Link><Link to="/support">Get involved</Link><Link to="/plan">Plan your visit</Link></nav><div className="footer-column"><h2>Get in touch</h2><span>Kenya &amp; Tanzania</span><a href="tel:+254797896694">+254 797 896 694</a><a href={whatsapp('Hello El-Shadai team, I would like to ask about EL-SHADAI COMMUNITY TOURISM.')}>Chat on WhatsApp</a><a href={instagram} onClick={openInstagram}>Instagram</a><a href="https://share.google/FVopZ7Z6MjdITDSqE" target="_blank" rel="noopener noreferrer">Find us on Google</a></div></div><div className="footer-bottom"><p>EL-SHADAI COMMUNITY TOURISM</p></div></footer></>;
}
function PageHeading({ eyebrow, title, image, imageAlt, imageLabel, children }) { return <section className={`page-heading${image ? " with-artwork" : ""}`}><div className="page-heading-copy"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{children && <p>{children}</p>}</div>{image && <figure className="page-heading-art"><img src={image} alt={imageAlt} />{imageLabel && <figcaption>{imageLabel}</figcaption>}</figure>}</section>; }
const interestCategories = ['All', 'Adventure', 'Culture', 'Stay', 'Explore'];
function Home() {
  const [motionPaused, setMotionPaused] = useState(false);
  const places = ['Namanga', 'Amboseli', 'Mt Ol Donyo Orok', 'Kilimanjaro', 'Mount Meru', 'Nairobi'];
  return <div className={`home-motion${motionPaused ? ' home-motion-paused' : ''}`}>
    <section className="field-hero" aria-labelledby="field-hero-heading">
      <div className="field-hero-visual"><img className="field-hero-landscape hero-pan" src="/images/community-landscape.jpg" alt="A person walking towards a mountain landscape" fetchPriority="high" /></div>
      <div className="field-hero-copy"><p className="field-kicker"><span></span> Community-led travel / Namanga, Kenya</p><h1 id="field-hero-heading">Discover Namanga,<br /><em>together.</em></h1><p className="field-hero-description">Meet the El-Shadai Neighbourhood Community through local culture, shared experiences and life around the Kenya-Tanzania border.</p><div className="field-hero-actions"><Link className="button field-primary" to="/experiences">Explore experiences <span aria-hidden="true">&#8599;</span></Link><Link className="field-secondary" to="/about">Our community <span aria-hidden="true">&#8599;</span></Link></div></div>
      <div className="hero-bottom"><span>Based in Namanga, Kenya / Exploring Kenya &amp; Tanzania</span><a href="#home-experiences">Discover more <span aria-hidden="true">&#8595;</span></a><button className="motion-toggle" type="button" onClick={() => setMotionPaused(paused => !paused)}>{motionPaused ? 'Play background motion' : 'Pause background motion'} <span aria-hidden="true">{motionPaused ? '▶' : 'Ⅱ'}</span></button></div>
    </section>
    <div className="travel-ribbon" aria-label="Explore Namanga, Amboseli, Mt Ol Donyo Orok, Kilimanjaro, Mount Meru and Nairobi"><div className="travel-ribbon-track">{[0, 1].map(copy => <div className="travel-ribbon-group" key={copy} aria-hidden="true">{places.map(place => <span key={place}>{place}<i aria-hidden="true">✳</i></span>)}</div>)}</div></div>
    <section className="field-intro section"><div><p className="eyebrow">Our home / Namanga</p><h2>A community-led way to explore.</h2></div><div><p>El-Shadai brings visitors together with local people, landscapes and traditions. From family stays to outdoor adventures, we can help you discover a side of the region that is personal to us.</p><Link className="textlink" to="/about">Meet our community <span aria-hidden="true">&#8599;</span></Link></div></section>
    <section className="field-experiences section" id="home-experiences" aria-labelledby="field-experiences-title"><div className="field-section-head"><div><p className="eyebrow">Explore with us</p><h2 id="field-experiences-title">Find your kind<br /><em>of journey.</em></h2></div><div><p>Choose what interests you, then talk to us about making it part of your visit.</p><Link className="textlink" to="/experiences">See all experiences <span aria-hidden="true">&#8599;</span></Link></div></div><div className="field-experience-grid">
      <Link className="field-experience field-experience-featured" to="/experiences?interest=Explore"><div className="field-experience-image"><img src="/images/gallery/photo-098.webp" alt="Two people in a green open landscape" loading="lazy" /></div><div className="field-experience-meta"><span>01 / Places</span><span aria-hidden="true">&#8599;</span></div><h3>Amboseli &amp; beyond</h3><p>Explore the landscapes and places around the region.</p></Link>
      <Link className="field-experience" to="/experiences?interest=Culture"><div className="field-experience-image"><img src="/images/community-visit.jpg" alt="Visitors and community members together" loading="lazy" /></div><div className="field-experience-meta"><span>02 / Culture</span><span aria-hidden="true">&#8599;</span></div><h3>People &amp; culture</h3><p>Discover local food, stories and community visits.</p></Link>
      <Link className="field-experience" to="/experiences?interest=Adventure"><div className="field-experience-image"><img src="/images/gallery/photo-046.webp" alt="A mountain landscape and trees" loading="lazy" /></div><div className="field-experience-meta"><span>03 / Adventure</span><span aria-hidden="true">&#8599;</span></div><h3>Find your adventure</h3><p>Ask about mountain hikes and motorbike rides.</p></Link>
    </div><div className="field-stay-note"><div><span>Make yourself at home</span><p>Stay with a local family or ask about our private guest residences.</p></div><Link className="textlink" to="/experiences?interest=Stay">Explore places to stay <span aria-hidden="true">&#8599;</span></Link></div></section>
    <section className="home-community-story"><div className="home-community-photo"><img src="/images/community-gathering.jpg" alt="Visitors and community members sharing a moment outdoors" loading="lazy"/></div><div className="home-community-content"><p className="eyebrow">Our community</p><h2>A welcome from<br />our community.</h2><p>El-Shadai is a neighbourhood community in Namanga. Community-led tourism is one way we welcome people, share our culture and support local livelihoods.</p><Link className="textlink" to="/about">Get to know El-Shadai</Link></div></section>
    <section className="home-support" aria-labelledby="home-support-heading"><div className="home-support-copy"><p className="eyebrow">More than a visit</p><h2 id="home-support-heading">There are many ways to be part of the community.</h2><p>Visit, share your skills, explore a partnership or ask what support is useful right now. We’ll help you start with a conversation.</p><Link className="button" to="/support">Find your way to get involved <span aria-hidden="true">&#8599;</span></Link></div><div className="home-support-list"><Link to="/experiences"><span>01</span><strong>Travel with local people</strong><span aria-hidden="true">&#8599;</span></Link><Link to="/support"><span>02</span><strong>Share time or skills</strong><span aria-hidden="true">&#8599;</span></Link><Link to="/support"><span>03</span><strong>Ask about community priorities</strong><span aria-hidden="true">&#8599;</span></Link></div></section>
    <section className="home-journal section" aria-labelledby="home-journal-title"><div className="home-journal-heading"><div><p className="eyebrow">The photo journal</p><h2 id="home-journal-title">From our journeys.</h2></div><div><p>Photos shared by the El-Shadai community.</p><Link className="textlink" to="/gallery">Explore the photo journal <span aria-hidden="true">&#8599;</span></Link></div></div><Link className="home-journal-collage" to="/gallery" aria-label="Explore the El-Shadai photo journal"><figure className="journal-frame journal-frame-wide"><img src="/images/gallery/photo-108.webp" alt="" loading="lazy"/></figure><figure className="journal-frame"><img src="/images/gallery/photo-096.webp" alt="" loading="lazy"/></figure><figure className="journal-frame"><img src="/images/gallery/photo-018.webp" alt="" loading="lazy"/></figure></Link></section>
    <section className="field-plan section"><div><p className="eyebrow">Plan your visit</p><h2>Let's start<br /><em>with a conversation.</em></h2></div><div><p>Tell us what you would like to experience, your travel dates and any questions you have. We'll help you explore the options.</p><Link className="button" to="/plan">Plan a visit <span aria-hidden="true">&#8599;</span></Link></div></section>
  </div>;
}
function Experiences() {
  const [search, setSearch] = useSearchParams();
  const requestedInterest = search.get('interest');
  const [filter, setFilter] = useState(() => interestCategories.includes(requestedInterest) ? requestedInterest : 'All');
  useEffect(() => { setFilter(interestCategories.includes(requestedInterest) ? requestedInterest : 'All'); }, [requestedInterest]);
  const [ideas, setIdeas] = useState(loadIdeas);
  useEffect(() => { try { localStorage.setItem('elshadai-trip-ideas', JSON.stringify(ideas)); } catch { /* The planner also works without browser storage. */ } }, [ideas]);
  const toggleIdea = name => setIdeas(current => current.includes(name) ? current.filter(idea => idea !== name) : [...current, name]);
  const visibleDestinations = destinations.filter(destination => experiences.some(item => item.destination === destination && (filter === 'All' || item.category === filter)));
  return <><PageHeading eyebrow="What we offer" title="Explore by destination." image="/images/amboseli-kilimanjaro-pexels.jpg" imageAlt="Zebras and Mount Kilimanjaro in Amboseli" imageLabel="Amboseli, Kenya">From Amboseli to Nairobi and Tanzania, find an experience that interests you.</PageHeading>
    <section className="section experiences"><div className="section-head"><div><p className="eyebrow">Places and experiences</p><h2>Where would you like to go?</h2></div><p>Browse by place, save what interests you, then ask us about prices, availability and meeting points.</p></div>
      <div className="filters" role="group" aria-label="Filter experiences by interest">{interestCategories.map(category => <button key={category} className={filter === category ? 'active' : ''} aria-pressed={filter === category} onClick={() => { setFilter(category); setSearch(category === 'All' ? {} : { interest: category }, { replace: true, preventScrollReset: true }); }}>{category}</button>)}</div>
      <div className={`trip-ideas-bar${ideas.length ? " has-ideas" : ""}`} aria-label="Your trip ideas"><div><strong>Your trip ideas</strong><p aria-live="polite">{ideas.length ? `${ideas.length} ${ideas.length === 1 ? 'experience' : 'experiences'} saved on this device` : 'Save experiences to enquire about them together.'}</p></div>{ideas.length > 0 && <div className="trip-ideas-actions"><button type="button" className="clear-ideas" onClick={() => setIdeas([])}>Clear ideas</button><Link className="button" to={ideasLink(ideas)}>Plan these experiences</Link></div>}</div>
      <div className="destination-guide">
        <div className="destination-guide-photographs" aria-hidden="true"><img src="/images/gallery/photo-107.webp" alt="" loading="lazy" /><img src="/images/gallery/photo-013.webp" alt="" loading="lazy" /></div>
        <nav className="destination-guide-index" aria-label="Jump to a destination"><p className="eyebrow">Find your way</p><h3>Explore by place.</h3><p>Choose a destination to see the experiences available there.</p><div className="destination-links">{visibleDestinations.map((destination, index) => <a href={`#${destinationId(destination)}`} key={destination}><span>{String(index + 1).padStart(2, '0')}</span>{destination}<span aria-hidden="true">&#8599;</span></a>)}</div></nav>
      </div>
      <div className="destination-list">{destinations.map(destination => {
        const matches = experiences.filter(item => item.destination === destination && (filter === 'All' || item.category === filter));
        if (!matches.length) return null;
        return <section className="destination-group" id={destinationId(destination)} key={destination} aria-label={destination}><div className="destination-heading"><h3>{destination}</h3><p>{destination === 'Ask about location' ? 'Ask us where these experiences take place.' : 'Ask us about arrangements for your visit.'}</p></div><div className="grid">{matches.map(item => <article className="card" key={item.name}><span className="card-category">{item.category}</span><div className="card-details"><h4>{item.name}</h4><p>{item.description}</p></div><div className="card-actions"><button type="button" className="save-idea" aria-pressed={ideas.includes(item.name)} aria-label={`Save ${item.name} to trip ideas`} onClick={() => toggleIdea(item.name)}>{ideas.includes(item.name) ? "Saved" : "+ Add to trip"}</button><Link to={planLink(item.name, ideas)}>Enquire <span className="sr-only">about {item.name}</span></Link></div></article>)}</div></section>;
      })}</div><p className="availability">Contact us for current prices, availability and trip details.</p>
    </section><section className="section stay-choices" aria-labelledby="stay-choices-heading"><div className="stay-choices-heading"><div><p className="eyebrow">Stay with us</p><h2 id="stay-choices-heading">Find your kind of stay.</h2></div><p>Whether you want to stay with a local family or prefer a private residence, talk to us about the options and arrangements available.</p></div><div className="stay-choices-grid"><article><span>01 / Community hospitality</span><h3>Stay with a local family</h3><p>Share in local hospitality with a family homestay.</p><Link className="textlink" to={planLink('Local family homestays')}>Ask about a family stay <span aria-hidden="true">&#8599;</span></Link></article><article><span>02 / Your own space</span><h3>Private guest residences</h3><p>Ask about El-Shadai's private accommodation for guests.</p><Link className="textlink" to={planLink('El-Shadai private guest residences')}>Ask about a private stay <span aria-hidden="true">&#8599;</span></Link></article></div></section></>;
}
function About() {
  return <div className="about-page">
    <PageHeading eyebrow="Our community" title="Together we grow." image="/images/gallery/photo-052.webp" imageAlt="A group of adults and children gathered outside">A community-based responsible tourism initiative by Elshadai Neighbourhood Community, based in Namanga, Kajiado County, on the border between Kenya and Tanzania.</PageHeading>
    <section className="section community community-story"><div><p className="eyebrow">About El-Shadai</p><h2>A welcome from Namanga.</h2><p className="community-lead">Discover local hospitality, food and places through community-led experiences.</p></div><div className="community-copy"><p>EL-SHADAI COMMUNITY TOURISM brings visitors together with local experiences, people and places. From Namanga, we can help you explore our activities, from family homestays and local food to mountain hikes and community visits.</p><p>Our work aims to support local families, create employment and help preserve culture and nature. Tell us what interests you and ask us about the details of your visit.</p><Link className="textlink" to="/experiences">Explore our experiences</Link></div></section>
    <section className="section community-experience"><div className="community-experience-copy"><p className="eyebrow">A community connection</p><h2>Share a meal.<br />Learn from each other.</h2><p>Ask about the local cuisine, homestays and Maasai community visits offered through El-Shadai. We can help you find out where each experience takes place and what to expect.</p><Link className="button" to="/plan">Talk to us</Link></div><figure className="community-portrait"><img src="/images/gallery/photo-040.webp" alt="People looking at a bracelet together outdoors" loading="lazy" /><figcaption>Moments shared together</figcaption></figure></section>
    <section className="section community-team" aria-labelledby="community-team-heading"><div className="community-team-intro"><p className="eyebrow">The people behind El-Shadai</p><h2 id="community-team-heading">A shared vision,<br /><em>rooted in community.</em></h2><p>Roy and Kayley help lead El-Shadai Community Tourism, bringing people together through community-based travel.</p></div><div className="community-team-names"><article><span>01 / Our team</span><h3>Roy</h3><p>Initiative leadership</p></article><article><span>02 / Our team</span><h3>Kayley</h3><p>Initiative leadership</p></article></div></section>
    <section className="community-invitation"><div><p className="eyebrow">Plan with us</p><h2>Start with a conversation.</h2><p>Interested in an experience? Ask us about availability, prices and arrangements for your group.</p></div><Link className="button" to="/plan">Plan your visit</Link></section>
  </div>;
}
function Support() {
  const supportMessage = "Hello El-Shadai team, I would like to learn how I can support the El-Shadai Neighbourhood Community. Please share your current community priorities and the best way to contribute.";
  return <div className="support-page">
    <PageHeading eyebrow="Get involved" title="The community comes first." image="/images/community-gathering.jpg" imageAlt="El-Shadai community members and visitors gathered together">El-Shadai Neighbourhood Community is based in Namanga, on the Kenya–Tanzania border. Tourism is one way to connect with our community. There are other ways to stand with us, too.</PageHeading>
    <section className="section support-intro" aria-labelledby="support-intro-heading">
      <div><p className="eyebrow">A local initiative / Namanga</p><h2 id="support-intro-heading">Support that starts with listening.</h2></div>
      <div><p>We welcome people who want to learn, share skills, build partnerships or contribute to community priorities. Start by speaking with the El-Shadai team. We can explain what is useful at the moment and how to get involved.</p><a className="button" href={whatsapp(supportMessage)}>Talk with our team <span aria-hidden="true">&#8599;</span></a></div>
    </section>
    <section className="support-pathways" aria-labelledby="support-pathways-heading">
      <div className="support-pathways-heading"><div><p className="eyebrow">Ways to connect</p><h2 id="support-pathways-heading">Choose how you’d like to take part.</h2></div><p>Every offer begins with a conversation with the people who know this community best.</p></div>
      <div className="support-pathways-grid">
        <article className="support-pathway support-pathway-featured"><span className="support-pathway-number">01 / Visit</span><h3>Put local experiences first.</h3><p>Choose community-led experiences, local food and stays with local families. Ask us how your visit can support the people sharing it with you.</p><Link className="textlink" to="/experiences">Explore experiences <span aria-hidden="true">&#8599;</span></Link></article>
        <article className="support-pathway"><span className="support-pathway-number">02 / Share</span><h3>Offer your time or skills.</h3><p>Have experience, knowledge or time you would like to share? Tell us what you have in mind and we can discuss whether it fits a current need.</p><a className="textlink" href={whatsapp(supportMessage)}>Ask about getting involved <span aria-hidden="true">&#8599;</span></a></article>
        <article className="support-pathway"><span className="support-pathway-number">03 / Partner</span><h3>Build a partnership.</h3><p>If you represent an organization, school or business, start a conversation about working together in a way that respects local priorities.</p><a className="textlink" href={whatsapp(supportMessage)}>Discuss a partnership <span aria-hidden="true">&#8599;</span></a></article>
        <article className="support-pathway support-pathway-contribute"><span className="support-pathway-number">04 / Contribute</span><h3>Ask what would help now.</h3><p>Interested in a financial or in-kind contribution? Contact the team first so they can share current community priorities and the right arrangements.</p><a className="textlink" href={whatsapp(supportMessage)}>Ask about contributing <span aria-hidden="true">&#8599;</span></a></article>
      </div>
    </section>
    <section className="support-contact-band"><div><p className="eyebrow">Begin with a conversation</p><h2>Good support follows local priorities.</h2><p>Tell us how you hope to take part. We’ll connect you with the El-Shadai team in Namanga.</p></div><a className="button" href={whatsapp(supportMessage)}>Message El-Shadai on WhatsApp <span aria-hidden="true">&#8599;</span></a></section>
  </div>;
}
const galleryOrder = [110, 1, 2, 3, 5, 7, 12, 25, 27, 31, 33, 35, 45, 48, 50, 55, 56, 58, 59, 60, 9, 61, 62, 63, 64, 65, 68, 69, 70, 71, 72, 74, 75, 76, 77, 79, 84, 85, 86, 87, 89, 91, 93, 94, 95, 99, 100, 101, 102, 105, 106, 111, 112, 113, 114, 117, 122, 123, 124, 125, 127, 128, 135, 137, 139, 141, 142, 143, 145, 150, 153, 155, 157, 159, 162, 164, 165, 167, 168, 178, 182, 183, 184, 185, 187, 188, 189, 190, 192, 193, 195, 196, 197, 198, 201, 202];
const photoUrl = (number, size = 'thumb') => `/images/gallery/${size}-${String(number).padStart(3, '0')}.webp`;
function Gallery() {
  const [visibleCount, setVisibleCount] = useState(24);
  const [active, setActive] = useState(null);
  const dialogRef = React.useRef(null);
  const openerRef = React.useRef(null);
  const touchStartRef = React.useRef(null);
  const navigatePhoto = direction => setActive(current => (current + direction + galleryOrder.length) % galleryOrder.length);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (active !== null && dialog && !dialog.open) dialog.showModal();
    if (active === null && dialog?.open) dialog.close();
  }, [active]);
  useEffect(() => {
    if (active === null) return;
    const onKey = event => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); navigatePhoto(-1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); navigatePhoto(1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);
  const openPhoto = (index, event) => { openerRef.current = event.currentTarget; setActive(index); };
  const closePhoto = () => { setActive(null); openerRef.current?.focus(); };
  const startSwipe = event => { const touch = event.touches[0]; touchStartRef.current = { x: touch.clientX, y: touch.clientY }; };
  const endSwipe = event => { const start = touchStartRef.current; touchStartRef.current = null; if (!start || !event.changedTouches[0]) return; const touch = event.changedTouches[0]; const dx = touch.clientX - start.x; const dy = touch.clientY - start.y; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) navigatePhoto(dx < 0 ? 1 : -1); };
  return <div className="gallery-page">
    <PageHeading eyebrow="The photo journal" title="The moments we share." image="/images/gallery/photo-097.webp" imageAlt="A group of people together on an open road">A closer look at the people, places and everyday moments that make a journey with us special.</PageHeading>
    <section className="section photo-journal" aria-labelledby="photo-journal-title">
      <div className="photo-journal-heading"><div><p className="eyebrow">Through our lens</p><h2 id="photo-journal-title">Come along with us.</h2></div><p>Explore photos shared by our community. Select any image to see it up close.</p></div>
      <div className="photo-journal-meta"><span>Our photo collection</span><span>Showing {Math.min(visibleCount, galleryOrder.length)} of {galleryOrder.length}</span></div>
      <div className="photo-journal-grid">{galleryOrder.slice(0, visibleCount).map((number, index) => <button className="photo-journal-item" key={number} onClick={event => openPhoto(index, event)} aria-label={`Open photo ${index + 1}: ${galleryAlt[number] || "community photo"}`}><img src={photoUrl(number)} alt="" loading="lazy" decoding="async" /><span aria-hidden="true">View photo <span>&#8599;</span></span></button>)}</div>
      {visibleCount < galleryOrder.length && <div className="photo-journal-more"><button className="button" onClick={() => setVisibleCount(count => Math.min(count + 24, galleryOrder.length))}>Show more photos</button><p>{galleryOrder.length - visibleCount} more to explore</p></div>}
    </section>
    <section className="photo-journal-invitation"><div><p className="eyebrow">Stay connected</p><h2>More stories from the community.</h2><p>Follow along for updates and more moments from our journeys.</p></div><a className="button" href={instagram} onClick={openInstagram}>Visit our Instagram</a></section>
    <dialog ref={dialogRef} className="photo-lightbox" aria-label="Photo viewer" onClose={closePhoto} onClick={event => { if (event.target === event.currentTarget) closePhoto(); }}>
      {active !== null && <div className="photo-lightbox-inner"><div className="photo-lightbox-top"><span>EL-SHADAI / PHOTO JOURNAL</span><button onClick={closePhoto} aria-label="Close photo viewer">Close <span aria-hidden="true">&times;</span></button></div><div className="photo-lightbox-view" onTouchStart={startSwipe} onTouchEnd={endSwipe}><button className="photo-lightbox-arrow" onClick={() => navigatePhoto(-1)} aria-label="Previous photo">&larr;</button><img src={photoUrl(galleryOrder[active], 'photo')} alt={galleryAlt[galleryOrder[active]] || `Community photo ${active + 1} of ${galleryOrder.length}`} /><button className="photo-lightbox-arrow" onClick={() => navigatePhoto(1)} aria-label="Next photo">&rarr;</button></div><div className="photo-lightbox-bottom" aria-live="polite"><span>{galleryAlt[galleryOrder[active]] || "Moments along the way"}</span><span>{String(active + 1).padStart(2, '0')} / {galleryOrder.length}</span></div></div>}
    </dialog>
  </div>;
}
function Plan() {
  const [search] = useSearchParams();
  const selected = search.get('experience') || '';
  const initialIdeas = [...new Set(search.getAll('idea').filter(validIdea))];
  const initial = (validIdea(selected) ? selected : initialIdeas[0]) || '';
  const [ideas, setIdeas] = useState(initialIdeas);
  const [trip, setTrip] = useState({ experience: initial, date: '', guests: '', name: '', email: '', notes: '' });
  const [sending, setSending] = useState(false);
  const [emailStatus, setEmailStatus] = useState(null);

  useEffect(() => {
    setIdeas(initialIdeas);
    setTrip(current => ({ ...current, experience: initial }));
  }, [search.toString()]);

  const updateTrip = event => {
    setTrip(current => ({ ...current, [event.target.name]: event.target.value }));
    setEmailStatus(null);
  };

  const selectedInterests = ideas.filter(name => name !== trip.experience);
  const toggleIdea = name => {
    setIdeas(current => current.includes(name) ? current.filter(idea => idea !== name) : [...current, name]);
    setEmailStatus(null);
  };

  const sendEnquiry = async event => {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setEmailStatus(null);
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...trip, interests: selectedInterests, website: '' })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || 'We could not send your enquiry. Please try again or use WhatsApp.');
      setEmailStatus({ type: 'success', message: 'Your enquiry has been sent to the El-Shadai team. We’ll reply to the email address you provided.' });
    } catch (error) {
      setEmailStatus({ type: 'error', message: error.message || 'We could not send your enquiry. Please try again or use WhatsApp.' });
    } finally {
      setSending(false);
    }
  };

  const continueOnWhatsApp = event => {
    const form = event.currentTarget.closest('form');
    if (!form.reportValidity()) return;
    const lines = [
      'Hello El-Shadai team, I would like to enquire about a trip with EL-SHADAI COMMUNITY TOURISM.',
      `Experience: ${trip.experience}`,
      `Preferred date: ${trip.date || 'Not decided'}`,
      `Number of people: ${trip.guests || 'Not decided'}`,
      `Name: ${trip.name.trim()}`,
      `Email: ${trip.email.trim()}`
    ];
    if (selectedInterests.length) lines.push(`Also interested in: ${selectedInterests.join(', ')}`);
    if (trip.notes.trim()) lines.push(`Message: ${trip.notes.trim()}`);
    window.open(whatsapp(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return <div className="plan-page">
    <PageHeading eyebrow="Plan your visit" title="Let us help you plan." image="/images/gallery/photo-129.webp" imageAlt="Four people together outdoors">Tell us what you have in mind, and ask about availability, prices and arrangements.</PageHeading>
    <section className="section planning">
      <div className="planning-intro">
        <p className="eyebrow">Get in touch</p>
        <h2>Start a conversation.</h2>
        <p>Share a few details and our team will get back to you by email. You can also send the same enquiry through WhatsApp.</p>
        <ol className="planning-steps">
          <li><span>01</span><div><strong>Tell us your ideas</strong><p>Choose an experience and add any questions.</p></div></li>
          <li><span>02</span><div><strong>Send your enquiry</strong><p>Our team receives it directly and can reply to your email.</p></div></li>
          <li><span>03</span><div><strong>Plan together</strong><p>Discuss dates, prices and arrangements with our team.</p></div></li>
        </ol>
        <p className="planning-contact"><a href="https://share.google/FVopZ7Z6MjdITDSqE" target="_blank" rel="noopener noreferrer">View our Google listing</a></p>
        <p className="planning-contact">Prefer to call? <a href="tel:+254797896694">+254 797 896 694</a></p>
        <p className="planning-contact">Prefer WhatsApp? <a href={whatsapp("Hello El-Shadai team, I would like to ask about EL-SHADAI COMMUNITY TOURISM.")}>Open a WhatsApp chat with us</a>.</p>
      </div>
      <form className="trip-form" onSubmit={sendEnquiry}>
        <label htmlFor="experience">Main experience <span aria-hidden="true">*</span></label>
        <select id="experience" name="experience" value={trip.experience} onChange={updateTrip} required>
          <option value="">Choose an experience</option>
          {experiences.map(item => <option key={item.name} value={item.name}>{item.name}</option>)}
          <option value="Not sure yet">Not sure yet</option>
        </select>
        <fieldset className="interest-picker">
          <legend>Other experiences you might enjoy <span className="optional">(optional)</span></legend>
          <div className="interest-options">
            {experiences.filter(item => item.name !== trip.experience).map(item =>
              <label className="interest-option" key={item.name}>
                <input type="checkbox" checked={ideas.includes(item.name)} onChange={() => toggleIdea(item.name)} />
                <span>{item.name}</span>
              </label>
            )}
          </div>
        </fieldset>
        <div className="form-row">
          <div><label htmlFor="date">Preferred date <span className="optional">(optional)</span></label><input id="date" name="date" type="date" value={trip.date} onChange={updateTrip} /></div>
          <div><label htmlFor="guests">Number of people <span className="optional">(optional)</span></label><input id="guests" name="guests" type="number" min="1" max="1000" placeholder="e.g. 2" value={trip.guests} onChange={updateTrip} /></div>
        </div>
        <div className="form-row">
          <div><label htmlFor="name">Your name <span aria-hidden="true">*</span></label><input id="name" name="name" type="text" autoComplete="name" maxLength="100" value={trip.name} onChange={updateTrip} required /></div>
          <div><label htmlFor="email">Email address <span aria-hidden="true">*</span></label><input id="email" name="email" type="email" autoComplete="email" maxLength="254" value={trip.email} onChange={updateTrip} required /></div>
        </div>
        <label htmlFor="notes">Anything else? <span className="optional">(optional)</span></label>
        <textarea id="notes" name="notes" rows="3" maxLength="1000" placeholder="Ask about transport, timing, accessibility or places to stay" value={trip.notes} onChange={updateTrip} />
        <div className="website-check" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" type="text" tabIndex="-1" autoComplete="off" /></div>
        <button className="button form-submit" type="submit" disabled={sending}>{sending ? 'Sending your enquiry…' : 'Send enquiry by email'}</button>
        <button className="button form-whatsapp" type="button" onClick={continueOnWhatsApp}>Continue on WhatsApp</button>
        <p className="form-note">Your details will be sent to the El-Shadai team by email so we can respond to your enquiry. WhatsApp opens separately with the same details for you to review.</p>
        {emailStatus && <p className={`form-status form-status-${emailStatus.type}`} role={emailStatus.type === 'error' ? 'alert' : 'status'}>{emailStatus.message}</p>}
      </form>
    </section>
  </div>;
}
function NotFound() { return <section className="section"><p className="eyebrow">Page not found</p><h1>We could not find that page.</h1><p>Return home to explore El-Shadai.</p><Link className="button" to="/">Go to homepage</Link></section>; }
function Site() { return <Layout><Routes><Route path="/" element={<Home />} /><Route path="/experiences" element={<Experiences />} /><Route path="/about" element={<About />} /><Route path="/gallery" element={<Gallery />} /><Route path="/plan" element={<Plan />} /><Route path="/support" element={<Support />} /><Route path="*" element={<NotFound />} /></Routes></Layout>; }
export default function App() { return <BrowserRouter><Site /></BrowserRouter>; }
