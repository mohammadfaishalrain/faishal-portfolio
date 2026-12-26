import React from 'react';
import { Code2 } from 'lucide-react';
import { profile } from '../data';

export function ProfilePortrait(){
  return <figure className="profile-portrait">
    <div className="portrait-image">
      <img src="/mohammad-faishal-rain.jpg" alt="Mohammad Faishal Rain with mountains in the background" width="900" height="900" fetchPriority="high"/>
    </div>
    <figcaption><div><strong>{profile.name}</strong><span>Full Stack Developer</span></div><span className="portrait-icon" aria-hidden="true"><Code2 size={19}/></span></figcaption>
  </figure>
}
