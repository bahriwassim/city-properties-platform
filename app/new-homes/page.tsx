import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/site/page-header';
import { PAGE_HEADERS } from '@/data/page-headers';
import { ValuationCTA } from '@/components/site/valuation-cta';
import { getDevelopments } from '@/lib/data';
import { SectionHeading } from '@/components/site/section-heading';
import { EmptyAlert } from '@/components/site/empty-alert';

export const metadata:Metadata={title:'New homes and developments in Dublin',description:'Explore new developments in Dublin and contact us about available homes, layouts and viewings.'};
export default async function NewHomesPage(){const {data,error}=await getDevelopments();return <><PageHeader eyebrow="New homes · Dublin" title={'Find a new home\nin Dublin'} accentWord="Dublin" intro="Choose a development to see its location and ask which homes are available." secondaryCta={{label:'Selling your home? Request a valuation',href:'/valuation?type=sell'}} {...PAGE_HEADERS.newHomes}/><section className="catalogue wrap"><SectionHeading eyebrow="New homes" title="New developments"><p>Tell us which layout interests you and when you hope to move.</p></SectionHeading>{error?<div className="empty-inline">Developments are unavailable just now. <Link href="/contact">Ask about a development</Link></div>:data.length?<><div className="development-list">{data.map(d=><Link key={d.id} href={`/new-homes/${d.slug}`}><span>{d.location}{d.demo_data&&<b className="demo-inline-tag">Demonstration listing</b>}</span><h3>{d.name}</h3><span>{d.availability||'View development'} ↗</span></Link>)}</div><div className="listing-valuation-link"><ValuationCTA location="new-homes-listings" type="sell">Request a valuation</ValuationCTA></div></>:<EmptyAlert interest="new homes"/>}</section></>}

