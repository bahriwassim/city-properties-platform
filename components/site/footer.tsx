import Image from 'next/image';
import Link from 'next/link';
import { Band } from '@/components/site/band';
import { ValuationCTA } from '@/components/site/valuation-cta';
import { copy } from '@/data/copy';
import styles from './footer.module.css';

export function Footer() {
  return <>
    <Band tone="grey-200" className="footer-request-band">
      <ValuationCTA variant="inline" location="site-footer">Request a valuation</ValuationCTA>
    </Band>
    <footer className={styles.footer}>
      <Link href="/" aria-label="City Properties home">
        <Image className={styles.brand} src="/city-properties-logo.png" alt="City Properties" width={120} height={140} />
      </Link>
      <section className={styles.offices}>
        <h2>Our offices:</h2>
        <address>12 Lower Hatch Street, Dublin 2</address>
        <address>Newlands House, Baldonnell Road, Baldonnell, Co. Dublin</address>
        <address>Botanic Court, Botanic Road, Glasnevin, Dublin 9</address>
      </section>
      <div className={styles.contact}>
        <a className={styles.phone} href="tel:+35314595941">+353 1 459 5941</a>
        <a href="mailto:info@cityproperties.ie">info@cityproperties.ie</a>
      </div>
      <small>PSRA Licence No: 001363</small>
      <div className={styles.marks}>
        <Image src="/rics.svg" alt="Royal Institution of Chartered Surveyors (RICS)" width={158} height={55} />
        <Image className={styles.psra} src="/psra.png" alt="Property Services Regulatory Authority (PSRA)" width={935} height={330} unoptimized />
        <Image src="/scsi.svg" alt="Society of Chartered Surveyors Ireland (SCSI)" width={424} height={82} />
      </div>
      <nav aria-label="Legal">
        <Link href="/privacy-policy">{copy.footer.privacy}</Link>
        <Link href="/cookie-policy">{copy.footer.cookies}</Link>
        <Link href="/terms">{copy.footer.terms}</Link>
      </nav>
    </footer>
  </>;
}
