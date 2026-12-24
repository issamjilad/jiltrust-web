import {pages,SITE} from '../lib/content';
export default function sitemap(){return ['fr','en'].flatMap(l=>pages.map(p=>({url:`${SITE}/${l}${p?'/'+p:''}`})))}
