import {Link} from "react-router-dom";
import {SV,PR,AR} from "../data/content";
import {useLang} from "../context/LangContext";
import Icon from "../components/ui/Icon";
import LogoHero from "../components/ui/LogoHero";
import Counter from "../components/ui/Counter";
import ArticleCard from "../components/ui/ArticleCard";
import ThreatMap from "../components/sections/ThreatMap";
export default function Home(){
  const {u,pick}=useLang();
  return <>
    <div className="hero hh"><div>
      <div className="eye">{u.eye}</div><h1>{u.tag}</h1><p className="l">{u.sub}</p>
      <Link to="/services" className="btn">{u.c1}</Link><Link to="/intelligence" className="btn o">{u.c2}</Link>
      <div className="st">{[[3,"",u.s1],[3,"",u.s2],[3,"",u.s3]].map((x,k)=><div key={k}><b><Counter v={x[0]}/>{x[1]}</b><span>{x[2]}</span></div>)}</div>
    </div><LogoHero/></div>
    <ThreatMap u={u}/>
    <div className="g">{SV.map((s,k)=><div className="c" key={k}><Icon k={k}/><h3>{pick(s)[0]}</h3><p>{pick(s)[1]}</p></div>)}</div>
    <div className="g">{PR.map((s,k)=><Link to="/products" className="c" key={k}><Icon k={k+1}/><span className="bd">{u[s.s]}</span><h3>{pick(s)[0]}</h3></Link>)}</div>
    <div className="sec"><h2>{u.latest}</h2><div className="g">{AR.slice(0,3).map(a=><ArticleCard key={a.s} a={a}/>)}</div></div>
  </>;
}
