import {notFound} from 'next/navigation';
import {t,tech,pages,SITE} from '../../../lib/content';
import Form from '../Form';
type P={params:Promise<{lang:'fr'|'en',page?:string[]}>};
async function get({params}:P){const {lang,page=[]}=await params;const slug=page.join('/');const i=pages.indexOf(slug);if(!t[lang]||i<0)notFound();return {lang,slug,i,c:t[lang]}}
export async function generateMetadata(p:P){const {lang,slug,i,c}=await get(p);const u=(l:string)=>`${SITE}/${l}${slug?'/'+slug:''}`;
 const title=`${c.title[i]} | JILTRUST`,description=c.lead[i]||c.title[i];
 return {title,description,alternates:{canonical:u(lang),languages:{fr:u('fr'),en:u('en'),'x-default':u('fr')}},openGraph:{title,description,url:u(lang),locale:lang}}}
export default async function Page(p:P){const {lang,i,c}=await get(p);
 const list=(d:[string,string[]][],cls='rows')=><div className={cls}>{d.map(([h,x])=><section key={h}><h2>{h}</h2><ul>{x.map(v=><li key={v}>{v}</li>)}</ul></section>)}</div>;
 return <><div className={i?'hero small':'hero'}><h1>{c.title[i]}</h1><p>{c.lead[i]}</p>
 {i===0&&<p><a className="btn" href={`/${lang}/contact`}>{c.cta[0]}</a> <a className="btn ghost" href={`/${lang}/services`}>{c.cta[1]}</a></p>}</div>
 {i===0&&<>{list(c.services)}{list(c.home,'rows steps')}</>}
 {i===1&&list(c.about)}{i===2&&list(c.services)}{i===3&&list(tech)}
 {i===4&&<Form l={c.form} lang={lang} siteKey={process.env.TURNSTILE_SITE_KEY||''}/>}
 {i===5&&<p className="rows">{c.legal}</p>}{i===6&&<p className="rows">{c.privacy}</p>}
 {i>0&&i<4&&<p className="rows"><a className="btn" href={`/${lang}/contact`}>{c.cta[0]}</a></p>}</>}
