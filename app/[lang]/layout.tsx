import {notFound} from 'next/navigation';
import {t,pages} from '../../lib/content';
import Switch from './Switch';
import '../globals.css';
export default async function L({children,params}:{children:React.ReactNode,params:Promise<{lang:string}>}){
 const {lang}=await params; if(lang!=='fr'&&lang!=='en')notFound(); const c=t[lang];
 const link=(i:number)=><a key={i} href={`/${lang}/${pages[i]}`}>{c.nav[i]}</a>;
 return <html lang={lang}><body>
 <header><a className="logo" href={`/${lang}`}><img src="/logo.png" alt="JILTRUST"/></a><nav>{[0,1,2,3].map(link)}</nav><Switch lang={lang}/><a className="btn" href={`/${lang}/contact`}>{c.cta[0]}</a></header>
 <main>{children}</main>
 <footer><img src="/logo.png" alt=""/><br/><b>JILTRUST SARL AU</b><p>Angle Bd Abdelmoumen et rue Soumaya, Résidence Shehrazade I, étage 7, n°32, Palmiers, Casablanca</p>
 <p>RC Casablanca 744737, IF 73326550, ICE 004005810000070, TP 34773708</p><nav>{[2,4,5,6].map(link)}</nav><p>© {new Date().getFullYear()} JILTRUST</p></footer>
 </body></html>}
