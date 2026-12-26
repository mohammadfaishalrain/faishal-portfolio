import { Award, ArrowUpRight } from 'lucide-react';

const badgeUrl = 'https://www.credly.com/badges/a50190a8-a402-4233-b592-6a879f201d0d/linked_in?t=thmxkw';

export function CredlyBadge() {
  return <article className="certificate-card">
    <div className="certificate-mark"><Award size={30}/></div>
    <div className="certificate-copy"><span className="certificate-label">CREDLY BADGE</span><h3>Verified learning achievement</h3><p>View my credential and badge details on Credly.</p></div>
    <a className="certificate-link" href={badgeUrl} target="_blank" rel="noreferrer" aria-label="View Credly badge"><ArrowUpRight size={20}/></a>
  </article>;
}
