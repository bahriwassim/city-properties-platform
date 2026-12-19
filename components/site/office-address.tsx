import { siteContent, type Office } from '@/data/site-content';

export function OfficeAddress({ office }: { office: Office }) {
  return office.name === 'North Dublin'
    ? <span style={{ whiteSpace: 'pre-line' }}>{office.address.replaceAll(', ', '\n')}</span>
    : <>{office.address}</>;
}

export function OfficeBlocks() {
  return siteContent.offices.items.map(office => (
    <p key={office.name}><strong>{office.name}</strong><br/><OfficeAddress office={office}/></p>
  ));
}
