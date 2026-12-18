import type { Metadata } from 'next';
import { PageHeader } from '@/components/site/page-header';
import { PAGE_HEADERS } from '@/data/page-headers';
import { ValuationCTA } from '@/components/site/valuation-cta';
import { PropertyFilters } from '@/components/properties/filters';
import { FilterPanel } from '@/components/properties/filter-panel';
import { PropertyGrid } from '@/components/properties/property-grid';
import { PropertyDisplay } from '@/components/properties/property-display';
import { SectionHeading } from '@/components/site/section-heading';
import { getProperties,normalizeSearchParams } from '@/lib/data';
import { copy } from '@/data/copy';
export const metadata:Metadata={title:'Commercial premises in Dublin',description:'Browse Dublin offices, shops and industrial units. Ask about a viewing or request an estimate for your own premises.'};
export default async function CommercialPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){const params=normalizeSearchParams(await searchParams);const {data,error}=await getProperties({listing:'commercial',filters:params});return <><PageHeader eyebrow="Commercial · Dublin" title={'Business premises\nin Dublin'} accentWord="Dublin" intro={copy.home.commercialIntro} secondaryCta={{label:'Request a commercial valuation',href:'/valuation?type=sell&topic=commercial'}} {...PAGE_HEADERS.commercial}/><section className="catalogue wrap"><FilterPanel><PropertyFilters searchParams={params} listing="commercial"/></FilterPanel><div className="catalogue-list-head"><SectionHeading eyebrow="Commercial property" title="Commercial listings"><p>Check the asking price or rent where listed. Tell us about your business and any access or storage requirements.</p></SectionHeading></div>{error?<div className="empty-state"><h3>Properties are unavailable just now.</h3><p>Please try again or contact our team.</p><ValuationCTA location="commercial-load-error" type="sell" topic="commercial">Request a valuation</ValuationCTA></div>:<PropertyDisplay initial={params.view}><PropertyGrid properties={data} empty="No properties in this category right now."/></PropertyDisplay>}</section></>}






