#!/usr/bin/env node
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {resolve,relative} from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseDocument} from 'yaml';
import {verifyStaticProof,staticDocument} from './lib/static-editorial-proof.mjs';
const repository='acwokas/adrian-2026';
export const sha256=value=>createHash('sha256').update(value).digest('hex');
export function frontmatter(raw) {
 const m=raw.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);if(!m)throw Error('Missing frontmatter');
 const doc=parseDocument(m[1],{uniqueKeys:true});if(doc.errors.length)throw Error('Ambiguous frontmatter');
 const data=doc.toJS({maxAliasCount:0});if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Invalid frontmatter');
 if(Object.hasOwn(data,'draft')&&typeof data.draft!=='boolean')throw Error('Draft must be boolean');
 return data;
}
export function assessFile({raw,path,baseline,receipt,publicKey,requireReview=false,publishedRaw=null,now=new Date()}) {
 if(!/^src\/content\/(writing|friday-frame)\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.mdx?$/.test(path))throw Error('Unexpected editorial path');
 const data=frontmatter(raw);
 if(data.draft===true&&!requireReview)return {disposition:'private_draft',path};
 // A receipt takes precedence over legacy status. Deleting a required receipt
 // cannot make an edited document match its frozen original hash.
 if(receipt){
  const retained=!requireReview&&publishedRaw===raw&&frontmatter(publishedRaw).draft!==true;
  const verified=verifyStaticProof({raw,repository,path,receipt,publicKey,now,retainPublished:retained});
  return {disposition:verified.expired?'published_review_retained':'independently_verified',path,...verified};
 }
 // Adrian authorised this one published version on 6 November 2026.
 if(path==='src/content/friday-frame/2026-11-06-should-you-pay-for-how-long-it-used-to-take.md' &&
    sha256(raw)==='e3e135287cc7c617e542fc92b41accc391fa49755996a0811dc6e8c6adf059b7'){
  return {disposition:'owner_authorised_exception',path};
 }
 // Adrian confirmed his own NUS workshop and approved this exact version on
 // 19 November 2026 after review 44524187967 verified the external SBF claim.
 // This is owner testimony, not a forged independent signature or a general
 // exemption. Only the operational draft boolean may change.
 if(path==='src/content/friday-frame/2026-11-20-your-regional-strategy-needs-a-local-version.md' &&
    staticDocument(raw).sha256==='a73380bca3eccdcceceecdeeb5d530fd33c2def5be1794e8ce957c6b3ddffda0'){
  return {disposition:'owner_authorised_exception',path};
 }
 // Adrian Watkins approved this exact fictional Christmas special on 18 December 2026.
 // Record this as owner approval of satire, not an independent factual receipt.
 // The path and whole-document digest prohibit reuse for any other edition or edit.
 if(path==='src/content/friday-frame/2026-12-18-santa-installed-ai.md' &&
    staticDocument(raw).sha256==='d4cd98455f69ebc2999bce3e82c5ee4b48f0d9d30c2368293eaf749fbeae1af3'){
  return {disposition:'owner_authorised_exception',path};
 }
 if(!requireReview&&baseline[path]===sha256(raw))return {disposition:'legacy_unreviewed',path};
 throw Error('Current independent whole-file approval required: '+path);
}
function walk(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(dir+'/'+e.name):/\.mdx?$/.test(e.name)?[dir+'/'+e.name]:[]);}
export function runGate({root=process.cwd(),file=null}={}) {
 const baseline=JSON.parse(readFileSync(resolve(root,'ops/editorial/legacy-unreviewed.json'),'utf8')).files;
 const publicKey=readFileSync(resolve(root,'ops/editorial/static-editorial-public-key.pem'),'utf8');
 const files=file?[file]:['src/content/writing','src/content/friday-frame'].flatMap(dir=>walk(resolve(root,dir)).map(f=>relative(root,f)));
 const results=[],failures=[];
 // CI supplies the exact last successful deployment. Local builds use the
 // fetched publishing branch; missing history never grants an exception.
 const publishedRef=process.env.EDITORIAL_PUBLISHED_REF||(process.env.CI?'':'refs/remotes/origin/astro-rebuild');
 if(publishedRef&&!/^(?:[a-f0-9]{40}|refs\/remotes\/origin\/astro-rebuild)$/.test(publishedRef))throw Error('Invalid publication baseline');
 const publishedText=path=>{if(!publishedRef)return null;try{return execFileSync('git',['show',publishedRef+':'+path],{cwd:root,encoding:'utf8',stdio:['ignore','pipe','ignore']});}catch{return null;}};

 for(const path of files){try{
  const receiptPath=resolve(root,'ops/editorial/approvals',sha256(path)+'.json');
  const receipt=existsSync(receiptPath)?JSON.parse(readFileSync(receiptPath,'utf8')):null;
  results.push(assessFile({raw:readFileSync(resolve(root,path),'utf8'),path,baseline,receipt,publicKey,requireReview:!!file,publishedRaw:publishedText(path)}));
 }catch(e){failures.push({path,error:e.message});}}
 const counts=results.reduce((a,r)=>(a[r.disposition]=(a[r.disposition]||0)+1,a),{});
 console.log(JSON.stringify({counts,failures,note:'Legacy allowance is frozen unreviewed archive debt, never factual approval.'},null,2));
 if(failures.length)throw Error('Editorial publication held');return results;
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){try{
 const args=process.argv.slice(2);if(args.some(a=>!a.startsWith('--file='))||args.length>1)throw Error('Unknown gate option');
 runGate({file:args[0]?.slice(7)||null});
}catch(e){console.error(e.message);process.exitCode=1;}}
