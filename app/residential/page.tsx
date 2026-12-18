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
export const metadata:Metadata={title:'Houses and apartments for sale in Dublin',description:'Compare Dublin homes by area, price and number of bedrooms. View photos and ask City Properties about a viewing.'};
export default async function ResidentialPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){const params=normalizeSearchParams(await searchParams);const {data,error}=await getProperties({listing:'sale',filters:params});return <><PageHeader eyebrow="Homes for sale · Dublin" title={'Buy a home\nin Dublin'} accentWord="Dublin" intro={copy.home.residentialIntro} secondaryCta={{label:'Selling too? Request a valuation',href:'/valuation?type=sell'}} {...PAGE_HEADERS.residential}/><section className="catalogue wrap"><FilterPanel><PropertyFilters searchParams={params} listing="sale"/></FilterPanel><div className="catalogue-list-head"><SectionHeading eyebrow="Homes for sale" title="Houses and apartments for sale"><p>Open a listing to see the photos and ask about a viewing.</p></SectionHeading></div>{error?<div className="empty-state"><h3>Properties are unavailable just now.</h3><p>Please try again or contact our team.</p><ValuationCTA location="residential-load-error" type="sell">Request a valuation</ValuationCTA></div>:<PropertyDisplay initial={params.view}><PropertyGrid properties={data} empty="No properties in this category right now."/></PropertyDisplay>}</section></>}






