import React from 'react';

export function ProjectArt({ type }) {
  const placement = type === 'placement';
  return <div className={'project-art '+(placement?'placement':'college')} role="img" aria-label={placement?'Illustrative placement portal interface concept':'Illustrative college management dashboard concept'}>
    <div className="mock-window" aria-hidden="true">
      <div className="mock-browser"><span className="lights"><i/><i/><i/></span><span>{placement?'Placement workspace':'College workspace'}</span></div>
      <div className="mock-body">
        <div className="mock-sidebar">
          <div className="mock-logo">{placement?'P':'C'}</div>
          {['Overview','Directory','Activity','Settings'].map((x,i)=><div key={x} className={'mock-nav '+(i===0?'selected':'')}><i/>{x}</div>)}
        </div>
        <div className="mock-content">
          <div className="mock-heading">{placement?'Opportunity board':'Campus overview'}</div>
          <div className="mock-sub">{placement?'Internships & placements':'Academic workspace'}</div>
          {placement ? <div className="opportunity-list">
            {['Frontend Intern','Product Design Intern','Graduate Engineer'].map((x,i)=><div className="opportunity" key={x}><span className={'op-icon n'+i}>{['F','P','G'][i]}</span><span><b>{x}</b><small>{['Web development','Design team','Engineering'][i]}</small></span><i>↗</i></div>)}
          </div> : <>
            <div className="mock-tiles"><div><i/> Students</div><div><i/> Courses</div></div>
            <div className="mock-chart"><span>Attendance overview</span><svg viewBox="0 0 180 58" preserveAspectRatio="none"><path d="M0 47L22 39L45 43L67 23L90 29L113 15L135 20L158 8L180 13V58H0Z" fill="#7774ed" opacity=".15"/><path d="M0 47L22 39L45 43L67 23L90 29L113 15L135 20L158 8L180 13" stroke="#8179f6" strokeWidth="2" fill="none"/></svg></div>
          </>}
        </div>
      </div>
    </div>
  </div>
}
