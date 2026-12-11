export const command = "/bin/date +%s";
export const refreshFrequency = 60000;
export const className = `left:36px;top:350px;width:220px;text-align:center;font-family:Georgia,serif;color:#e6d7af;filter:drop-shadow(4px 8px 6px rgba(0,0,0,.65));`;
export const render=({output,error})=>{
 const t=Number((output||"").trim()),valid=!error&&!!output&&Number.isFinite(t);
 const cycle=29.530588853, epoch=947182440;
 const phase=valid?(((t-epoch)/86400%cycle+cycle)%cycle)/cycle:0;
 const lit=(1-Math.cos(phase*2*Math.PI))/2;
 const names=["New Moon","Waxing Crescent","First Quarter","Waxing Gibbous","Full Moon","Waning Gibbous","Last Quarter","Waning Crescent"];
 const name=names[Math.round(phase*8)%8];
 const x=44*Math.cos(phase*2*Math.PI);
 const waxing=phase<.5;
 return <svg viewBox="0 0 246 246" width="180" aria-label={valid?name:"Lunar reading unavailable"}>
 <defs><linearGradient id="lunar-brass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#513415"/><stop offset=".25" stopColor="#b99a58"/><stop offset=".5" stopColor="#735026"/><stop offset=".75" stopColor="#c3a363"/><stop offset="1" stopColor="#624019"/></linearGradient><radialGradient id="lunar-sky"><stop stopColor="#23404b"/><stop offset="1" stopColor="#131b20"/></radialGradient></defs>
 <circle cx="123" cy="123" r="120" fill="url(#lunar-brass)" stroke="#49331c" strokeWidth="2"/><circle cx="123" cy="123" r="115" fill="none" stroke="#a88b51" strokeWidth="2"/>
 <circle cx="123" cy="123" r="108" fill="#211b15" stroke="#a88b51"/>{[45,135,225,315].map(a=><g key={a} transform={'rotate('+a+' 123 123)'}><circle cx="123" cy="10" r="3" fill="#9b702f" stroke="#4e361b"/><path d="M121 10h4" stroke="#4e361b"/></g>)}
 <text x="123" y="52" fill="#dec99b" textAnchor="middle" fontSize="12" letterSpacing="2">LUNAR ALMANAC</text>
 <circle cx="123" cy="115" r="52" fill="url(#lunar-sky)" stroke="#ad8e50" strokeWidth="4"/>
 {valid&&<g><circle cx="123" cy="115" r="44" fill="#374149"/><path d={'M123 71 A44 44 0 0 '+(waxing?1:0)+' 123 159 A'+Math.max(.01,Math.abs(x))+' 44 0 0 '+((waxing?x<0:x>=0)?1:0)+' 123 71 Z'} fill="#e6d7af"/></g>}
 <text x="123" y="188" textAnchor="middle" fill="#dec99b" fontSize="13">{valid?name:"Unavailable"}</text>
 <text x="123" y="205" textAnchor="middle" fill="#b99a58" fontSize="10">{valid?Math.round(lit*100)+"% illuminated · approximate":"Local clock unavailable"}</text>
 </svg>;
};
