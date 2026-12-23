/**
 * Form controls that sit on a panel of glass. They are solid, as Apple's are: only what floats is
 * glass. Sizes and colors are read from AppKit's large controls on macOS 27.3 at 2x; a finger gets
 * a 44 px target. The colors are opaque on a plain panel and turn translucent over glass by
 * mixing with `currentColor`.
 */
const check = "m3.95 9.4 3.55 4.35 6.1-9.6";
const mask = (path: string, width: number, box = "0 0 18 18") =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='${box}'><path d='${path}' fill='none' stroke='#fff' stroke-width='${width}' stroke-linecap='round' stroke-linejoin='round'/></svg>`,
  )}")`;

export const formStyles = `
:where([data-lg-text],[data-lg-combo],[data-lg-choice],[data-lg-date],[data-lg-arrows],[data-lg-calendar],[data-lg-progress],[data-lg-gauge],[data-lg-ring]){
  --_lg-accent:var(--lg-accent,#007aff);
  --_lg-fill:var(--lg-control-fill,light-dark(rgb(0 0 0 / .1),rgb(255 255 255 / .1)));
  --_lg-soft:var(--lg-control-soft,light-dark(rgb(0 0 0 / .075),rgb(255 255 255 / .075)));
  --_lg-field:var(--lg-field,light-dark(#fff,#171717));
  --_lg-line:var(--lg-field-line,light-dark(rgb(0 0 0 / .08),rgb(255 255 255 / .05)));
}
:where([data-lg-text],[data-lg-combo],[data-lg-date]>span:not([data-lg-arrows])){
  box-sizing:border-box;min-width:0;max-width:100%;height:var(--lg-field-height,24px);padding:0 6px;border:0;margin:0;
  font:400 13px/16px -apple-system,BlinkMacSystemFont,system-ui,sans-serif;color:inherit;
  background:var(--_lg-field);border-radius:6px;box-shadow:0 0 0 1px var(--_lg-line);outline:none
}
:where([data-lg-text])::placeholder{color:currentColor;opacity:.5}
:where([data-lg-text]):focus-visible,:where([data-lg-combo],[data-lg-date]>span:not([data-lg-arrows])):focus-within{box-shadow:0 0 0 1px var(--_lg-line),0 0 0 3.5px color-mix(in srgb,var(--_lg-accent) 50%,transparent)}
:where([data-lg-combo]){position:relative;display:inline-flex;align-items:center;width:200px;height:var(--lg-field-height,28px);padding:0;border-radius:7px}
:where([data-lg-combo])>input{flex:1;height:100%;background:none;box-shadow:none!important}
:where([data-lg-combo])>button{
  flex:none;display:grid;place-items:center;width:23px;height:19.5px;margin:0 4px 0 0;padding:0;border:0;border-radius:5.5px;
  background:var(--_lg-soft);color:inherit;cursor:default;-webkit-tap-highlight-color:transparent
}
:where([data-lg-combo])>button>svg,:where([data-lg-arrows]) svg{display:block;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}
:where([data-lg-choice]){display:inline-flex;align-items:center;gap:6px;min-height:18px;font:400 13px/16px -apple-system,BlinkMacSystemFont,system-ui,sans-serif;cursor:default;-webkit-tap-highlight-color:transparent}
:where([data-lg-choice])>input{
  appearance:none;-webkit-appearance:none;flex:none;position:relative;width:18px;height:18px;margin:0;border-radius:5.5px;
  background:var(--_lg-fill);cursor:inherit;outline-offset:2px
}
:where([data-lg-choice])>input[type=radio]{border-radius:50%}
:where([data-lg-choice])>input:is(:checked,:indeterminate:not([type=radio])){background:var(--_lg-accent)}
:where([data-lg-choice])>input::before{content:"";position:absolute;inset:0;opacity:0;transform:scale(.6);background:#fff;-webkit-mask:${mask(check, 1.9)} center/18px 18px no-repeat;mask:${mask(check, 1.9)} center/18px 18px no-repeat}
:where([data-lg-choice])>input[type=radio]::before{inset:6.25px;border-radius:50%;-webkit-mask:none;mask:none}
:where([data-lg-choice])>input[type=checkbox]:indeterminate::before{-webkit-mask-image:${mask("M5.6 9h6.8", 2)};mask-image:${mask("M5.6 9h6.8", 2)}}
:where([data-lg-choice])>input:is(:checked,:indeterminate:not([type=radio]))::before{opacity:1;transform:none}
:where([data-lg-choice]):active>input:enabled{filter:brightness(.9)}
@media(prefers-reduced-motion:no-preference){
  :where([data-lg-choice])>input{transition:background-color .15s ease-out}
  :where([data-lg-choice])>input::before{transition:transform .2s cubic-bezier(.3,1.4,.5,1),opacity .1s linear}
}
:where([data-lg-text]:disabled,[data-lg-combo]:has(input:disabled),[data-lg-choice]:has(:disabled),[data-lg-date]:has(input:disabled)){opacity:.45}
:where([data-lg-toggle][aria-pressed=true]){--lg-button-glass:var(--lg-accent,#007aff)}

:where([data-lg-arrows]){position:relative;flex:none;display:inline-grid;grid-template-rows:1fr 1fr;width:23px;height:28px;border-radius:7px;background:var(--_lg-soft);overflow:hidden;vertical-align:middle}
:where([data-lg-arrows])::after{content:"";position:absolute;left:4px;right:4px;top:13.5px;height:1px;background:light-dark(rgb(0 0 0 / .136),rgb(255 255 255 / .155));pointer-events:none}
:where([data-lg-arrows])>button{display:grid;place-items:center;padding:0;margin:0;border:0;background:none;color:inherit;cursor:default;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
:where([data-lg-arrows])>button:first-child{padding-top:1px}
:where([data-lg-arrows])>button:enabled:active{background:var(--_lg-fill)}
:where([data-lg-arrows])>button:disabled{opacity:.3}

:where([data-lg-date]){display:inline-flex;align-items:center;gap:3px;max-width:100%;color-scheme:inherit;vertical-align:middle}
:where([data-lg-date])>span:not([data-lg-arrows]){display:inline-flex;align-items:center;height:28px;padding:0 3px;border-radius:7px}
:where([data-lg-date])>span:not([data-lg-arrows])>input{appearance:none;-webkit-appearance:none;min-width:0;margin:0;padding:0;border:0;outline:none;background:none;color:inherit;font:inherit;font-variant-numeric:tabular-nums}
:where([data-lg-date])>span:not([data-lg-arrows])>input::-webkit-calendar-picker-indicator{display:none}
:where([data-lg-date])>span:not([data-lg-arrows])>input::-webkit-datetime-edit{padding:0}
:where([data-lg-date])>span:not([data-lg-arrows])>input::-webkit-datetime-edit-fields-wrapper{padding:0}
:where([data-lg-date])>span:not([data-lg-arrows])>input::-webkit-datetime-edit-year-field:focus,
:where([data-lg-date])>span:not([data-lg-arrows])>input::-webkit-datetime-edit-month-field:focus,
:where([data-lg-date])>span:not([data-lg-arrows])>input::-webkit-datetime-edit-day-field:focus{background:var(--_lg-accent);color:#fff;border-radius:4px}
:where([data-lg-date])>span:not([data-lg-arrows])>button{display:grid;place-items:center;width:22px;height:22px;margin-inline-start:2px;padding:0;border:0;border-radius:5.5px;background:none;color:inherit;cursor:default}
:where([data-lg-date])>span:not([data-lg-arrows])>button>svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.3;stroke-linecap:round}

:where([data-lg-calendar]){--_lg-cell:18.25px;box-sizing:border-box;display:inline-block;width:138px;font:400 11px/14px -apple-system,BlinkMacSystemFont,system-ui,sans-serif;font-variant-numeric:tabular-nums;user-select:none;-webkit-user-select:none}
:where([data-lg-calendar])>header{display:flex;align-items:center;height:20px;padding-inline:3px 2px}
:where([data-lg-calendar])>header>strong{flex:1;font-size:13px;line-height:16px;font-weight:700;white-space:nowrap}
:where([data-lg-calendar])>header>button{display:grid;place-items:center;width:14.5px;height:18px;padding:0;border:0;background:none;color:inherit;opacity:.5;cursor:default;border-radius:4px}
:where([data-lg-calendar])>header>button:active{opacity:.9}
:where([data-lg-calendar])>header>button>svg{width:8px;height:8px;fill:currentColor}
:where([data-lg-calendar]) table{width:100%;border-collapse:collapse;table-layout:fixed}
:where([data-lg-calendar]) th{height:17px;padding:0 3px 0 0;font-size:10px;font-weight:600;opacity:.5;text-align:end}
:where([data-lg-calendar]) tbody::before{content:"";display:block;height:1px;margin-inline:2px;background:var(--_lg-fill);width:calc(7 * 100%)}
:where([data-lg-calendar]) td{height:18px;padding:0;text-align:end}
:where([data-lg-calendar]) td>button{display:block;width:100%;height:16px;padding:0 2px 0 0;border:0;border-radius:3px;background:none;color:inherit;font:inherit;text-align:end;cursor:default;outline-offset:0}
:where([data-lg-calendar]) td>button[data-out]{opacity:.26}
:where([data-lg-calendar]) td>button[data-today]{color:light-dark(#0068da,#419cff)}
:where([data-lg-calendar]) td>button:disabled{opacity:.18}
:where([data-lg-calendar]) td>button[aria-pressed=true]{background:light-dark(rgb(0 0 0 / .137),rgb(255 255 255 / .13));opacity:1}
/* In its own panel the calendar is a finger's size, as the one that opens from a compact date. */
:where([data-lg-calendar][data-size=large]){width:100%;font-size:17px;line-height:22px}
:where([data-lg-calendar][data-size=large])>header{height:44px;padding-inline:8px 0}
:where([data-lg-calendar][data-size=large])>header>strong{font-size:17px;font-weight:600}
:where([data-lg-calendar][data-size=large])>header>button{width:40px;height:40px;opacity:1;color:var(--_lg-accent);border-radius:50%}
:where([data-lg-calendar][data-size=large])>header>button>svg{width:12px;height:12px}
:where([data-lg-calendar][data-size=large]) th{height:24px;padding:0;font-size:13px;text-align:center}
:where([data-lg-calendar][data-size=large]) tbody::before{display:none}
:where([data-lg-calendar][data-size=large]) td{height:40px;text-align:center}
:where([data-lg-calendar][data-size=large]) td>button{width:38px;height:38px;margin:auto;padding:0;border-radius:50%;text-align:center}
:where([data-lg-calendar][data-size=large]) td>button[aria-pressed=true]{background:var(--_lg-accent);color:#fff;font-weight:600}
@media(hover:hover){:where([data-lg-calendar]) td>button:enabled:not([aria-pressed=true]):hover{background:var(--_lg-soft)}}

:where([data-lg-progress]){appearance:none;-webkit-appearance:none;display:inline-block;box-sizing:border-box;width:200px;max-width:100%;height:8px;border:0;border-radius:4px;vertical-align:middle;overflow:hidden;color:var(--_lg-accent);background:light-dark(rgb(0 0 0 / .06),rgb(255 255 255 / .08));box-shadow:inset 0 0 0 .5px light-dark(rgb(0 0 0 / .07),rgb(255 255 255 / .04))}
:where([data-lg-progress])::-webkit-progress-bar{background:none}
:where([data-lg-progress])::-webkit-progress-value{background:var(--_lg-accent);border-radius:4px}
:where([data-lg-progress])::-moz-progress-bar{background:var(--_lg-accent);border-radius:4px}
:where([data-lg-progress]):indeterminate{background-image:linear-gradient(90deg,transparent,var(--_lg-accent) 35% 65%,transparent);background-size:45% 100%;background-repeat:no-repeat;background-position:50% 0}
:where([data-lg-progress]):indeterminate::-moz-progress-bar{background:none}
@keyframes lg-slide{from{background-position:-85% 0}to{background-position:185% 0}}
@media(prefers-reduced-motion:no-preference){
  :where([data-lg-progress]):indeterminate{animation:lg-slide 1.4s ease-in-out infinite}
  :where([data-lg-progress])::-webkit-progress-value{transition:inline-size .25s ease-out}
  :where([data-lg-ring])>circle:last-child{transition:stroke-dashoffset .25s ease-out}
}
:where([data-lg-ring]){display:inline-block;width:32px;height:32px;fill:none;stroke-width:5;vertical-align:middle}
:where([data-lg-ring])>circle:first-child{stroke:light-dark(rgb(0 0 0 / .052),rgb(255 255 255 / .1))}
:where([data-lg-ring])>circle:last-child{stroke:var(--_lg-accent);stroke-linecap:round;transform:rotate(-90deg);transform-origin:center}
:where([data-lg-gauge]){appearance:none;-webkit-appearance:none;display:inline-block;box-sizing:border-box;width:140px;max-width:100%;height:16px;border:0;border-radius:2px;overflow:hidden;vertical-align:middle;background:light-dark(rgb(0 0 0 / .071),rgb(255 255 255 / .1));box-shadow:inset 0 0 0 .5px light-dark(rgb(0 0 0 / .13),transparent)}
:where([data-lg-gauge])::-webkit-meter-inner-element{display:block;height:16px}
:where([data-lg-gauge])::-webkit-meter-bar{display:block;height:16px;border:0;border-radius:2px;background:none}
:where([data-lg-gauge])::-webkit-meter-optimum-value{height:16px;background:light-dark(#35c759,#31d158);border-radius:2px}
:where([data-lg-gauge])::-webkit-meter-suboptimum-value{height:16px;background:light-dark(#ffcc00,#ffd60a);border-radius:2px}
:where([data-lg-gauge])::-webkit-meter-even-less-good-value{background:light-dark(#ff3b30,#ff453a);border-radius:2px}
:where([data-lg-gauge])::-moz-meter-bar{background:light-dark(#35c759,#31d158);border-radius:2px}
:where([data-lg-activity]){display:inline-block;width:32px;height:32px;vertical-align:middle}
/* NSProgressIndicator on macOS, 32 pt, eight steps per 800 ms revolution. */
@keyframes lg-spin{to{transform:rotate(1turn)}}
@media (prefers-reduced-motion:no-preference){:where([data-lg-activity])>svg{animation:lg-spin 800ms steps(8) infinite}}
:where([data-lg-choice])>input:focus-visible,:where([data-lg-combo]>button,[data-lg-arrows]>button,[data-lg-calendar] button,[data-lg-date]>span:not([data-lg-arrows])>button):focus-visible{outline:3px solid color-mix(in srgb,var(--_lg-accent) 60%,transparent)}
@media(pointer:coarse){
  :where([data-lg-text],[data-lg-combo],[data-lg-date]>span:not([data-lg-arrows])){--lg-field-height:44px;height:44px;padding-inline:12px;border-radius:12px;font-size:17px;line-height:22px}
  :where([data-lg-combo]){padding:0}
  :where([data-lg-combo])>button{width:36px;height:36px;border-radius:9px}
  :where([data-lg-choice]){min-height:44px;min-width:44px;font-size:17px;line-height:22px}
  :where([data-lg-choice])>input{width:22px;height:22px;border-radius:6.5px}
  :where([data-lg-choice])>input::before{-webkit-mask-size:22px 22px;mask-size:22px 22px}
  :where([data-lg-choice])>input[type=radio]::before{inset:7.5px}
  :where([data-lg-date])>span:not([data-lg-arrows])>button{width:36px;height:36px}
  :where([data-lg-arrows]){width:44px;height:60px;border-radius:12px}
  :where([data-lg-arrows])::after{top:29.5px}
}
@media (prefers-contrast:more),(forced-colors:active),(prefers-reduced-transparency:reduce){
  :is([data-lg-text],[data-lg-combo],[data-lg-date]>span:not([data-lg-arrows])){color:CanvasText;background:Canvas;outline:1px solid CanvasText}
  [data-lg-combo]>input{outline:none}
  :is([data-lg-choice]>input,[data-lg-progress],[data-lg-gauge],[data-lg-arrows]){outline:1px solid CanvasText}
}
@media(forced-colors:active){
  [data-lg-choice]>input{forced-color-adjust:none;background:Canvas}
  [data-lg-choice]>input:is(:checked,:indeterminate:not([type=radio])){background:Highlight}
  [data-lg-toggle][aria-pressed=true]{outline:2px solid Highlight}
}
`;
