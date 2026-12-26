import React from 'react';
import { Atom, FileCode2, Braces, Hexagon, GitBranch, Container, Cloud, Database, Boxes, Workflow, Terminal, Code2 } from 'lucide-react';

const icons={
  HTML:FileCode2,CSS:FileCode2,JavaScript:Braces,'React.js':Atom,'Node.js':Hexagon,
  'Express.js':Code2,'REST APIs':Workflow,MVC:Boxes,Middleware:Workflow,Authentication:Terminal,Routing:Workflow,
  Callbacks:Code2,Promises:Braces,'Async/Await':Braces,'Chrome DevTools':Terminal,
  SQL:Database,NoSQL:Database,Git:GitBranch,GitHub:GitBranch,Docker:Container,
  AWS:Cloud,Azure:Cloud,GCP:Cloud,'CI/CD':Workflow,Kubernetes:Boxes,'Unit Testing':Code2,Caching:Database,
};
export function TechBadge({name}){
  const Icon=icons[name]||Code2;
  return <span className="tech-badge"><Icon size={13} strokeWidth={1.8} aria-hidden="true"/>{name}</span>;
}
