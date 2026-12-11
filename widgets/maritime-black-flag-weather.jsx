// Fixed, public city coordinates; no GPS or API key.
export const command = "/usr/bin/curl -fsS --max-time 12 'https://api.open-meteo.com/v1/forecast?latitude=48.43&longitude=-123.37&current=temperature_2m,pressure_msl,wind_speed_10m,wind_direction_10m&wind_speed_unit=kn&timezone=UTC&timeformat=unixtime'";
export const refreshFrequency=900000;
export const className=`right:36px;top:355px;width:270px;text-align:center;font-family:Georgia,serif;color:#e6d7af;filter:drop-shadow(4px 8px 6px rgba(0,0,0,.65));`;
export const render=({output,error})=>{
 let d={};try{if(!error)d=JSON.parse(output).current||{};}catch(e){}
 const ok=Number.isFinite(d.time)&&Math.abs(Date.now()/1000-d.time)<3600&&["temperature_2m","pressure_msl","wind_speed_10m","wind_direction_10m"].every(k=>Number.isFinite(d[k]));
 const pressure=d.pressure_msl, dir=d.wind_direction_10m;
 const point=(a,r)=>[70+r*Math.sin(a*Math.PI/180),80-r*Math.cos(a*Math.PI/180)];
 const bearing=ok?["N","NE","E","SE","S","SW","W","NW"][Math.round(dir/45)%8]:"—";
 return <svg viewBox="0 0 270 210" width="270" aria-label="Victoria weather">
 <defs><linearGradient id="weather-brass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#513415"/><stop offset=".25" stopColor="#b99a58"/><stop offset=".5" stopColor="#735026"/><stop offset=".75" stopColor="#c3a363"/><stop offset="1" stopColor="#624019"/></linearGradient><radialGradient id="weather-face"><stop stopColor="#e6d7af"/><stop offset="1" stopColor="#b9a477"/></radialGradient></defs>
 <rect x="2" y="2" width="266" height="206" rx="10" fill="url(#weather-brass)" stroke="#49331c" strokeWidth="2"/>
 <rect x="8" y="8" width="254" height="194" rx="6" fill="#251d15" stroke="#ad8e50"/>
 <text x="135" y="25" textAnchor="middle" fill="#dec99b" fontSize="12" letterSpacing="2">VICTORIA • WEATHER</text>
 <circle cx="70" cy="80" r="49" fill="url(#weather-brass)" stroke="#49331c" strokeWidth="2"/>
 <circle cx="70" cy="80" r="43" fill="url(#weather-face)" stroke="#513415"/>
 {Array.from({length:13},(_,i)=>{const [x1,y1]=point(-130+i*260/12,39),[x2,y2]=point(-130+i*260/12,34);return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#513415"/>;})}
 <text x="43" y="72" fontSize="7" fill="#513415">960</text><text x="70" y="48" fontSize="7" textAnchor="middle" fill="#513415">1010</text><text x="91" y="72" fontSize="7" fill="#513415">1060</text>
 {ok&&pressure>=960&&pressure<=1060&&<path d="M68 85L70 47L72 85Z" fill="#702c36" transform={'rotate('+(-130+(pressure-960)*2.6)+' 70 80)'}/>}
 <circle cx="70" cy="80" r="3" fill="#795024"/>
 <text x="70" y="104" textAnchor="middle" fontSize="11" fill="#38291a">{ok?Math.round(pressure):"—"} hPa</text>
 <text x="190" y="65" textAnchor="middle" fill="#dec99b" fontSize="24">{ok?Math.round(d.temperature_2m)+"°C":"—"}</text>
 <text x="190" y="89" textAnchor="middle" fill="#dec99b" fontSize="15">{ok?bearing+" "+Math.round(d.wind_speed_10m)+" kt":"Wind —"}</text>
 <text x="190" y="108" textAnchor="middle" fill="#b99a58" fontSize="9">WIND FROM</text>
 <text x="135" y="147" textAnchor="middle" fill="#dec99b" fontSize="11">{ok?"Model time "+new Date(d.time*1000).toISOString().slice(11,16)+" UTC":"Weather unavailable / stale"}</text>
 <text x="135" y="165" textAnchor="middle" fill="#b99a58" fontSize="10">Open-Meteo · city forecast model</text>
 <text x="135" y="183" textAnchor="middle" fill="#dec99b" fontSize="10">NOT FOR NAVIGATION</text>
 </svg>;
};
