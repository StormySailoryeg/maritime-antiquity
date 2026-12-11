export const command = `LC_ALL=C /usr/bin/top -l 1 -n 0 | /usr/bin/awk '/CPU usage:/ {print "CPU|" 100-$7}'; /usr/bin/pmset -g batt | /usr/bin/awk -F';' '/%/ {if(match($1,/[0-9]+%/)) print "BAT|" substr($1,RSTART,RLENGTH-1)}'; /bin/df -k /System/Volumes/Data | /usr/bin/awk 'NR==2 {gsub(/%/,"",$5); print "DISK|" $5}'; /usr/bin/memory_pressure | /usr/bin/awk '/System-wide memory free percentage:/ {gsub(/%/,"",$NF); print "MEM|" $NF}'`;
export const refreshFrequency = 30000;
export const className = `
  top: 36px; right: 36px; width: 230px; padding: 18px;
  background: #191b1bf2; color: #dfd0ae; border: 1px solid #b59a60;
  font-family: Georgia, serif; box-shadow: inset 0 0 0 5px #191b1b, inset 0 0 0 6px #655638;
  h2 { margin: 8px 0 16px; font-size: 15px; letter-spacing: 2px; font-weight: normal; }
  small { color: #b59a60; letter-spacing: 1px; }
`;
const Gauge = ({label,value}) => {
  const valid = Number.isFinite(value) && value >= 0 && value <= 100;
  return <div style={{margin:"12px 0"}}>
    <div style={{display:"flex",justifyContent:"space-between"}}><span>{label}</span><span>{valid?Math.round(value)+"%":"—"}</span></div>
    <div style={{height:5,background:"#393a35",marginTop:5}}>
      <div style={{height:"100%",width:(valid?value:0)+"%",background:"#b59a60"}}/>
    </div>
  </div>;
};
export const render = ({output,error}) => {
  const values = {};
  if (!error) (output||"").split("\n").forEach(line=>{
    const [key,value] = line.split("|");
    if (value && /^\d+(\.\d+)?$/.test(value.trim())) values[key]=Number(value);
  });
  return <div>
    <small>MARITIME ANTIQUITY • II</small>
    <h2>THE ENGINE ROOM</h2>
    <Gauge label="CPU activity" value={values.CPU}/>
    <Gauge label="Battery charge" value={values.BAT}/>
    <Gauge label="Data volume capacity used" value={values.DISK}/>
    <Gauge label="Memory free (pressure)" value={values.MEM}/>
    <small>{error?"READING UNAVAILABLE":"LOCAL INSTRUMENTS • 30s"}</small>
  </div>;
};
