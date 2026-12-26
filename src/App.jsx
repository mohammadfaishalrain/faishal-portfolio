import React, { useEffect, useState } from 'react';
import { Menu, X, FileDown, ArrowUpRight, ArrowRight, Code2, LayoutTemplate, Server, Database, Terminal, Cloud, Layers3, Github, Linkedin, Facebook, Instagram, Youtube, Mail, Phone, ExternalLink, Send, Check, ChevronUp, MessageCircle, MapPin, GraduationCap } from 'lucide-react';
import { profile, skills, projects } from './data';
import { ProfilePortrait } from './components/ProfilePortrait';
import { ProjectArt } from './components/ProjectArt';
import { TechBadge } from './components/TechBadge';
import { CredlyBadge } from './components/certificates/CredlyBadge';
import './styles.css';

const sections=[['home','Home'],['about','About'],['skills','Skills'],['certificates','Certificates'],['projects','Projects'],['contact','Contact']];
const skillIcons={layout:LayoutTemplate,server:Server,code:Code2,database:Database,terminal:Terminal,cloud:Cloud};
const socialIcons={LinkedIn:Linkedin,GitHub:Github,Facebook:Facebook,Instagram:Instagram,YouTube:Youtube,WhatsApp:MessageCircle};

function Navbar(){
  const [menu,setMenu]=useState(false);
  const [active,setActive]=useState('home');
  useEffect(()=>{
    const update=()=>{
      let current='home';
      for(const [id] of sections){
        const el=document.getElementById(id);
        if(el && el.getBoundingClientRect().top<=140)current=id;
      }
      if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)current='contact';
      setActive(current);
    };
    update();window.addEventListener('scroll',update,{passive:true});
    return ()=>window.removeEventListener('scroll',update);
  },[]);
  return <header className="navbar"><div className="container nav-inner">
    <a className="logo" href="#home" onClick={()=>setMenu(false)} aria-label="Mohammad Faishal Rain, home">MF<span>.</span></a>
    <nav className={menu?'nav-links open':'nav-links'} aria-label="Main navigation">
      {sections.map(([id,label])=><a key={id} href={'#'+id} className={active===id?'active':''} aria-current={active===id?'location':undefined} onClick={()=>setMenu(false)}>{label}</a>)}
    </nav>
    <div className="nav-actions"><a className="resume-btn" href="/Mohammad-Faishal-Rain-Resume.pdf" download><FileDown size={15}/> Resume</a>
    <button className="menu-toggle" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X size={22}/>:<Menu size={22}/>}</button></div>
  </div></header>
}
function SectionHeading({index,label,title,description}){
  return <div className="section-heading"><div className="eyebrow">{index&&<span className="section-index">{index}</span>}<span className="eyebrow-line"/>{label}</div><h2>{title}</h2>{description&&<p>{description}</p>}</div>
}
function Hero(){
  return <section className="hero container" id="home"><div className="hero-copy">
    <div className="eyebrow hero-eyebrow"><span className="tiny-line"/> HELLO, I'M</div>
    <h1>MOHAMMAD<br/>FAISHAL RAIN<span className="name-dot">.</span></h1>
    <div className="hero-role">Full Stack Developer</div>
    <p className="tagline">Turning ideas into elegant, scalable digital experiences.</p>
    <p className="hero-description">I build modern web applications using JavaScript, React.js, Node.js, databases, and cloud technologies.</p>
    <div className="hero-actions"><a className="button primary" href="#projects">View My Projects <ArrowRight size={17}/></a><a className="button secondary" href="#contact">Let's Connect <ArrowUpRight size={17}/></a></div>
    <div className="availability"><span className="available-dot"/> Open to connect</div>
  </div><ProfilePortrait/></section>
}
function About(){
  return <section className="section about-section" id="about"><div className="container">
    <SectionHeading index="01" label="GET TO KNOW ME" title="About Me" description="A little introduction about my journey and interests"/>
    <div className="about-grid">
      <div className="student-card" aria-label="Information technology engineering student at NCIT"><span className="student-initials">IT</span><strong>Engineering Student · NCIT</strong></div>
      <div className="about-copy">
        <p className="about-text">I am a <strong>Bachelor of Engineering in Information Technology (BEIT)</strong> student at <strong>NCIT College</strong> and a dedicated <strong>Full Stack Developer</strong> with a strong passion for building modern, scalable, and high-performance web applications.</p>
        <p className="about-text">I specialize in developing seamless user experiences while working across frontend and backend technologies, including <strong>React.js, Node.js, Express.js, and databases</strong>. I bring a problem-solving mindset, a commitment to clean and efficient code, and a continuous drive to explore emerging technologies.</p>
        <p className="about-text">I am focused on turning innovative ideas into practical digital solutions and continuously growing as a professional software engineer.</p>
        <div className="about-highlights"><span><MapPin size={17}/> Nepal</span><span><GraduationCap size={18}/> BEIT · NCIT</span><span><Code2 size={17}/> Web &amp; Software Development</span></div>
      </div>
    </div>
  </div></section>
}
function Skills(){
  return <section className="section skills-section" id="skills"><div className="container">
    <SectionHeading index="02" label="TOOLKIT" title="Technical Skills" description="The technologies and tools I work with across the stack."/>
    <div className="skills-grid">{skills.map((s,i)=>{
      const Icon=skillIcons[s.icon];
      return <article className="skill-card" key={s.name}><div className="skill-head"><span className={'skill-icon tone-'+i%3}><Icon size={20}/></span><h3>{s.name}</h3></div>
      <div className="skill-tags">{s.items.map(t=><TechBadge key={t} name={t}/>)}</div></article>
    })}</div>
  </div></section>
}
function ProjectCard({project:p}){
  return <article className="project-card"><ProjectArt type={p.type}/>
    <div className="project-info"><div className="project-meta"><span>PROJECT / {p.number}</span><span className="status"><i/>{p.status}</span></div>
    <h3>{p.title}</h3><p>{p.description}</p>
    <div className="skill-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div>
    <div className="project-links">
      {p.github?<a href={p.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={14}/></a>:<span aria-disabled="true"><Github size={16}/> GitHub <small>Pending</small></span>}
      {p.demo?<a href={p.demo} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Live demo <ArrowUpRight size={14}/></a>:<span aria-disabled="true"><ExternalLink size={16}/> Live demo <small>Pending</small></span>}
    </div></div>
  </article>
}
function Projects(){
  return <section className="section projects-section" id="projects"><div className="container">
    <SectionHeading index="04" label="WHAT I'VE CREATED" title="My Projects" description="A few projects that represent my learning and development journey"/>
    <div className="projects-grid">{projects.map(p=><ProjectCard key={p.number} project={p}/>)}</div>
  </div></section>
}
function Certificates(){
  return <section className="section certificates-section" id="certificates"><div className="container">
    <SectionHeading index="03" label="LEARNING MILESTONES" title="Certificates & Achievements" description="Training and credentials from my learning journey"/>
    <div className="certificates-grid"><CredlyBadge/></div>
  </div></section>
}
function SocialLinks({compact=false}){
  return <div className={compact?'socials compact':'socials'}>{Object.entries(profile.socials).map(([name,url])=>{
    const Icon=socialIcons[name];
    return url?<a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}><Icon size={17}/>{!compact&&name}</a>:
    <span key={name} className="social-empty" aria-label={name+' profile not configured'} title={name+' profile not configured'}><Icon size={17}/>{!compact&&<>{name} <small>Pending</small></>}</span>
  })}</div>
}
function Contact(){
  const [sent,setSent]=useState(false);
  function submit(e){
    e.preventDefault();
    const d=Object.fromEntries(new FormData(e.currentTarget));
    const subject=encodeURIComponent(d.subject);
    const body=encodeURIComponent(d.message+'\n\n'+d.name+'\n'+d.email);
    window.location.href='mailto:'+profile.email+'?subject='+subject+'&body='+body;
    setSent(true);
  }
  return <section className="section contact-section" id="contact"><div className="container contact-grid">
    <div><SectionHeading index="05" label="GET IN TOUCH" title="Let's Build Something Together." description="Have an idea or opportunity? Let's connect and create something meaningful."/>
    <div className="contact-details">
      {profile.email&&<a href={'mailto:'+profile.email}><span><Mail size={18}/></span>{profile.email}<ArrowUpRight size={15}/></a>}
      {profile.phone&&<a href={'tel:'+profile.phone}><span><Phone size={18}/></span>{profile.phone}<ArrowUpRight size={15}/></a>}
      {profile.location&&<div className="location-item"><span><MapPin size={18}/></span>{profile.location}</div>}
    </div><SocialLinks/></div>
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row"><label>Name<input name="name" placeholder="Your name" required autoComplete="name"/></label><label>Email<input name="email" type="email" placeholder="you@example.com" required autoComplete="email"/></label></div>
      <label>Subject<input name="subject" placeholder="What is this about?" required/></label>
      <label>Message<textarea name="message" rows="5" placeholder="Tell me about your idea..." required/></label>
      <button className="button primary" type="submit">Open email draft <Send size={16}/></button>
      <p className="form-note" role="status">{sent?<><Check size={15}/> Email draft requested. Send it from your email app.</>:'Opens your email app to send the message.'}</p>
    </form>
  </div></section>
}
function Footer(){
  return <footer><div className="container footer-inner">
    <div className="footer-right"><SocialLinks compact/><a className="back-top" href="#home" aria-label="Back to top"><ChevronUp size={19}/></a></div>
  </div><div className="container footer-credit"><span>© {new Date().getFullYear()} Mohammad Faishal Rain · Designed with care ·</span><a href="#home">Back to top ↑</a></div></footer>
}
export default function App(){return <><Navbar/><main><Hero/><About/><Skills/><Certificates/><Projects/><Contact/></main><Footer/></>}


