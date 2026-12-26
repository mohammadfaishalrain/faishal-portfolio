import fs from 'node:fs';
import { profile, skills, projects } from '../src/data.js';

const clean = s => String(s).replace(/[^\x20-\x7E]/g,' ').replace(/([\\()])/g,'\\$1');
const commands = [];
function line(text,x,y,size=11,font='F1',color='0.14 0.19 0.29'){
  commands.push(`BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${y} Tm (${clean(text)}) Tj ET`);
}
line(profile.name.toUpperCase(),48,790,23,'F2','0.13 0.17 0.30');
line('Full Stack Developer',48,764,15,'F1','0.30 0.30 0.75');
line([profile.email,profile.phone].filter(Boolean).join(' | '),48,741);
line('PROFILE',48,698,11,'F2','0.30 0.30 0.75');
line('Full Stack Developer focused on modern, scalable and user-friendly web applications.',48,677,11);
line('TECHNICAL SKILLS',48,634,11,'F2','0.30 0.30 0.75');
let y=611;
for(const skill of skills){
  line(skill.name,48,y,11,'F2');
  line(skill.items.join(', '),160,y,10);
  y-=27;
}
line('PROJECT CONCEPTS',48,416,11,'F2','0.30 0.30 0.75');
y=391;
for(const p of projects){
  line(p.title,48,y,12,'F2');
  const words=p.description.split(' ');let row='',rows=[];
  for(const w of words){if((row+' '+w).length>87){rows.push(row);row=w}else row+=(row?' ':'')+w}
  if(row)rows.push(row);
  for(const r of rows){y-=16;line(r,48,y,10)}
  y-=20;
}
const stream=commands.join('\n');
const objects=[
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
  `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`
];
let pdf='%PDF-1.4\n', offsets=[0];
objects.forEach((o,i)=>{offsets.push(Buffer.byteLength(pdf));pdf+=`${i+1} 0 obj\n${o}\nendobj\n`});
const start=Buffer.byteLength(pdf);
pdf+=`xref\n0 ${objects.length+1}\n0000000000 65535 f \n`;
for(const offset of offsets.slice(1))pdf+=String(offset).padStart(10,'0')+' 00000 n \n';
pdf+=`trailer\n<< /Size ${objects.length+1} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`;
fs.writeFileSync(new URL('../public/Mohammad-Faishal-Rain-Resume.pdf',import.meta.url),pdf);
