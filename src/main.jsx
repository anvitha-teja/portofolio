import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Download, Instagram, Mail, MapPin, Menu, Phone, X, Crown, Clapperboard, Star, Trophy } from 'lucide-react';
import model from './models/anvitha.js';
import './style.css';

const routePath = window.location.pathname.replace(/\/$/, '') || '/';
const route = routePath === '/' ? 'home' : routePath.slice(1);
const routes = [
  ['Portraits', '/polaroids'],
  ['Western', '/western'],
  ['Traditional', '/traditional'],
];
const homeLinks = [['About', '/#about'], ['Contact', '/#contact']];
const iconMap = { crown: Crown, film: Clapperboard, star: Star, trophy: Trophy };
const photoStyle = (item) => ({ objectPosition: item.focalPoint });
const instagramUrl = (value = '') => /^https?:\/\//i.test(value) ? value : `https://www.instagram.com/${value.replace(/^@/, '')}/`;
const phoneHref = model.contact.phoneDial || model.contact.phone.replace(/[^\d+]/g, '');
const asText = (value) => Array.isArray(value) ? value.filter(Boolean).join(' · ') : typeof value === 'boolean' ? (value ? 'Yes' : 'No') : value;
const profileFacts = [
  ['Age', model.age], ['Gender', model.gender], ['State', model.state], ['Languages', asText(model.languages)],
  ['Experience', model.experience], ['Categories', asText(model.categories)], ['Interests', asText(model.interests)],
  ['Available', model.available], ['Locations', asText(model.availableLocations)],
].filter(([, value]) => value !== '' && value !== undefined && value !== null);

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [viewer, setViewer] = useState(null);
  const [shareLabel, setShareLabel] = useState('Share portfolio link');
  const currentGroup = viewer ? model.photos[viewer.group] : [];
  const currentPhoto = viewer ? currentGroup[viewer.index] : null;

  useEffect(() => {
    document.body.classList.toggle('has-overlay', menuOpen || Boolean(viewer));
    return () => document.body.classList.remove('has-overlay');
  }, [menuOpen, viewer]);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') { setMenuOpen(false); setViewer(null); }
      if (viewer && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
        const direction = event.key === 'ArrowRight' ? 1 : -1;
        setViewer((current) => ({ ...current, index: (current.index + direction + model.photos[current.group].length) % model.photos[current.group].length }));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [viewer]);

  useEffect(() => {
    if (route !== 'home' || new URLSearchParams(window.location.search).get('print') !== 'portfolio') return;
    const printCard = async () => {
      const image = document.querySelector('#about .about-photo img');
      if (image?.decode) { try { await image.decode(); } catch { /* Use the printable card even if its photo fails. */ } }
      window.history.replaceState({}, '', '/');
      window.print();
    };
    window.setTimeout(printCard, 250);
  }, []);

  const openViewer = (group, index) => setViewer({ group, index });
  const moveViewer = (direction) => setViewer((current) => current ? ({ ...current, index: (current.index + direction + model.photos[current.group].length) % model.photos[current.group].length }) : current);
  const downloadPortfolio = () => {
    if (route !== 'home') window.location.href = '/?print=portfolio';
    else window.print();
  };
  const sharePortfolio = async () => {
    try {
      if (navigator.share) await navigator.share({ title: `${model.stageName} · Portfolio`, url: window.location.href });
      else { await navigator.clipboard.writeText(window.location.origin); setShareLabel('Link copied'); window.setTimeout(() => setShareLabel('Share portfolio link'), 2200); }
    } catch { /* Sharing can be cancelled by the visitor. */ }
  };
  const closeMenu = () => setMenuOpen(false);

  const Header = () => <header className="topbar"><a className="wordmark" href="/">{model.stageName}<span>✦</span></a><nav className="desktop-nav" aria-label="Main navigation"><a className={route === 'home' ? 'active' : ''} href="/">Home</a>{routes.map(([label, path]) => <a className={route === path.slice(1) ? 'active' : ''} key={path} href={path}>{label}</a>)}{homeLinks.map(([label, path]) => <a key={path} href={path}>{label}</a>)}</nav><button className="top-download" onClick={downloadPortfolio}><Download size={14}/> Download Portfolio</button><button className="menu-trigger" onClick={() => setMenuOpen(true)} aria-expanded={menuOpen}>Menu <span>+</span></button></header>;
  const Footer = () => <footer className="site-footer"><a className="wordmark" href="/">{model.stageName}<span>✦</span></a><span>© {new Date().getFullYear()} {model.stageName}. All rights reserved.</span><span className="footer-madeby">Made by {model.siteCredit.name}{model.siteCredit.instagram ? <a href={instagramUrl(model.siteCredit.instagram)} target="_blank" rel="noreferrer" aria-label={`${model.siteCredit.name} on Instagram`}><Instagram size={16}/></a> : <span className="footer-ig-pending" title="Add the Instagram handle in the model config"><Instagram size={16}/></span>}</span></footer>;
  const PhotoButton = ({ group, item, index, className = '' }) => <button className={`photo-button ${className}`} onClick={() => openViewer(group, index)} aria-label={`View ${item.alt}`}><img src={item.src} alt={item.alt} style={photoStyle(item)} loading="lazy" decoding="async"/><span className="photo-overlay"><b>{item.tag}</b><em>{item.alt}</em></span></button>;

  const HomePage = () => <>
    <section className="home-page" id="home"><div className="home-shell"><div className="cover"><div className="cover-background" aria-hidden="true" style={model.photos.heroBackground ? { backgroundImage: `linear-gradient(90deg,rgba(245,232,224,.76),rgba(245,232,224,.1)),url(${model.photos.heroBackground})` } : undefined}/><div className="cover-copy"><p className="cover-roles">{model.roles.join(' · ')}</p><h1>{model.stageName}</h1><p className="cover-tagline">{model.tagline}</p><p className="cover-bio">{model.bio}</p><a className="primary-link" href="/polaroids">Explore my portfolio <ArrowRight size={16}/></a><div className="cover-social">{model.contact.whatsapp && <a href={`https://wa.me/${model.contact.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>}{phoneHref && <a href={`tel:${phoneHref}`}>Call</a>}</div></div><div className="cover-meta"><span>Issue 01</span><span>{model.roles.join(' · ')}</span><span>{model.city}{model.state ? `, ${model.state}` : ''}, {model.country}</span></div><a className="scroll-hint" href="#collections"><ArrowDown size={15}/> Scroll to explore</a></div></div></section>
    <nav className="landing-categories home-shell" id="collections" aria-label="Portfolio collections">
      <a className="landing-category polaroids-link" href="/polaroids"><img src={model.photos.polaroids[0].src} alt="" loading="lazy" decoding="async"/><span><small>01 · {model.photos.polaroids.length} portraits</small><strong>Portraits</strong><em>View collection <ArrowRight size={14}/></em></span></a>
      <a className="landing-category western-link" href="/western"><img src={model.photos.western[0].src} alt="" loading="lazy" decoding="async"/><span><small>02 · Modern looks</small><strong>Western</strong><em>View {model.photos.western.length} looks <ArrowRight size={14}/></em></span></a>
      <a className="landing-category traditional-link" href="/traditional"><img src={model.photos.traditional[0].src} alt="" loading="lazy" decoding="async"/><span><small>03 · Indian soul</small><strong>Traditional</strong><em>View {model.photos.traditional.length} looks <ArrowRight size={14}/></em></span></a>
    </nav>
    <section className="achievements-section" id="achievements"><div className="home-shell"><div className="achievements-title"><span></span><h2>Achievements</h2><span></span></div><div className="achievements-grid">{model.achievements.map((item) => { const Icon = iconMap[item.icon]; return <div className="achievement" key={item.title}><Icon size={19}/><strong>{item.title}</strong><span>{item.detail}</span></div>; })}<p className="dream-note">More dreams<br/>in progress...</p></div></div></section>
    <section className="about-section" id="about"><div className="home-shell about-layout"><div className="about-photo"><img src={model.photos.about.src} alt={model.photos.about.alt} style={photoStyle(model.photos.about)}/></div><div className="about-copy"><p className="eyebrow">The person behind the frame</p><h2>About Me</h2><p>{model.about}</p><a className="outline-link" href="#contact">Know more <ArrowRight size={15}/></a></div><div className="about-details"><div className="measurements">{Object.entries(model.measurements).filter(([, value]) => value).map(([label, value]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div><p><MapPin size={17}/>{model.city}{model.state ? `, ${model.state}` : ''}, {model.country}</p>{model.contact.email && <p><Mail size={17}/><a href={`mailto:${model.contact.email}`}>{model.contact.email}</a></p>}{phoneHref && <p><Phone size={17}/><a href={`tel:${phoneHref}`}>{model.contact.phone}</a></p>}{model.contact.instagram && <p><Instagram size={17}/><a href={instagramUrl(model.contact.instagram)} target="_blank" rel="noreferrer">Instagram</a></p>}{profileFacts.length > 0 && <dl className="profile-facts">{profileFacts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}<button className="about-download" onClick={downloadPortfolio}><Download size={14}/> Download portfolio PDF</button></div></div></section>
    <section className="contact-section" id="contact"><div className="home-shell contact-panel"><div><p className="eyebrow">For bookings &amp; collaborations</p><h2>Let’s create something<br/><em>beautiful together.</em></h2>{(model.contact.whatsapp || phoneHref || model.contact.email) && <p>Call or message {model.stageName} directly to get in touch.</p>}</div><div className="contact-actions">{model.contact.whatsapp && <a href={`https://wa.me/${model.contact.whatsapp}`} target="_blank" rel="noreferrer" className="contact-button dark-button">WhatsApp <ArrowUpRight size={16}/></a>}{phoneHref && <a href={`tel:${phoneHref}`} className="contact-button outline-link">Call {model.stageName} <Phone size={16}/></a>}{model.contact.email && <a href={`mailto:${model.contact.email}`} className="contact-button outline-link">Email <Mail size={16}/></a>}{model.contact.instagram && <a href={instagramUrl(model.contact.instagram)} target="_blank" rel="noreferrer" className="contact-button outline-link">Instagram <Instagram size={16}/></a>}<button className="share-link" onClick={sharePortfolio}>{shareLabel}<ArrowUpRight size={15}/></button></div></div></section>
  </>;

  const PolaroidsPage = () => <section className="gallery-page polaroids-page"><div className="page-shell"><p className="eyebrow">{model.stageName} · Portfolio</p><div className="gallery-title-row"><h1>Portraits</h1><p>{model.photos.polaroids.length} looks across<br/>modern and traditional style.</p></div><div className="polaroid-grid">{model.photos.polaroids.map((item, index) => <button className={`polaroid-frame ${index % 3 === 1 ? 'tilt-left' : index % 3 === 2 ? 'tilt-right' : ''}`} key={`${item.src}-${index}`} onClick={() => openViewer('polaroids', index)} aria-label={`Open portrait ${index + 1}`}><img src={item.src} alt={item.alt} style={photoStyle(item)} loading="lazy" decoding="async"/><span>{item.tag}</span></button>)}</div><div className="page-next"><a href="/western">Next · Western <ArrowRight size={15}/></a></div></div></section>;

  const WesternPage = () => <section className="gallery-page western-page"><div className="page-shell"><p className="eyebrow">{model.stageName} · Portfolio · Modern looks</p><div className="western-page-head"><h1>Western</h1><p>{model.photos.western.length} looks<br/>with a modern point of view.</p></div><div className="western-gallery">{model.photos.western.map((item,index)=><PhotoButton group="western" item={item} index={index} key={item.src}/>)}</div><div className="page-next"><a href="/traditional">Next · Traditional <ArrowRight size={15}/></a></div></div></section>;

  const TraditionalPage = () => <section className="gallery-page traditional-page"><div className="page-shell"><p className="eyebrow">{model.stageName} · Portfolio · Indian soul</p><div className="traditional-page-head"><span>Grace in every drape</span><h1>Traditional</h1><p>{model.photos.traditional.length} portraits celebrating rich colour, craft and Indian attire.</p></div><div className="traditional-gallery">{model.photos.traditional.map((item,index)=><PhotoButton group="traditional" item={item} index={index} className={`traditional-portrait traditional-${index+1}`} key={`${item.src}-${index}`}/>)}</div><div className="category-labels"><span>Sarees</span><i>·</i><span>Ethnic wear</span><i>·</i><span>Indian style</span></div><div className="page-next"><a href="/">Back to cover <ArrowRight size={15}/></a></div></div></section>;

  const page = route === 'polaroids' ? <PolaroidsPage/> : route === 'western' ? <WesternPage/> : route === 'traditional' ? <TraditionalPage/> : <HomePage/>;
  return <main><div className="page-header"><Header/></div>{page}<Footer/>
    {menuOpen && <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Portfolio navigation"><div className="menu-head"><a className="wordmark" href="/">{model.stageName}<span>✦</span></a><button onClick={closeMenu}>Close <X size={18}/></button></div><nav>{[['Home','/'],...routes,...homeLinks].map(([label,path],index)=><a key={path} href={path}><small>{String(index+1).padStart(2,'0')}</small><span>{label}</span><ArrowUpRight size={18}/></a>)}</nav><button className="menu-download" onClick={downloadPortfolio}><Download size={14}/> Download portfolio PDF</button></div>}
    {viewer && currentPhoto && <div className="viewer" role="dialog" aria-modal="true" aria-label="Portfolio photo viewer" onClick={() => setViewer(null)} onTouchStart={(event) => { event.currentTarget.dataset.touchX=String(event.touches[0].clientX); }} onTouchEnd={(event) => { const delta=event.changedTouches[0].clientX-Number(event.currentTarget.dataset.touchX||0); if(Math.abs(delta)>45)moveViewer(delta<0?1:-1); }}><div className="viewer-top"><span>{viewer.group} · {String(viewer.index+1).padStart(2,'0')} / {String(currentGroup.length).padStart(2,'0')}</span><button onClick={() => setViewer(null)}>Close <X size={16}/></button></div><img className="viewer-image" src={currentPhoto.src} alt={currentPhoto.alt} onClick={(event)=>event.stopPropagation()}/><div className="viewer-thumbs" onClick={(event)=>event.stopPropagation()}>{currentGroup.map((item,index)=><button key={`${item.src}-${index}`} className={index===viewer.index?'selected':''} onClick={()=>setViewer({...viewer,index})}><img src={item.src} alt=""/></button>)}</div></div>}
  </main>;
}

createRoot(document.getElementById('root')).render(<App/>);
