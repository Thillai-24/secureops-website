import {useEffect,useRef} from "react";
import {useKev,kevStats} from "../../utils/feeds";
const LM=[["New York",-74,41,"🗽"],["San Francisco",-122,38,"🌉"],["Rio",-43,-23,"🏖️"],["London",0,51.5,"🎡"],["Paris",2.3,48.9,"🗼"],["Moscow",37.6,55.8,"🏰"],["Cairo",31.2,30,"🔺"],["Dubai",55.3,25.2,"🏙️"],["Agra",78,27.2,"🕌"],["Chennai",80.3,13.1,"🛕"],["Singapore",103.8,1.3,"🦁"],["Beijing",116.4,39.9,"🏯"],["Tokyo",139.7,35.7,"⛩️"],["Sydney",151.2,-33.9,"🎭"]];
const LP=[[[-168,66],[-140,70],[-95,72],[-80,63],[-62,58],[-55,48],[-67,44],[-76,35],[-81,25],[-97,26],[-97,20],[-88,16],[-83,10],[-78,8],[-86,12],[-92,15],[-105,20],[-117,32],[-125,42],[-125,50],[-140,59],[-155,58]],[[-55,60],[-45,60],[-20,70],[-20,82],[-60,82],[-70,76]],[[-80,9],[-72,12],[-62,10],[-50,0],[-35,-6],[-40,-22],[-48,-28],[-58,-38],[-65,-42],[-68,-54],[-74,-50],[-72,-35],[-71,-20],[-81,-5],[-80,0]],[[-10,36],[-9,43],[-2,48],[5,52],[10,57],[5,62],[15,70],[30,71],[60,70],[80,73],[110,77],[140,72],[170,70],[180,66],[160,60],[155,50],[142,46],[135,35],[128,34],[122,40],[121,30],[110,20],[106,10],[100,2],[98,10],[92,20],[88,22],[80,12],[77,8],[73,18],[67,25],[57,25],[59,22],[52,16],[43,13],[35,28],[34,31],[36,36],[27,37],[26,40],[23,37],[20,40],[13,45],[17,40],[8,44],[0,38],[-6,36]],[[-17,21],[-10,30],[-6,36],[10,37],[22,33],[32,31],[35,28],[43,12],[51,12],[40,-2],[40,-15],[35,-25],[27,-34],[18,-34],[12,-18],[9,-1],[9,4],[-8,4],[-17,14]],[[114,-22],[122,-18],[130,-12],[137,-12],[142,-11],[146,-19],[153,-26],[150,-37],[141,-38],[130,-32],[115,-34]],[[-5,50],[1,51],[-2,58],[-6,56]],[[130,31],[135,34],[141,38],[142,44],[140,41],[132,35]],[[95,5],[106,-6],[101,-3]]];
const inP=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c};
const VM={microsoft:[-122.1,47.6],apple:[-122,37.3],google:[-122.1,37.4],cisco:[-121.9,37.4],fortinet:[-122,37.4],ivanti:[-111.9,40.6],citrix:[-80.2,26.1],oracle:[-97.7,30.3],adobe:[-121.9,37.3],apache:[-75.5,39.7],vmware:[-122.2,37.4],"palo alto":[-121.9,37.4],sonicwall:[-121.9,37.4],atlassian:[151.2,-33.9],zyxel:[121,24.9],"d-link":[121.5,25],"tp-link":[114.1,22.5],samsung:[127,37.2],qualcomm:[-117.2,32.9],sap:[8.6,49.3],progress:[-71.2,42.4],juniper:[-122,37.4],f5:[-122.3,47.6],zoho:[80.2,12.9],mozilla:[-122.1,37.4],"trend micro":[139.7,35.7],veeam:[8.5,47.4],barracuda:[-121.9,37.3],"check point":[34.8,32.1],qnap:[121.5,25],synology:[121.5,25],netgear:[-121.9,37.4],sophos:[-1.3,51.7],gitlab:[-122.4,37.8],connectwise:[-82.5,27.9]};

export default function ThreatMap({u}){
  const cv=useRef(null),d=useKev(),S=kevStats(d.k),bc=useRef([]);
  const g={};(d.live?S.recent:d.k).forEach(v=>{const n=v.vendorProject.toLowerCase(),k=Object.keys(VM).find(x=>n.includes(x));if(k)g[k]=(g[k]||0)+1});
  bc.current=Object.keys(g).map(k=>({c:g[k],p:VM[k]}));
  useEffect(()=>{
    const c=cv.current,x=c.getContext("2d");let W,H,raf,dots=[];
    const P=(lo,la)=>[(lo+180)/360*W,(75-la)/135*H];
    const rs=()=>{const dp=devicePixelRatio||1;W=c.clientWidth||600;H=W*.5;c.width=W*dp;c.height=H*dp;x.setTransform(dp,0,0,dp,0,0);dots=[];for(let lo=-178;lo<=178;lo+=2.5)for(let la=82;la>=-56;la-=2.5)if(LP.some(p=>inP(p,lo,la)))dots.push(P(lo,la))};
    rs();addEventListener("resize",rs);
    const dr=tm=>{x.clearRect(0,0,W,H);x.fillStyle="#2db7ff40";dots.forEach(p=>x.fillRect(p[0],p[1],1.7,1.7));
      const sx=(tm*.0003%1)*W,gr=x.createLinearGradient(sx-90,0,sx,0);gr.addColorStop(0,"rgba(45,183,255,0)");gr.addColorStop(1,"rgba(45,183,255,.14)");x.fillStyle=gr;x.fillRect(sx-90,0,90,H);
      for(let s=0;s<3;s++){const px=((tm*(.00002+s*.000012)+s*.33)%1)*W,py=H*(.12+.07*Math.sin(tm*.0004+s*2));x.fillStyle="#9fd8ff";x.beginPath();x.arc(px,py,1.8,0,7);x.fill();x.font="13px serif";x.fillText("🛰️",px-7,py-4)}
      LM.forEach(m=>{const p=P(m[1],m[2]);x.fillStyle="#2db7ff";x.beginPath();x.arc(p[0],p[1],2,0,7);x.fill();x.font=(W>600?17:12)+"px serif";x.textAlign="center";x.fillText(m[3],p[0],p[1]-8);if(W>600){x.font="10px sans-serif";x.fillStyle="#cfe3f5";x.fillText(m[0],p[0],p[1]+15)}});
      bc.current.forEach(b=>{const p=P(b.p[0],b.p[1]),k=(Math.sin(tm*.004+b.p[0])+1)/2,r=4+Math.min(b.c,12)*.7;
        x.fillStyle="#ff4d6d";x.beginPath();x.arc(p[0],p[1],3,0,7);x.fill();
        x.strokeStyle="rgba(255,77,109,"+(.65-k*.5)+")";x.lineWidth=1.5;x.beginPath();x.arc(p[0],p[1],r+k*10,0,7);x.stroke();
        if(W>600&&b.c>1){x.font="600 10px sans-serif";x.fillStyle="#ffb3c0";x.textAlign="left";x.fillText("×"+b.c,p[0]+r+8,p[1]+3);x.textAlign="center"}});
      raf=requestAnimationFrame(dr)};
    raf=requestAnimationFrame(dr);
    return()=>{cancelAnimationFrame(raf);removeEventListener("resize",rs)};
  },[]);
  const nf=v=>d.live?v.toLocaleString("en-US"):"–";
  return <div className="sec"><h2>{u.lt}</h2><p style={{color:"var(--mu)",fontSize:14}}>{u.ln}</p>
    <div className="lv"><canvas ref={cv} className="cv"/>
      <div className="fd"><b style={{color:d.live?"#36d27a":"#ffb020"}}>● {d.live?u.live:u.snap}</b>
        <div style={{margin:"6px 0 4px",color:"var(--mu)"}}>{u.kt}</div>
        {S.latest.map(v=><div key={v.cveID} className="fr"><span><a href={"https://nvd.nist.gov/vuln/detail/"+v.cveID} target="_blank" rel="noreferrer">{v.cveID}</a></span>{v.vendorProject} · {v.product}<br/><small>{u.da}: {v.dateAdded}</small></div>)}
      </div></div>
    <div className="g">{[[nf(S.total),u.r1],[nf(S.m30),u.r2],[nf(S.r),u.r3]].map((s,k)=><div className="c" key={k}><b style={{fontSize:32,color:"var(--pr)"}}>{s[0]}</b><p>{s[1]}</p></div>)}</div>
    <p className="src">Source: CISA Known Exploited Vulnerabilities catalog (cisa.gov/kev), CC0.</p></div>;
}
