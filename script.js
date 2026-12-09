'use strict';
(() => {
 const rules = [
  ['Content-Security-Policy',v=>v.length>0&&!/unsafe-inline|unsafe-eval/i.test(v),'Review an enforced, narrow CSP; avoid broad script exceptions.'],
  ['Strict-Transport-Security',v=>/(?:^|;)\s*max-age\s*=\s*[1-9]\d*(?:\s*;|\s*$)/i.test(v),'For an HTTPS production site, review HSTS with nonzero max-age.'],
  ['X-Content-Type-Options',v=>v.trim().toLowerCase()==='nosniff','Review adding the nosniff value.'],
  ['Referrer-Policy',v=>/^(no-referrer|same-origin|strict-origin|strict-origin-when-cross-origin)$/i.test(v.trim()),'Review limiting information in the Referer header.'],
  ['Framing policy',(_,m)=>/^(DENY|SAMEORIGIN)$/i.test(m.get('x-frame-options')||'')||m.get('content-security-policy')?.split(';').some(s=>/^\s*frame-ancestors\s+(?:'none'|'self'|https:\/\/[^\s]+)\s*$/i.test(s)),'Review an explicit framing policy using frame-ancestors or X-Frame-Options.']
 ];
 const e=id=>document.getElementById(id), input=e('header');
 e('sample').addEventListener('click',()=>{input.value='HTTP/1.1 200 OK\nContent-Type: text/html\nX-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin\nContent-Security-Policy: default-src \'self\'; frame-ancestors \'none\'';});
 e('tool').addEventListener('submit',event=>{
  event.preventDefault();e('result').replaceChildren();
  const lines=input.value.split(/\r?\n/), map=new Map();let ignored=0,count=0;
  if(lines.length>200){e('status').textContent='Paste no more than 200 header lines.';return;}
  for(const line of lines){
   const m=/^([A-Za-z0-9!#$%&'*+.\x5e_`|~-]+):\s*(\S.*)$/.exec(line);
   if(!m){if(line.trim()&&!/^HTTP\//i.test(line))ignored++;continue;}
   const k=m[1].toLowerCase();
   if(['set-cookie','cookie','authorization','proxy-authorization'].includes(k))continue;
   if(map.has(k))map.set(k,'');
   else map.set(k,m[2].trim());
   count++;
  }
  if(!count){e('status').textContent='No supported header lines were found.';return;}
  let positive=0;
  for(const [name,pass,tip] of rules){
   const ok=!!pass(map.get(name.toLowerCase())||'',map), li=document.createElement('li');
   if(ok)positive++;
   li.textContent=name+': '+(ok?'protective value found.':'needs review. '+tip);
   e('result').append(li);
  }
  e('status').textContent=positive+' of '+rules.length+' heuristic checks found a protective value.'+(ignored?' '+ignored+' line(s) ignored.':'');
 });
})();
