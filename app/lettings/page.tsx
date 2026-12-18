import type { Metadata } from 'next';
import { PageHeader } from '@/components/site/page-header';
import { PAGE_HEADERS } from '@/data/page-headers';
import Link from 'next/link';
import { PropertyFilters } from '@/components/properties/filters';
import { FilterPanel } from '@/components/properties/filter-panel';
import { PropertyGrid } from '@/components/properties/property-grid';
import { PropertyDisplay } from '@/components/properties/property-display';
import { SectionHeading } from '@/components/site/section-heading';
import { getProperties,normalizeSearchParams } from '@/lib/data';
import { EmptyAlert } from '@/components/site/empty-alert';
export const metadata:Metadata={title:'Dublin houses and apartments to rent',description:'Find a home to rent in Dublin by area and monthly budget. Enquire about availability or arrange a viewing.'};
export default async function LettingsPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){const params=normalizeSearchParams(await searchParams);const {data,error}=await getProperties({listing:'rent',filters:params});return <><PageHeader eyebrow="Homes to rent · Dublin" title={'Rent a home\nin Dublin'} accentWord="Dublin" intro="Start with your monthly budget and the areas that suit your commute. Ask us when a property is available to move into." secondaryCta={{label:'Landlord? Request a rental estimate',href:'/valuation?type=let'}} {...PAGE_HEADERS.lettings}/><section className="catalogue wrap"><FilterPanel><PropertyFilters searchParams={params} listing="rent"/></FilterPanel><div className="catalogue-list-head"><SectionHeading eyebrow="Lettings" title="Homes to rent"><p>Found a place you like? Send an enquiry from the listing with your preferred move-in date.</p></SectionHeading></div>{error?<div className="empty-inline">Rentals are unavailable just now. <Link href="/contact">Talk to our lettings team</Link></div>:data.length?<PropertyDisplay initial={params.view}><PropertyGrid properties={data}/></PropertyDisplay>:<EmptyAlert interest="residential lettings"/>}</section></>}





