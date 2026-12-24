'use client';
import {usePathname} from 'next/navigation';
export default function Switch({lang}:{lang:string}){const o=lang==='fr'?'en':'fr';
 return <a hrefLang={o} href={usePathname().replace(/^\/(fr|en)/,'/'+o)}>{o.toUpperCase()}</a>}
