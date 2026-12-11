export const command = "/bin/date '+%H:%M:%S|%A, %d %B %Y'; /bin/date -u '+%H:%M UTC'";
export const refreshFrequency = 1000;
export const className = `
 top: 36px; left: 36px; width: 220px; color: #f0dfb5;
 font-family: Georgia, serif; text-align: center;
 filter: drop-shadow(4px 8px 6px rgba(0,0,0,.65));
 .plate { background: repeating-linear-gradient(103deg,rgba(55,36,15,.13) 0px,transparent 1px,transparent 5px),linear-gradient(110deg,#69451e,#ac8c50 35%,#9c7135 70%,#b19259); border: 2px solid #513719; border-radius: 6px; padding: 8px; color:#281b10; box-shadow: inset 0 0 0 2px #a88b51, inset 0 0 0 4px #69451e; text-shadow: 0 1px #e7ca8a; }
 small { font-size: 12px; }
`;
export const render = ({output, error}) => {
  const [local = "", utc = ""] = (output || "").trim().split("\n");
  const [time = "", day = ""] = local.split("|");
  const parts = time.split(":").map(Number);
  const valid = !error && parts.length === 3 && parts.every(Number.isFinite);
  return <div>
    
    <svg viewBox="0 0 200 200" width="210" aria-label="Analog local time">
      <defs><linearGradient id="clock-brass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#513415"/><stop offset=".19" stopColor="#b99a58"/><stop offset=".43" stopColor="#9d702e"/><stop offset=".65" stopColor="#c3a363"/><stop offset="1" stopColor="#624019"/></linearGradient><radialGradient id="clock-face"><stop stopColor="#e6d7af"/><stop offset="1" stopColor="#c9b888"/></radialGradient></defs>
      <circle cx="100" cy="100" r="98" fill="url(#clock-brass)" stroke="#49331c" strokeWidth="2"/>
      <circle cx="100" cy="100" r="91" fill="none" stroke="#a88b51" strokeWidth="2"/>
      <circle cx="100" cy="100" r="87" fill="url(#clock-face)" stroke="#573c1b" strokeWidth="2"/>
      {[45,135,225,315].map(a=><g key={a} transform={'rotate('+a+' 100 100)'}><circle cx="100" cy="7" r="3" fill="#9b702f" stroke="#4e361b"/><path d="M98 7h4" stroke="#4e361b"/></g>)}
      {Array.from({length:60}, (_,i) => <line key={i} x1="100" y1="15" x2="100" y2={i%5===0?26:19} transform={'rotate('+i*6+' 100 100)'} stroke="#5b4529" strokeWidth={i%5===0?2:0.7}/>)}
      {["XII","III","VI","IX"].map((n,i)=><text key={n} x={100+64*Math.sin(i*Math.PI/2)} y={104-64*Math.cos(i*Math.PI/2)} fill="#362a1b" textAnchor="middle" fontSize="13">{n}</text>)}
      <text x="100" y="77" textAnchor="middle" fill="#604822" fontSize="8" letterSpacing="2">BLACK FLAG</text>
      {valid && <g strokeLinecap="round">
        <line x1="100" y1="100" x2="100" y2="57" stroke="#33291e" strokeWidth="4" transform={'rotate('+(parts[0]*30+parts[1]/2)+' 100 100)'}/>
        <line x1="100" y1="100" x2="100" y2="37" stroke="#33291e" strokeWidth="2" transform={'rotate('+(parts[1]*6+parts[2]/10)+' 100 100)'}/>
        <line x1="100" y1="110" x2="100" y2="30" stroke="#a74d56" transform={'rotate('+parts[2]*6+' 100 100)'}/>
      </g>}
      <circle cx="100" cy="100" r="4" fill="#b59a60"/>
    </svg>
    <div className="plate"><small>CAPTAIN’S CHRONOMETER</small><div style={{fontSize:24, fontVariantNumeric:"tabular-nums"}}>{valid ? time : "—"}</div>
    <div>{valid ? day : "Clock unavailable"}</div>
    <small>{valid ? utc : "Awaiting local reading"}</small></div>
  </div>;
};
