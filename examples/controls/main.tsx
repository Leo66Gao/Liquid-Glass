import { DeviceCheck } from "./DeviceCheck";
import { createRoot } from "react-dom/client";
import { useRef, useState } from "react";
import {
  GlassCheckbox, GlassRadio, GlassTextField, GlassComboBox, GlassToggleButton,
  GlassGauge, GlassProgress, GlassActivityIndicator,
  GlassScene, GlassSidebar, GlassSlider, GlassStepper, GlassSwitch, GlassSegmented,
  GlassSegmentedItem, GlassSheet, GlassSheetPopup, GlassSheetTrigger, GlassSheetTitle,
  GlassSheetClose, GlassInspector, GlassButton, GlassTooltip, GlassWheelPicker, GlassSplitButton, GlassMenuItem, GlassLevelSlider, GlassDatePicker, GlassNotificationStack,
} from "mizu-glass/react";
import "./style.css";

const palettes = [
  ["Lagoon", "#0c3278", "#2586f6", "#9dfff4"],
  ["Iris", "#33165d", "#8d52ed", "#ffb4df"],
  ["Ember", "#721e36", "#fb603f", "#ffdc8a"],
];
function Lab() {
  const [palette, change] = useState("Lagoon");
  const [layers, count] = useState(6);
  const [angle, rotate] = useState(36);
  const [lines, show] = useState(true);
  const [appearance, mode] = useState<"auto"|"light"|"dark">("auto");
  const serial = useRef(0);
  const [day, selectDay] = useState("");
  const [history, update] = useState<{id:string; title:string; children:string}[]>([]);
  const [,base,mid,tip] = palettes.find(p => p[0] === palette)!;
  return <GlassScene captureRoot={document.body} adaptive={false} appearance={appearance} className="lab">
    <svg className="art" aria-hidden="true" viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="wave" x1="0" x2="0.85" y1="0.05" y2="0.65">
        <stop stopColor={tip}/><stop offset=".48" stopColor={mid}/><stop offset="1" stopColor={base}/>
      </linearGradient></defs>
      <rect width="1200" height="900" fill={base}/>
      <g transform={`rotate(${angle-55} 600 450)`}>
        {Array.from({length:layers},(_,i) =>
          <path key={i} transform={`translate(0 ${i*950/layers-360}) rotate(${8*i} 600 450)`}
            fill="url(#wave)" stroke={lines ? tip : "none"} strokeWidth="2"
            d="M-900 400 Q-200 620 440 250 T2200 390 V2400 H-900Z"/>)}
      </g>
    </svg>
    <main>
      <header><span>MIZU / GLASS</span><h1>Motion lab</h1></header>
      <div className="layout">
        <GlassSidebar aria-label="Palette" header={<strong>Palette</strong>} value={palette} onValueChange={change}
          items={palettes.map(([name,a,b,c]) => ({label:name,value:name,
            icon:<i style={{background:`linear-gradient(135deg,${c},${b},${a})`}}/>}))}/>
        <GlassInspector className="controls" radius={28} title="Composition">
          <div className="row">Rotation <output>{angle}°</output></div>
          <GlassSlider aria-label="Rotation" value={angle} step={1} max={180} onValueChange={rotate}/>
          <div className="row">Layers <output>{layers}</output>
            <GlassStepper aria-label="Layers" min={1} max={14} value={layers} onValueChange={count}/></div>
          <div className="row">Outlines <GlassSwitch aria-label="Outlines" checked={lines} onCheckedChange={show}/></div>
          <GlassSheet>
            <GlassSheetTrigger className="open">Appearance</GlassSheetTrigger>
            <GlassSheetPopup>
              <GlassSheetTitle>Appearance</GlassSheetTitle>
              <p>Drag the handle to resize, or use the arrow keys.</p>
              <GlassSegmented kind="radio" aria-label="Appearance" value={appearance}
                onValueChange={v => mode(v as typeof appearance)}>
                <GlassSegmentedItem value="auto">System</GlassSegmentedItem>
                <GlassSegmentedItem value="light">Light</GlassSegmentedItem>
                <GlassSegmentedItem value="dark">Dark</GlassSegmentedItem>
              </GlassSegmented>
              <div className="preview">
                <label>Preview date <GlassDatePicker value={day} onValueChange={selectDay}/></label>
                <button type="button" className="add" disabled={!day} onClick={() => {
                  const item = { id: "preview-" + ++serial.current, title: palette, children: day };
                  update(items => [item,...items]);
                }}>Preview notification</button>
                <GlassNotificationStack items={history.map(item => ({
                  ...item, dismissLabel: "Dismiss " + item.title,
                  onDismiss: () => update(items => items.filter(h => h.id !== item.id)),
                }))} />
              </div>
              <GlassSheetClose>Done</GlassSheetClose>
            </GlassSheetPopup>
          </GlassSheet>
          <GlassSheet>
            <GlassSheetTrigger className="forms">Controls</GlassSheetTrigger>
            <GlassSheetPopup defaultDetent={1}>
              <GlassSheetTitle>Controls</GlassSheetTitle>
              <div className="inputs">
                <label>Study name<GlassTextField placeholder="Untitled" /></label>
                <label>Collection<GlassComboBox options={["Sketches","Prints","Experiments"]} placeholder="Choose or type" /></label>
                <GlassCheckbox checked={lines} onCheckedChange={show}>Outlines</GlassCheckbox>
                <fieldset><legend>Palette</legend>
                  {palettes.map(([name]) => <GlassRadio key={name} name="palette"
                    value={name} checked={palette===name} onCheckedChange={()=>change(name)}>{name}</GlassRadio>)}
                </fieldset>
                <GlassToggleButton pressed={lines} onPressedChange={show}>Outlines</GlassToggleButton>
                <label>Rotation · {angle}° <GlassProgress max={180} value={angle} /></label>
                <label>Layers · {layers} <GlassGauge min={1} max={14} value={layers} /></label>
                <GlassSplitButton label="Reset rotation" menuLabel="Rotation presets" onAction={()=>rotate(0)}>
                  {[45,90,135].map(n=><GlassMenuItem key={n} onSelect={()=>rotate(n)}>{n}°</GlassMenuItem>)}
                </GlassSplitButton>
                <div className="row">
                  <GlassLevelSlider orientation="vertical" aria-label="Layer level" icon="≡"
                    min={1} max={14} value={layers} onValueChange={count}/>
                  <GlassLevelSlider aria-label="Rotation level" icon="↻" max={180} value={angle} onValueChange={rotate}/>
                </div>
                <GlassWheelPicker aria-label="Layer count" value={String(layers)} onValueChange={v=>count(Number(v))}
                  options={Array.from({length:14},(_,i)=>({label:(i+1)+(i?" layers":" layer"),value:String(i+1)}))}/>
                <GlassTooltip text="Restore six layers and a 36° rotation">
                  <GlassButton variant="prominent" onClick={()=>{ count(6); rotate(36); }}>Restore defaults</GlassButton>
                </GlassTooltip>
                <div className="row">Activity preview <GlassActivityIndicator /></div>
              </div>
              <GlassSheetClose>Done</GlassSheetClose>
            </GlassSheetPopup>
          </GlassSheet>
        </GlassInspector>
      </div>
      <DeviceCheck/>
    </main>
  </GlassScene>;
}
createRoot(document.getElementById("root")!).render(<Lab/>);
