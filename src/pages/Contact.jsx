import {useState} from "react";
import {useLang} from "../context/LangContext";
export default function Contact(){
  const {u}=useLang(),[f,setF]=useState({n:"",m:"",t:""}),[st,setSt]=useState("");
  const go=()=>{if(!f.n||!f.m||!f.t)setSt(u.fill);else{setSt(u.ok);setF({n:"",m:"",t:""})}};
  const on=k=>x=>setF({...f,[k]:x.target.value});
  return <div className="sec" style={{maxWidth:560}}><h2>{u.conT}</h2><p className="l">{u.conP}</p>
    <label>{u.name}</label><input value={f.n} onChange={on("n")}/>
    <label>{u.email}</label><input type="email" value={f.m} onChange={on("m")}/>
    <label>{u.msg}</label><textarea rows={5} value={f.t} onChange={on("t")}/>
    <button className="btn" onClick={go}>{u.send}</button><p style={{color:"var(--pr)"}}>{st}</p></div>;
}
