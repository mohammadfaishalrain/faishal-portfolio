import React from 'react';

export function HeroArt() {
  return <div className="hero-art" role="img" aria-label="Abstract isometric layers of code on a coordinate grid">
    <div className="art-top"><span><i /> SYSTEM / 01</span><span>FIG. 01</span></div>
    <svg className="isometric" viewBox="0 0 520 390" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="topLayer" x1="110" y1="130" x2="380" y2="290" gradientUnits="userSpaceOnUse"><stop stopColor="#333779"/><stop offset="1" stopColor="#152443"/></linearGradient>
        <linearGradient id="edgeLayer" x1="130" y1="230" x2="400" y2="260" gradientUnits="userSpaceOnUse"><stop stopColor="#655bf6"/><stop offset="1" stopColor="#25cbe2"/></linearGradient>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="#526283" strokeOpacity=".24" strokeWidth="1"/></pattern>
      </defs>
      <rect width="520" height="390" fill="url(#grid)" />
      <g stroke="#62769e" strokeOpacity=".35" strokeDasharray="4 6">
        <path d="M74 278L256 368L450 272M256 43V368M74 278L260 181L450 272"/>
        <path d="M104 225L104 272M416 220V265M256 301V343"/>
      </g>
      <g stroke="#566991" strokeWidth="1">
        <path d="M81 276L260 187L440 276L260 365Z" fill="#111a30" fillOpacity=".8"/>
        <path d="M113 276L260 203L408 276L260 350Z"/>
        <path d="M145 276L260 219L376 276L260 334Z"/>
        <path d="M177 276L260 235L344 276L260 318Z"/>
      </g>
      {[0,1,2].map((n)=> {
        const y=239-n*49;
        return <g key={n}>
          <path d={`M100 ${y}L260 ${y-80}L420 ${y}L260 ${y+80}Z`} fill="url(#topLayer)" stroke={n===2?'#8b83ff':'#555bb3'} strokeWidth="1.6"/>
          <path d={`M100 ${y}L260 ${y+80}V${y+92}L100 ${y+12}Z`} fill="#29275f" stroke="#7169ff"/>
          <path d={`M260 ${y+80}L420 ${y}V${y+12}L260 ${y+92}Z`} fill="#143047" stroke="#39bcd6"/>
          <path d={`M106 ${y+2}L260 ${y+79}L414 ${y+2}`} stroke="url(#edgeLayer)" strokeWidth="2"/>
        </g>
      })}
      <g stroke="#a49bff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M235 107L210 121L235 134M285 107L310 121L285 134M272 102L247 140"/>
      </g>
      <g fill="#59e1f0"><circle cx="100" cy="141" r="3"/><circle cx="420" cy="190" r="3"/><circle cx="260" cy="288" r="3"/></g>
      <g stroke="#51c7df" strokeOpacity=".6"><path d="M100 141L70 126H48M420 190L450 175H474"/></g>
    </svg>
    <div className="art-bottom"><span>01 / CODE STRUCTURE</span><span>◇</span></div>
  </div>
}

export function AboutArt() {
  return <div className="about-art" role="img" aria-label="A stylized developer workspace code editor">
    <div className="editor">
      <div className="editor-bar"><span className="lights"><i/><i/><i/></span><span>developer.js</span><span>···</span></div>
      <div className="editor-code">
        {[
          <><b>const</b> developer = {'{'}</>,
          <>&nbsp;&nbsp;focus: <em>"full stack"</em>,</>,
          <>&nbsp;&nbsp;build: <em>"with purpose"</em>,</>,
          <>&nbsp;&nbsp;curiosity: <strong>true</strong></>,
          <>{'};'}</>,
        ].map((line,i)=><div className="code-line" key={i}><span>{String(i+1).padStart(2,'0')}</span><code>{line}</code></div>)}
      </div>
    </div>
  </div>
}
