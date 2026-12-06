import {RS} from "../data/content";
import {useLang} from "../context/LangContext";
import PageHead from "../components/ui/PageHead";
export default function Research(){
  const {u,i}=useLang();
  return <><PageHead t={u.resT} p={u.resP}/><div className="g">{RS.map((s,k)=><div className="c" key={k}><span className="bd">{s[[1,3,5][i]]}</span><h3>{s[[0,2,4][i]]}</h3></div>)}</div></>;
}
