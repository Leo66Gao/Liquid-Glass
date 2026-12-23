import { StrictMode, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { GlassScene, GlassNavigationBar, GlassButton, GlassTabBar, GlassTab } from "mizu-glass/react";
import "./style.css";

const paths = {
  Library: "M4 4v16M9 4v16M14 5l5 14",
  Favorites: "M12 21L3 12C-2 5 7 0 12 7C17 0 26 5 21 12Z",
  Recent: "M12 3a9 9 0 1 0 .01 0M12 7v5l4 2",
  Theme: "M12 3a9 9 0 1 0 .01 0M12 3v18A9 9 0 0 0 12 3",
  Edge: "M4 6h16M4 12h16M4 18h16",
};
function icon(name: keyof typeof paths) {
  return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"><path d={paths[name]}/></svg>;
}
const titles = ["Afterglow","Low Tide","Tangerine","Horizon","Iris","Midnight Sun","Still Life",
  "First Light","Nightfall","Summer Rain","Soft Focus","Orbit","Blue Hour","Open Sky","Moonrise","Daybreak"];
const colors = [
  ["#ff7953","#682054","#ffdc8a"],["#2459bd","#243167","#6de3cd"],
  ["#e34622","#8a2349","#ffd088"],["#478975","#0b494f","#e4ec93"],
  ["#986ce0","#372275","#ffc3df"],["#053754","#152031","#ff9240"],
];
function Cover({ index }: { index: number }) {
  const [a,b,c] = colors[index%colors.length];
  const id = "g"+index;
  return <svg className="cover" viewBox="0 0 160 160" aria-hidden="true">
    <defs><linearGradient id={id} x2=".35" y2="1"><stop stopColor={a}/><stop offset="1" stopColor={b}/></linearGradient></defs>
    <rect width="160" height="160" fill={`url(#${id})`}/>
    <circle cx={index%2?54:106} cy={48+index%4*11} r={25+index%5*4} fill={c}/>
    {Array.from({length:6},(_,i)=><path key={i} d={`M-8 ${80+i*11} Q${(index*31)%170} ${40+i*18} 168 ${112+i*7}V170H-8Z`}
      fill={i%2?a:b} opacity=".92"/>)}
  </svg>;
}
function Gallery(){
  const [tab,setTab] = useState("Library");
  const [query,filter] = useState("");
  const [open,expand] = useState(false);
  const [last,remember] = useState<number | null>(null);
  const [favorites,save] = useState([0,2,5,8,10,14]);
  const [edge,setEdge] = useState<"soft"|"hard"|"none">("soft");
  const [theme,setTheme] = useState<"light"|"dark"|"auto">("auto");
  const list = useRef<HTMLDivElement>(null);
  const items = titles.map((title,i)=>({title,i})).filter(({title,i})=>
    open ? title.toLowerCase().includes(query.trim().toLowerCase()) :
    tab==="Favorites" ? favorites.includes(i) : tab==="Recent" ? i>=8 : true);
  if (!open && tab==="Recent") items.reverse();
  const top = () => { if(list.current) list.current.scrollTop=0; };
  return <GlassScene className="gallery" adaptive={false} appearance={theme}>
    <div className="scroll" ref={list}>
      <GlassNavigationBar title={open?"Search":tab} scrollEdge={edge}
        leading={<GlassButton aria-label="Change appearance" onClick={()=>setTheme(
          (theme==="auto"?matchMedia("(prefers-color-scheme: dark)").matches:theme==="dark")?"light":"dark"
        )}>{icon("Theme")}</GlassButton>}
        trailing={<GlassButton aria-label={"Scroll edge, "+edge} onClick={()=>
          setEdge(edge==="soft"?"hard":edge==="hard"?"none":"soft")}>{icon("Edge")}</GlassButton>}/>
      <div className="grid">
        {items.map(({title,i})=><button type="button" className="print" key={i}
          aria-label={title} aria-pressed={favorites.includes(i)}
          onClick={()=>{
            remember(i);
            save(favorites.includes(i)?favorites.filter(n=>n!==i):[...favorites,i]);
          }}>
          <Cover index={i}/><span>{title}</span><b aria-hidden="true">{favorites.includes(i)?"♥":"♡"}</b>
        </button>)}
      </div>
      {!items.length && <p role="status">{open?"No matching prints":"Tap a heart in Library to save a print."}</p>}
    </div>
    <div className="dock">
      <GlassTabBar aria-label="Prints" value={tab} onValueChange={v=>{setTab(v);top();}}
        minimizeOnScroll={last !== null} scrollTarget={list.current}
        accessory={last === null ? undefined : inline => <>
          <span>{inline ? titles[last] : titles[last] + (favorites.includes(last) ? " saved" : " removed")}</span>
          <button type="button" onClick={()=>{
            save(favorites.includes(last)?favorites.filter(n=>n!==last):[...favorites,last]);
            remember(null);
          }}>Undo</button>
        </>}
        search={{value:query, onValueChange:q=>{filter(q);top();},expanded:open,
          onExpandedChange:v=>{expand(v);top();},placeholder:"Find prints"}}>
        {(["Library","Favorites","Recent"] as const).map(name=>
          <GlassTab key={name} value={name} label={name} icon={icon(name)}/>)}
      </GlassTabBar>
    </div>
  </GlassScene>;
}
createRoot(document.getElementById("root")!).render(<StrictMode><Gallery/></StrictMode>);
