import {useState,useEffect} from "react";
import {SNAP} from "../data/snapshot";
// CISA KEV catalog, CC0 / public domain. GitHub raw serves CORS headers, so the browser can load it directly.
const URLS=["https://raw.githubusercontent.com/cisagov/kev-data/refs/heads/develop/known_exploited_vulnerabilities.json","https://raw.githubusercontent.com/cisagov/kev-data/main/known_exploited_vulnerabilities.json"];
let cache;
const load=()=>cache||(cache=(async()=>{
  for(const u of URLS){try{const r=await fetch(u);if(!r.ok)continue;const j=await r.json();if(j.vulnerabilities&&j.vulnerabilities.length)return{k:j.vulnerabilities,live:true}}catch(err){}}
  return{k:SNAP,live:false};
})());
export const useKev=()=>{const[d,s]=useState({k:SNAP,live:false});useEffect(()=>{load().then(s)},[]);return d};
export const kevStats=k=>{
  const now=Date.now(),within=n=>k.filter(v=>now-Date.parse(v.dateAdded)<n*864e5);
  return{total:k.length,m30:within(30).length,r:k.filter(v=>v.knownRansomwareCampaignUse==="Known").length,recent:within(90),
    latest:[...k].sort((a,b)=>b.dateAdded.localeCompare(a.dateAdded)).slice(0,6)};
};
