export const command = `LC_ALL=C /usr/bin/top -l 1 -n 0 | /usr/bin/awk '/CPU usage:/ {print "CPU|" 100-$7}'; /usr/bin/pmset -g batt | /usr/bin/awk -F';' '/%/ {if(match($1,/[0-9]+%/)) print "BAT|" substr($1,RSTART,RLENGTH-1)}'; /bin/df -k /System/Volumes/Data | /usr/bin/awk 'NR==2 {gsub(/%/,"",$5); print "DISK|" $5}'; /usr/bin/memory_pressure | /usr/bin/awk '/System-wide memory free percentage:/ {gsub(/%/,"",$NF); print "MEM|" $NF}'`;
export const refreshFrequency = 30000;
export const className = `
 top: 36px; right: 36px; width: 270px; font-family: Georgia, serif;
 color: #eddbad; text-align: center;
 filter: drop-shadow(4px 8px 6px rgba(0,0,0,.65));
 .gauges {display:grid; grid-template-columns:repeat(2,1fr); gap:5px;}
 .plate {background:repeating-linear-gradient(103deg,rgba(55,36,15,.13) 0px,transparent 1px,transparent 5px),linear-gradient(110deg,#795024,#ac8c50 35%,#9b7035 70%,#b19259);border:2px solid #553718;border-radius:5px;color:#2b1c10;padding:7px;box-shadow:inset 0 0 0 2px #a88b51;letter-spacing:2px;font-size:13px;}
`;
const Gauge = ({label,value,id}) => {
 const valid=Number.isFinite(value)&&value>=0&&value<=100;
 const point=(a,r)=>[64+r*Math.sin(a*Math.PI/180),64-r*Math.cos(a*Math.PI/180)];
 return <svg viewBox="0 0 128 128" width="130" aria-label={label+" "+(valid?Math.round(value)+"%":"unavailable")}>
 <defs><linearGradient id={'brass-'+id} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#563819"/><stop offset=".2" stopColor="#b99a58"/><stop offset=".45" stopColor="#90632b"/><stop offset=".7" stopColor="#c3a363"/><stop offset="1" stopColor="#65421f"/></linearGradient><radialGradient id={'face-'+id}><stop stopColor="#e6d7af"/><stop offset="1" stopColor="#c9b686"/></radialGradient></defs>
 <circle cx="64" cy="64" r="62" fill={'url(#brass-'+id+')'} stroke="#442d15" strokeWidth="2"/>
 <circle cx="64" cy="64" r="57" fill="none" stroke="#a88b51"/>
 <circle cx="64" cy="64" r="52" fill={'url(#face-'+id+')'} stroke="#573a1b" strokeWidth="2"/>
 {Array.from({length:21},(_,i)=>{const a=-135+i*13.5;const [x1,y1]=point(a,45),[x2,y2]=point(a,i%5===0?38:42);return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#42301c" strokeWidth={i%5===0?1.6:.7}/>;})}
 {[0,25,50,75,100].map((n,i)=>{const [x,y]=point(-135+i*67.5,31);return <text key={n} x={x} y={y+3} textAnchor="middle" fill="#38291a" fontSize="8">{n}</text>;})}
 <text x="64" y="49" fontSize="9" textAnchor="middle" fill="#50361c">{label}</text>
 {valid && <path d="M61 69 L64 21 L67 69 Z" fill="#702c36" stroke="#452518" strokeWidth=".5" transform={'rotate('+(-135+value*2.7)+' 64 64)'}/>}
 <circle cx="64" cy="64" r="4" fill="#a57c36" stroke="#50371d"/>
 <text x="64" y="91" fontSize="13" fontWeight="bold" textAnchor="middle" fill="#38291a">{valid?Math.round(value)+"%":"—"}</text>
 <text x="64" y="102" fontSize="6" textAnchor="middle" fill="#50361c">BLACK FLAG</text>
 </svg>;
};
export const render = ({output,error}) => {
 const values={}; if(!error)(output||"").split("\n").forEach(line=>{const [key,value]=line.split("|");if(value&&/^\d+(\.\d+)?$/.test(value.trim()))values[key]=Number(value);});
 return <div><div className="plate">THE ENGINE ROOM</div><div className="gauges"><Gauge id="cpu" label="CPU" value={values.CPU}/><Gauge id="bat" label="BATTERY" value={values.BAT}/><Gauge id="disk" label="DISK USED" value={values.DISK}/><Gauge id="mem" label="MEM FREE" value={values.MEM}/></div><div className="plate" style={{fontSize:9,letterSpacing:0}}>{error?"READING UNAVAILABLE":"LOCAL INSTRUMENTS · 30s · MEMORY PRESSURE FREE %"}</div></div>;
};
