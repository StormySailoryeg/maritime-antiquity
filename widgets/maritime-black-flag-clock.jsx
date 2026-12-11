export const command = "/bin/date '+%H:%M:%S|%A, %d %B %Y'; /bin/date -u '+%H:%M UTC'";
export const refreshFrequency = 1000;
export const className = `
  top: 36px; left: 36px; width: 230px; color: #dfd0ae;
  background: #191b1bf2; border: 1px solid #b59a60; padding: 18px;
  font-family: Georgia, serif; text-align: center;
  box-shadow: inset 0 0 0 5px #191b1b, inset 0 0 0 6px #655638;
  h2 { margin: 8px 0; font-size: 15px; letter-spacing: 2px; font-weight: normal; }
  small { color: #b59a60; letter-spacing: 1px; }
`;
export const render = ({output, error}) => {
  const [local = "", utc = ""] = (output || "").trim().split("\n");
  const [time = "", day = ""] = local.split("|");
  const parts = time.split(":").map(Number);
  const valid = !error && parts.length === 3 && parts.every(Number.isFinite);
  return <div>
    <small>MARITIME ANTIQUITY • I</small>
    <h2>CAPTAIN'S CHRONOMETER</h2>
    <svg viewBox="0 0 200 200" width="190" aria-label="Analog local time">
      <circle cx="100" cy="100" r="95" fill="#202526" stroke="#b59a60" strokeWidth="2"/>
      <circle cx="100" cy="100" r="88" fill="none" stroke="#655638"/>
      {Array.from({length:60}, (_,i) => <line key={i} x1="100" y1="15" x2="100" y2={i%5===0?26:19} transform={'rotate('+i*6+' 100 100)'} stroke="#b59a60" strokeWidth={i%5===0?2:0.7}/>)}
      {["XII","III","VI","IX"].map((n,i)=><text key={n} x={100+64*Math.sin(i*Math.PI/2)} y={104-64*Math.cos(i*Math.PI/2)} fill="#dfd0ae" textAnchor="middle" fontSize="13">{n}</text>)}
      <text x="100" y="77" textAnchor="middle" fill="#b59a60" fontSize="8" letterSpacing="2">BLACK FLAG</text>
      {valid && <g strokeLinecap="round">
        <line x1="100" y1="100" x2="100" y2="57" stroke="#dfd0ae" strokeWidth="4" transform={'rotate('+(parts[0]*30+parts[1]/2)+' 100 100)'}/>
        <line x1="100" y1="100" x2="100" y2="37" stroke="#dfd0ae" strokeWidth="2" transform={'rotate('+(parts[1]*6+parts[2]/10)+' 100 100)'}/>
        <line x1="100" y1="110" x2="100" y2="30" stroke="#a74d56" transform={'rotate('+parts[2]*6+' 100 100)'}/>
      </g>}
      <circle cx="100" cy="100" r="4" fill="#b59a60"/>
    </svg>
    <div style={{fontSize:24, fontVariantNumeric:"tabular-nums"}}>{valid ? time : "—"}</div>
    <div>{valid ? day : "Clock unavailable"}</div>
    <small>{valid ? utc : "Awaiting local reading"}</small>
  </div>;
};
