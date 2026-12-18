import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const personal = 'Adrian Watkins';
const publishers = Object.freeze({
  'ai-in-asia': ['aiinasia.com','AI in Asia'],
  'ai-in-europe': ['aiineurope.co','AI in Europe'],
  'ai-in-arabia': ['aiinarabia.com','AI in Arabia'],
  payline: ['payline.sg','PayLine'],
  coewatch: ['coewatch.sg','COEwatch'],
  hdbhood: ['hdbhood.sg','HDBhood'],
  duedate: ['duedate.sg','DueDate'],
  tradechecked: ['tradechecked.sg','TradeChecked'],
});
const index = new URL('../src/data/cross-posts.json', import.meta.url);
const args = process.argv.slice(2);
assert.ok(args.length === 0 || (args.length === 1 && args[0] === '--discover'), 'Usage: node scripts/check-cross-posts.mjs [--discover]');

function publishedDate(value) {
  return typeof value === 'string'
    && /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/.test(value)
    && Number.isFinite(Date.parse(value)) && Date.parse(value) <= Date.now();
}
function cleanText(text) {
  return typeof text === 'string' && text === text.trim() && text.length > 0 && !/[<>]/.test(text);
}
function checkedPath(input, host, permitAlias=false) {
  const url = new URL(input);
  assert.equal(url.origin, 'https://' + host);
  assert(!url.username && !url.password && !url.search && !url.hash);
  const segment = host.startsWith('aiin') ? (permitAlias?'(?:opinion|essays)':'opinion') : ['hdbhood.sg','duedate.sg','tradechecked.sg'].includes(host) ? 'guides' : 'analysis';
  assert.match(url.pathname, new RegExp('^/'+segment+'/[a-z0-9]+(?:-[a-z0-9]+)*$'));
  return url;
}
function inspectRegistry(snapshot) {
  assert(publishedDate(snapshot.updated_at));
  assert(cleanText(snapshot.selection));
  assert(snapshot.entries.length >= 5 && snapshot.entries.length <= 12);
  const seen = new Set();
  for (const item of snapshot.entries) {
    assert(Object.hasOwn(publishers,item.source), 'Unknown publication');
    const [host,name] = publishers[item.source];
    assert.equal(item.site_name,name);
    assert.equal(item.author,personal);
    const url = checkedPath(item.canonical_url,host);
    assert.equal(url.pathname.split('/').at(-1),item.slug);
    assert(!seen.has(url.href),'Duplicate canonical');
    seen.add(url.href);
    assert(publishedDate(item.published_at) || (item.source === 'hdbhood' && item.published_at === null && !item.updated_at),'Invalid or future publication date');
    if (item.updated_at) assert(publishedDate(item.updated_at) && Date.parse(item.updated_at) >= Date.parse(item.published_at), 'Invalid revision date');
    if (Object.hasOwn(item, 'featured')) assert.equal(typeof item.featured, 'boolean');
    for (const key of ['title','excerpt','topic']) assert(cleanText(item[key]), 'Invalid card '+key);
  }
}

// Only an opt-in, bounded discovery report. No build/runtime callers, writes,
// authenticated requests, full-body exports or auto-enrolment.
const identity = '/author/adrian-watkins';
async function htmlAt(url, host, redirects=0) {
  const response = await fetch(url, { redirect:'manual',signal:AbortSignal.timeout(8000) });
  if ([301,302,307,308].includes(response.status) && redirects<1) {
    const next=checkedPath(new URL(response.headers.get('Location') || '',url).href,host,true);
    return htmlAt(next,host,redirects+1);
  }
  assert.equal(response.status,200,'Source returned HTTP '+response.status);
  assert.match(response.headers.get('Content-Type') || '',/^text\/html\b/i);
  assert(response.body,'Missing source response body');
  const reader=response.body.getReader();
  let bytes=0;
  const decoder=new TextDecoder();
  let html='';
  try {
    for(;;) {
      const {value,done}=await reader.read();
      if (done) break;
      bytes+=value.byteLength;
      assert(bytes<=2_000_000,'Source body too large');
      html+=decoder.decode(value,{stream:true});
    }
    return {html:html+decoder.decode(),url:new URL(url).href};
  } finally { await reader.cancel().catch(()=>{}); }
}
function graph(obj) {
  return Array.isArray(obj) ? obj.flatMap(graph) : obj && typeof obj === 'object'
    ? [obj,...graph(obj['@graph'])] : [];
}
function attr(fragment,name) {
  return fragment.match(new RegExp('\\b'+name+'\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27)','i'))?.slice(1).find(x=>x!==undefined);
}
function inspectArticle(html,url,host) {
  const canonical=[...html.matchAll(/<link\b[^>]*>/gi)].map(x=>x[0]).filter(x=>attr(x,'rel')==='canonical');
  assert.equal(canonical.length,1,'Canonical is ambiguous');
  assert.equal(checkedPath(attr(canonical[0],'href'),host).href, url,'Canonical does not agree with fetched URL');
  const nodes=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter(m=>attr(m[1],'type')==='application/ld+json').flatMap(m=>graph(JSON.parse(m[2])));
  const article=nodes.filter(x=>[].concat(x['@type']).some(t=>['NewsArticle','Article','BlogPosting'].includes(t)));
  assert.equal(article.length,1,'Article schema is ambiguous');
  const node=article[0];
  const authors=[].concat(node.author || []);
  assert.equal(authors.length,1,'Require exactly one explicit author');
  assert.equal(authors[0]['@type'],'Person','Require person byline');
  assert.equal(authors[0].name,personal);
  assert.equal(new URL(authors[0].url, url).href, 'https://'+host+identity);
  assert(publishedDate(node.datePublished),'Invalid or future original publication date');
  assert(cleanText(node.headline),'Missing clean original headline');
  const articleHtml=html.match(/<(?:main|article)\b[\s\S]*?<\/(?:main|article)>/i)?.[0] || '';
  const visible=[...articleHtml.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)]
    .some(m=>[identity,'https://'+host+identity].includes(attr(m[1],'href'))
      && m[2].replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').includes(personal));
  assert(visible,'Could not verify a visible link to the personal byline');
  return { title:node.headline,published_at:node.datePublished,canonical_url:url,author:personal };
}

const snapshot=JSON.parse(await readFile(index,'utf8'));
inspectRegistry(snapshot);
if (!args.length) {
  console.log('Selected Writing registry passed: '+snapshot.entries.length+' unique canonical entries.');
} else {
  for (const [source,[host]] of Object.entries(publishers).filter(([key])=>key.startsWith('ai-in-'))) {
    const verified=[]; const held=[];
    try {
      const page = await htmlAt('https://'+host+identity, host);
      const candidates = new Set();
      for (const tag of page.html.matchAll(/<a\b[^>]*>/gi)) {
        const href=attr(tag[0],'href');
        if(!href) continue;
        try { candidates.add(checkedPath(new URL(href,page.url).href,host,true).href); } catch { /* not an eligible link */ }
      }
      for (const target of [...candidates].slice(0,4)) {
        try {
          const article=await htmlAt(target,host);
          const result=inspectArticle(article.html,article.url,host);
          if (!verified.some(x=>x.canonical_url===result.canonical_url)) verified.push(result);
        } catch (error) { held.push({target,reason:error.message}); }
      }
    } catch (error) { held.push({reason:error.message}); }
    console.log(JSON.stringify({source,verified,held,note:'Review candidates and author archive freshness; checked-in cards were not changed.'}));
  }
}
