(function(){"use strict";const re={fontSizeLevel:0,reduceMotion:!1,contrastLevel:0,spacingLevel:0,lineHeightLevel:0,dyslexia:!1,saturationLevel:0,invertColors:!1,highlightLinks:!1,hideImages:!1,bigCursor:!1,cursorColor:"black",textAlign:"default",dictionaryEnabled:!1,voiceOver:!1,voiceRateLevel:50,voicePitchLevel:50,voiceURI:null,showTooltips:!1,readingGuide:!1,highlightTitles:!1,highlightHover:!1,highlightFocus:!1,monochrome:!1,muteSounds:!1,colorBlindSim:"none",bgColor:null,textColor:null,titleColor:null,contrastMode:"default"},ze="accesspath-prefs",ln="a11y-prefs",se={"low-vision":{fontSizeLevel:80,reduceMotion:!0,saturationLevel:100},dyslexia:{dyslexia:!0,spacingLevel:60,lineHeightLevel:60},seizure:{reduceMotion:!0,saturationLevel:-65,muteSounds:!0},motor:{fontSizeLevel:40,reduceMotion:!0},colorblind:{},adhd:{reduceMotion:!0,spacingLevel:60,readingGuide:!0},"voice-over":{voiceOver:!0},elderly:{fontSizeLevel:60,lineHeightLevel:40,bigCursor:!0,contrastMode:"high",contrastLevel:100},cognitive:{reduceMotion:!0,spacingLevel:40,lineHeightLevel:40,highlightFocus:!0}},cn={"low-vision":{accent:"#6B55F2",soft:"#F0EDFF"},dyslexia:{accent:"#E86672",soft:"#FFF0F2"},seizure:{accent:"#F4A90A",soft:"#FFF6DF"},motor:{accent:"#39B77A",soft:"#EAF8F0"},colorblind:{accent:"#6D8FE8",soft:"#EEF3FF"},adhd:{accent:"#D94D8B",soft:"#FCECF4"},"voice-over":{accent:"#1FA6D6",soft:"#E7F6FC"},elderly:{accent:"#C97A2B",soft:"#FBF0E4"},cognitive:{accent:"#3FA7A0",soft:"#E9F7F6"}};function Ve(){return typeof matchMedia!="function"?!1:matchMedia("(prefers-reduced-motion: reduce)").matches}const Ct="-side";function dn(e,t){localStorage.setItem(e+Ct,t)}function St(e){const t=localStorage.getItem(e+Ct);return t==="left"||t==="right"?t:null}class pn{constructor(t=ze){this.storageKey=t,this.prefs={...re},this.activeProfiles=[],this.isOpen=!1,this.side="right",this.version=0,this.listeners=new Set,this.load()}subscribe(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}open(){this.isOpen=!0,this.notify()}close(){this.isOpen=!1,this.notify()}toggle(t){this.prefs[t]=!this.prefs[t],this.saveAndNotify()}setTextAlign(t){this.prefs.textAlign=t,this.saveAndNotify()}setCursorColor(t){this.prefs.cursorColor=t,this.saveAndNotify()}setLevel(t,i){this.prefs[t]=Math.max(0,Math.min(100,Math.round(i))),this.saveAndNotify()}setFontSizeLevel(t){this.setLevel("fontSizeLevel",t)}setContrastLevel(t){this.setLevel("contrastLevel",t)}setSpacingLevel(t){this.setLevel("spacingLevel",t)}setLineHeightLevel(t){this.setLevel("lineHeightLevel",t)}setVoiceRateLevel(t){this.setLevel("voiceRateLevel",t)}setVoicePitchLevel(t){this.setLevel("voicePitchLevel",t)}setVoiceURI(t){this.prefs.voiceURI=t,this.saveAndNotify()}setSaturationLevel(t){this.prefs.saturationLevel=Math.max(-100,Math.min(100,Math.round(t))),this.saveAndNotify()}setColorBlindSim(t){this.prefs.colorBlindSim=t,this.saveAndNotify()}setBgColor(t){this.prefs.bgColor=t,this.saveAndNotify()}setTextColor(t){this.prefs.textColor=t,this.saveAndNotify()}setTitleColor(t){this.prefs.titleColor=t,this.saveAndNotify()}setContrastMode(t){this.prefs.contrastMode=t,t==="light"?(this.prefs.bgColor="#ffffff",this.prefs.textColor="#111111",this.prefs.contrastLevel=0):t==="dark"?(this.prefs.bgColor="#0b0b0f",this.prefs.textColor="#f5f5f7",this.prefs.contrastLevel=0):t==="high"?(this.prefs.bgColor=null,this.prefs.textColor=null,this.prefs.contrastLevel=100):t==="default"&&(this.prefs.bgColor=null,this.prefs.textColor=null,this.prefs.contrastLevel=0),this.saveAndNotify()}applyProfile(t){const i=this.activeProfiles.indexOf(t);if(i===-1)this.activeProfiles.push(t),Object.assign(this.prefs,se[t]);else{this.activeProfiles.splice(i,1);const n=se[t];for(const a of Object.keys(n))this.prefs[a]=re[a];for(const a of this.activeProfiles)Object.assign(this.prefs,se[a])}this.saveAndNotify()}reset(){this.prefs={...re},this.activeProfiles=[],localStorage.removeItem(this.storageKey),this.notify()}load(){let t=localStorage.getItem(this.storageKey);if(!t&&this.storageKey===ze){const a=localStorage.getItem(ln);a&&(localStorage.setItem(ze,a),t=a)}let i={};try{i=JSON.parse(t||"{}")}catch{i={}}i.prefs?this.prefs={...re,...i.prefs}:Ve()&&(this.prefs={...re,reduceMotion:!0});const n=i.profiles??(i.profile?[i.profile]:[]);if(this.activeProfiles=n.filter(a=>a in se&&a!=="colorblind"),this.activeProfiles.length!==n.length){this.prefs={...re};for(const a of this.activeProfiles)Object.assign(this.prefs,se[a])}this.side=St(this.storageKey)??"right"}seedSideIfUnset(t){St(this.storageKey)===null&&this.setSide(t)}setSide(t){this.side=t,dn(this.storageKey,t),this.notify()}saveAndNotify(){localStorage.setItem(this.storageKey,JSON.stringify({prefs:this.prefs,profiles:this.activeProfiles})),this.notify()}notify(){this.version++;for(const t of this.listeners)t()}}const Lt=new Map;function un(e=ze){let t=Lt.get(e);return t||(t=new pn(e),Lt.set(e,t)),t}const Et="data-a11y-heading-base-size";function hn(e,t){const i=1+t/100;for(const n of e.querySelectorAll("h1,h2,h3,h4,h5,h6")){let a=parseFloat(n.getAttribute(Et)??"");a||(n.style.removeProperty("font-size"),a=parseFloat(getComputedStyle(n).fontSize),n.setAttribute(Et,String(a))),i===1?n.style.removeProperty("font-size"):n.style.setProperty("font-size",`${a*i}px`,"important")}}function gn(e){return`url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24"><path d="M3 2 20 12 12 13 9 21 3 2z" fill="${e==="black"?"%23000":"%23fff"}" stroke="${e==="black"?"%23fff":"%23000"}" stroke-width="1.5" stroke-linejoin="round"/></svg>') 2 2`}const mn={protanopia:"0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0",deuteranopia:"0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0",tritanopia:"0.95 0.05 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0",achromatopsia:"0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0 0 0 1 0"};let Rt=!1;function fn(){if(Rt)return;Rt=!0;const e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("aria-hidden","true"),e.setAttribute("style","position:absolute;width:0;height:0;overflow:hidden;"),e.innerHTML=Object.entries(mn).map(([t,i])=>`<filter id="ap-cb-${t}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${i}"/></filter>`).join(""),document.body.appendChild(e)}const zt="accesspath-dyslexia-font";function bn(){if(typeof document>"u"||document.getElementById(zt))return;const e=document.createElement("link");e.id=zt,e.rel="stylesheet",e.href="https://cdn.jsdelivr.net/npm/@fontsource/opendyslexic/index.css",document.head.appendChild(e)}function vn(e,t,i){t.dyslexia&&bn();for(const n of e)n&&(n.classList.add("a11y-target"),n.classList.toggle("a11y-fontsize",t.fontSizeLevel>0),n.style.setProperty("--a11y-fontsize-level",String(t.fontSizeLevel)),hn(n,t.fontSizeLevel),n.classList.toggle("a11y-no-motion",t.reduceMotion),n.classList.toggle("a11y-spacing",t.spacingLevel>0),n.classList.toggle("a11y-lh",t.lineHeightLevel>0),n.classList.toggle("a11y-contrast",t.contrastLevel>0),n.classList.toggle("a11y-dyslexia",t.dyslexia),n.classList.toggle("a11y-saturation",t.saturationLevel!==0),n.classList.toggle("a11y-invert",t.invertColors),n.style.setProperty("--a11y-spacing-level",String(t.spacingLevel)),n.style.setProperty("--a11y-lh-level",String(t.lineHeightLevel)),n.style.setProperty("--a11y-contrast-level",String(t.contrastLevel)),n.style.setProperty("--a11y-saturation-level",String(t.saturationLevel)),n.classList.toggle("a11y-highlight-links",t.highlightLinks),n.classList.toggle("a11y-hide-images",t.hideImages),n.classList.toggle("a11y-big-cursor",t.bigCursor),n.style.setProperty("--a11y-cursor-url",gn(t.cursorColor)),n.classList.toggle("a11y-align-left",t.textAlign==="left"),n.classList.toggle("a11y-align-center",t.textAlign==="center"),n.classList.toggle("a11y-align-right",t.textAlign==="right"),n.classList.toggle("a11y-dictionary",t.dictionaryEnabled),n.classList.toggle("a11y-tooltips",t.showTooltips),n.classList.toggle("a11y-reading-guide",t.readingGuide),n.classList.toggle("a11y-highlight-titles",t.highlightTitles),n.classList.toggle("a11y-highlight-hover",t.highlightHover),n.classList.toggle("a11y-highlight-focus",t.highlightFocus),n.classList.toggle("a11y-monochrome",t.monochrome),n.style.setProperty("--a11y-grayscale",t.monochrome?"1":"0"),t.colorBlindSim!=="none"&&fn(),n.classList.toggle("a11y-cb-sim",t.colorBlindSim!=="none"),n.style.setProperty("--a11y-cb-filter",t.colorBlindSim==="none"?"saturate(1)":`url(#ap-cb-${t.colorBlindSim})`),n.classList.toggle("a11y-bg-custom",!!t.bgColor),n.style.setProperty("--a11y-bg-color",t.bgColor??""),n.classList.toggle("a11y-text-custom",!!t.textColor),n.style.setProperty("--a11y-text-color",t.textColor??""),n.classList.toggle("a11y-title-custom",!!t.titleColor),n.style.setProperty("--a11y-title-color",t.titleColor??""))}const yn=["a[href]","button:not([disabled])","textarea:not([disabled])","input:not([disabled])","select:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");function xn(e,t={}){let i=null,n=!1;function a(){return Array.from(e.querySelectorAll(yn)).filter(s=>s.offsetParent!==null)}function r(s){var o;if(s.key==="Escape"){(o=t.onEscape)==null||o.call(t);return}if(s.key!=="Tab")return;const d=a();if(d.length===0)return;const l=d[0],p=d[d.length-1];s.shiftKey&&document.activeElement===l?(s.preventDefault(),p.focus({preventScroll:!0})):!s.shiftKey&&document.activeElement===p&&(s.preventDefault(),l.focus({preventScroll:!0}))}return{activate(){if(n){e.contains(document.activeElement)||(a()[0]??e).focus({preventScroll:!0});return}n=!0,i=document.activeElement,e.addEventListener("keydown",r),(a()[0]??e).focus({preventScroll:!0})},deactivate(){n&&(n=!1,e.removeEventListener("keydown",r),i==null||i.focus({preventScroll:!0}),i=null)}}}const Tt={header:{title:"Accessibility Menu ",shortcutSuffix:e=>`(${e})`,closeAria:"Close accessibility settings",dialogAria:"Accessibility settings",themeToggle:{toDark:"Switch to dark theme",toLight:"Switch to light theme"},sideToggle:{toLeft:"Move panel to left side",toRight:"Move panel to right side"}},profiles:{title:"Profiles",hint:"Preset combinations of settings tuned for a specific need.",reset:"Reset",applyAria:e=>`Toggle ${e} profile`,names:{"low-vision":"Low Vision",dyslexia:"Dyslexia",seizure:"Seizure Safe",motor:"Motor Impaired",colorblind:"Color Blind",adhd:"ADHD","voice-over":"Voice Over",elderly:"Elderly",cognitive:"Cognitive & Learning"},descriptions:{"low-vision":"Enhances visibility with larger text, higher contrast and clearer focus.",dyslexia:"Dyslexia-friendly fonts, wider spacing and cleaner reading flow.",seizure:"Reduces motion and removes distractions that may trigger seizures.",motor:"Simplifies interaction with bigger targets and easier navigation.",colorblind:"Optimized contrast and patterns so colors are never the only cue.",adhd:"Reduces clutter and highlights what matters most.","voice-over":"Reads the whole page aloud, block by block, so you can listen instead of read.",elderly:"Bigger text, a larger cursor and stronger contrast, all at once.",cognitive:"Cuts distractions and adds spacing and focus cues for easier reading."}},quick:{title:"Quick Adjustments",hint:"The fastest way to change the settings people reach for most.",textSize:{label:"Text Size",aria:"Adjust text size"},contrast:{label:"Contrast",aria:"Adjust contrast intensity"},spacing:{label:"Spacing",aria:"Adjust text spacing"},lineHeight:{label:"Line Height",aria:"Adjust line height"},saturation:{label:"Saturation",aria:"Adjust color saturation"},pauseAnimations:{label:"Pause animations",aria:"Toggle pause animations"}},vision:{title:"Vision",desc:"Invert colors, monochrome, contrast presets",invertColors:{label:"Invert Colors",aria:"Toggle color inversion",hint:"Flips all colors"},monochrome:{label:"Monochrome",aria:"Toggle monochrome",hint:"Removes all color"},colorBlindSim:{label:"Color Blindness Simulation",none:"None",protanopia:"Protanopia",deuteranopia:"Deuteranopia",tritanopia:"Tritanopia",achromatopsia:"Achromatopsia"},contrastMode:{label:"Contrast",default:"Default",light:"Light",dark:"Dark",high:"High",smart:"Smart"}},content:{title:"Text & Content",desc:"Text size, dyslexia, tooltips, colors",dyslexia:{label:"Dyslexia Friendly",aria:"Toggle dyslexia friendly font",hint:"OpenDyslexic font, wider spacing"},tooltips:{label:"Tooltips",aria:"Toggle sitewide tooltips",hint:"Shows a tooltip for labeled controls that lack one"},bgColor:{label:"Background Color"},textColor:{label:"Text Color"},titleColor:{label:"Title Color"},colorDefault:"Default"},motion:{title:"Motion",desc:"Pause animations, mute sounds",pauseAnimations:{label:"Pause Animations",aria:"Toggle pause animations",hint:"Stops all movement"},muteSounds:{label:"Mute Sounds",aria:"Toggle mute sounds",hint:"Mutes audio and video on the page"}},reading:{title:"Reading",desc:"Read aloud, dictionary, highlight links/titles/hover/focus, hide images, big cursor, text align, virtual keyboard",speechBlocked:"Read aloud didn’t start. Check that this device isn’t muted and that text-to-speech is turned on in your system settings.",speechBrave:"Brave blocks read aloud by default. Click the Brave Shields icon in the address bar and allow it for this site, then try again.",speechNoVoice:"No text-to-speech voice is available on this device. Add one in your system’s speech or accessibility settings.",readAloud:{label:"Read Aloud",stopLabel:"Stop Reading",aria:"Read selected text aloud",hintSupported:"Reads the current selection, or the page if nothing is selected",hintUnsupported:"Not supported in this browser"},voiceOver:{label:"Voice Over",aria:"Toggle reading the whole page aloud",hint:"Reads the entire page aloud, block by block",play:"Play",pause:"Pause",restart:"Restart",stop:"Stop",nav:"Voice Over is on. Press Tab to move between links and buttons, Enter or Space to activate the focused one.",roleLink:"link",roleButton:"button",roleField:"text field",rate:{label:"Speech Rate",aria:"Adjust speech rate"},pitch:{label:"Speech Pitch",aria:"Adjust speech pitch"},voice:{label:"Voice",aria:"Choose the voice",default:"Browser default"}},highlightLinks:{label:"Highlight Links",aria:"Toggle link highlighting",hint:"Outlines every link on the page"},highlightTitles:{label:"Highlight Titles",aria:"Toggle title highlighting",hint:"Outlines every heading on the page"},highlightHover:{label:"Highlight Hover",aria:"Toggle hover highlighting",hint:"Outlines whatever the cursor is over"},highlightFocus:{label:"Highlight Focus",aria:"Toggle focus highlighting",hint:"Outlines the currently focused element"},hideImages:{label:"Hide Images",aria:"Toggle hide images",hint:"Hides images and backgrounds"},bigCursor:{label:"Big Cursor",aria:"Toggle large cursor",hint:"Larger, higher-contrast cursor"},cursorColor:{label:"Cursor Color",black:"Black",white:"White"},textAlign:{label:"Text Align",default:"Default",left:"Left",center:"Center",right:"Right"},dictionary:{label:"Dictionary",aria:"Toggle dictionary lookups",hint:"Double-click a word for its definition",activeHint:"Dictionary is on — double-click any word on the page for its definition.",lookingUp:"Looking up…",noDefinition:"No definition found.",timedOut:"Couldn’t reach the dictionary. Check your connection and try again."},virtualKeyboard:{label:"Virtual Keyboard",aria:"Toggle on-screen keyboard"}},navigation:{title:"Navigation & Focus",desc:"Page structure, reading guide",noHeadings:"No headings found on this page.",jumpToHeading:e=>`Jump to heading: ${e}`,readingGuide:{label:"Reading Guide",aria:"Toggle reading guide",hint:"Dims everything except a band around the cursor"}},allControlsTitle:"All Controls",actions:{title:"Actions",hint:"Custom actions added by this site."},audit:{title:"Accessibility Checker",hint:"Opens a full report in a new tab and scans this page for WCAG issues.",scanButton:"Scan Page",scanning:"Opening report and scanning…",idleHint:"Run a scan to open a full accessibility report for this page.",summary:(e,t,i)=>e===0?`All ${t} checks passed. Nice work.`:`${e} of ${e+t} checks failed${i?` (${i} not applicable)`:""}.`,scanFailed:"Scan failed to run. Try again.",checkedCount:e=>`${e} element${e===1?"":"s"} checked`},activeBand:{clearAll:"Clear all",count:e=>`${e} adjustment${e===1?"":"s"} active`,removeAria:e=>`Remove ${e}`,textSize:e=>`Text Size: +${e}%`,contrast:e=>`Contrast: ${e}%`,saturation:e=>`Saturation: ${e>0?"+":""}${e}%`,spacing:e=>`Spacing: ${e}%`,lineHeight:e=>`Line Height: ${e}%`,invertColors:"Invert Colors",dyslexia:"Dyslexia Friendly",pauseAnimations:"Pause Animations",highlightLinks:"Highlight Links",hideImages:"Hide Images",bigCursor:"Big Cursor",textAlign:e=>`Text Align: ${e}`,dictionary:"Dictionary",tooltips:"Tooltips",readingGuide:"Reading Guide",highlightTitles:"Highlight Titles",highlightHover:"Highlight Hover",highlightFocus:"Highlight Focus",monochrome:"Monochrome",muteSounds:"Mute Sounds",voiceOver:"Voice Over",colorBlindSim:e=>`Color Blindness Simulation: ${e}`,bgColor:"Background Color",textColor:"Text Color",titleColor:"Title Color",contrastMode:e=>`Contrast: ${e}`},footer:{synced:"Synced to this device",reset:"Reset",poweredBy:"Powered by AccessPath",statementLink:"View Accessibility Statement",reportProblem:"Report a Problem"},statement:{title:"Accessibility Statement",closeAria:"Close accessibility statement"},announce:{reset:"All accessibility settings reset.",profileOn:e=>`${e} profile turned on.`,profileOff:e=>`${e} profile turned off.`,scanDone:(e,t)=>`Accessibility scan complete. ${e} issue${e===1?"":"s"} found${t?`, ${t} to review manually`:""}.`},triggerAria:"Open AccessPath accessibility controls"},wn={header:{title:"Menú de accesibilidad ",shortcutSuffix:e=>`(${e})`,closeAria:"Cerrar ajustes de accesibilidad",dialogAria:"Ajustes de accesibilidad",themeToggle:{toDark:"Cambiar a tema oscuro",toLight:"Cambiar a tema claro"},sideToggle:{toLeft:"Mover el panel a la izquierda",toRight:"Mover el panel a la derecha"}},profiles:{title:"Perfiles",hint:"Combinaciones predefinidas de ajustes para una necesidad específica.",reset:"Restablecer",applyAria:e=>`Alternar perfil ${e}`,names:{"low-vision":"Baja visión",dyslexia:"Dislexia",seizure:"Seguro para epilepsia",motor:"Discapacidad motriz",colorblind:"Daltonismo",adhd:"TDAH","voice-over":"Voz",elderly:"Personas mayores",cognitive:"Cognitivo y aprendizaje"},descriptions:{"low-vision":"Mejora la visibilidad con texto más grande, más contraste y un enfoque más claro.",dyslexia:"Fuentes aptas para dislexia, más espaciado y una lectura más fluida.",seizure:"Reduce el movimiento y elimina distracciones que puedan provocar crisis epilépticas.",motor:"Simplifica la interacción con objetivos más grandes y una navegación más fácil.",colorblind:"Contraste y patrones optimizados para que el color nunca sea la única pista.",adhd:"Reduce el desorden visual y resalta lo más importante.","voice-over":"Lee toda la página en voz alta, bloque por bloque, para que puedas escuchar en vez de leer.",elderly:"Texto más grande, un cursor más grande y mayor contraste, todo a la vez.",cognitive:"Reduce distracciones y añade espaciado y señales de enfoque para leer más fácilmente."}},quick:{title:"Ajustes rápidos",hint:"La forma más rápida de cambiar los ajustes más usados.",textSize:{label:"Tamaño de texto",aria:"Ajustar el tamaño del texto"},contrast:{label:"Contraste",aria:"Ajustar la intensidad del contraste"},spacing:{label:"Espaciado",aria:"Ajustar el espaciado del texto"},lineHeight:{label:"Interlineado",aria:"Ajustar el interlineado"},saturation:{label:"Saturación",aria:"Ajustar la saturación del color"},pauseAnimations:{label:"Pausar animaciones",aria:"Alternar pausa de animaciones"}},vision:{title:"Visión",desc:"Invertir colores, monocromo, preajustes de contraste",invertColors:{label:"Invertir colores",aria:"Alternar inversión de color",hint:"Invierte todos los colores"},monochrome:{label:"Monocromo",aria:"Alternar monocromo",hint:"Elimina todo el color"},colorBlindSim:{label:"Simulación de daltonismo",none:"Ninguno",protanopia:"Protanopía",deuteranopia:"Deuteranopía",tritanopia:"Tritanopía",achromatopsia:"Acromatopsia"},contrastMode:{label:"Contraste",default:"Predeterminado",light:"Claro",dark:"Oscuro",high:"Alto",smart:"Inteligente"}},content:{title:"Texto y contenido",desc:"Tamaño de texto, dislexia, información sobre herramientas, colores",dyslexia:{label:"Apto para dislexia",aria:"Alternar fuente apta para dislexia",hint:"Fuente OpenDyslexic, mayor espaciado"},tooltips:{label:"Información",aria:"Alternar información sobre herramientas",hint:"Muestra una descripción para controles sin etiqueta"},bgColor:{label:"Color de fondo"},textColor:{label:"Color de texto"},titleColor:{label:"Color de título"},colorDefault:"Predeterminado"},motion:{title:"Movimiento",desc:"Pausar animaciones, silenciar sonidos",pauseAnimations:{label:"Pausar animaciones",aria:"Alternar pausa de animaciones",hint:"Detiene todo movimiento"},muteSounds:{label:"Silenciar sonidos",aria:"Alternar silenciar sonidos",hint:"Silencia audio y video en la página"}},reading:{title:"Lectura",desc:"Leer en voz alta, diccionario, resaltar enlaces/títulos/hover/foco, ocultar imágenes, cursor grande, alineación de texto, teclado virtual",speechBlocked:"No se pudo iniciar la lectura por voz. Comprueba que el dispositivo no esté silenciado y que la síntesis de voz esté activada en los ajustes del sistema.",speechBrave:"Brave bloquea la lectura por voz de forma predeterminada. Haz clic en el icono de Brave Shields en la barra de direcciones y permítela para este sitio; luego vuelve a intentarlo.",speechNoVoice:"No hay ninguna voz de síntesis disponible en este dispositivo. Añade una en los ajustes de voz o accesibilidad del sistema.",readAloud:{label:"Leer en voz alta",stopLabel:"Detener lectura",aria:"Leer en voz alta el texto seleccionado",hintSupported:"Lee la selección actual, o la página si no hay nada seleccionado",hintUnsupported:"No es compatible con este navegador"},voiceOver:{label:"Voz",aria:"Alternar la lectura de toda la página en voz alta",hint:"Lee toda la página en voz alta, bloque por bloque",play:"Reproducir",pause:"Pausar",restart:"Reiniciar",stop:"Detener",nav:"La lectura de voz está activada. Pulsa Tab para moverte entre enlaces y botones, Intro o Espacio para activarlo.",roleLink:"enlace",roleButton:"botón",roleField:"campo de texto",rate:{label:"Velocidad de voz",aria:"Ajustar la velocidad de voz"},pitch:{label:"Tono de voz",aria:"Ajustar el tono de voz"},voice:{label:"Voz",aria:"Elegir la voz",default:"Predeterminada del navegador"}},highlightLinks:{label:"Resaltar enlaces",aria:"Alternar resaltado de enlaces",hint:"Resalta todos los enlaces de la página"},highlightTitles:{label:"Resaltar títulos",aria:"Alternar resaltado de títulos",hint:"Resalta todos los encabezados de la página"},highlightHover:{label:"Resaltar al pasar el cursor",aria:"Alternar resaltado al pasar el cursor",hint:"Resalta lo que esté bajo el cursor"},highlightFocus:{label:"Resaltar enfoque",aria:"Alternar resaltado de enfoque",hint:"Resalta el elemento con foco actual"},hideImages:{label:"Ocultar imágenes",aria:"Alternar ocultar imágenes",hint:"Oculta imágenes y fondos"},bigCursor:{label:"Cursor grande",aria:"Alternar cursor grande",hint:"Cursor más grande y con mayor contraste"},cursorColor:{label:"Color del cursor",black:"Negro",white:"Blanco"},textAlign:{label:"Alineación de texto",default:"Predeterminado",left:"Izquierda",center:"Centro",right:"Derecha"},dictionary:{label:"Diccionario",aria:"Alternar búsquedas en el diccionario",hint:"Haz doble clic en una palabra para ver su definición",activeHint:"El diccionario está activo: haz doble clic en cualquier palabra de la página para ver su definición.",lookingUp:"Buscando…",noDefinition:"No se encontró ninguna definición.",timedOut:"No se pudo conectar con el diccionario. Comprueba tu conexión e inténtalo de nuevo."},virtualKeyboard:{label:"Teclado virtual",aria:"Alternar teclado en pantalla"}},navigation:{title:"Navegación y enfoque",desc:"Estructura de la página, guía de lectura",noHeadings:"No se encontraron encabezados en esta página.",jumpToHeading:e=>`Ir al encabezado: ${e}`,readingGuide:{label:"Guía de lectura",aria:"Alternar guía de lectura",hint:"Atenúa todo excepto una banda alrededor del cursor"}},allControlsTitle:"Todos los controles",actions:{title:"Acciones",hint:"Acciones personalizadas añadidas por este sitio."},audit:{title:"Verificador de accesibilidad",hint:"Abre un informe completo en una nueva pestaña y analiza esta página en busca de problemas WCAG.",scanButton:"Analizar página",scanning:"Abriendo informe y analizando…",idleHint:"Ejecuta un análisis para abrir un informe completo de accesibilidad de esta página.",summary:(e,t,i)=>e===0?`Las ${t} verificaciones pasaron. Buen trabajo.`:`${e} de ${e+t} verificaciones fallaron${i?` (${i} no aplicables)`:""}.`,scanFailed:"El análisis falló. Inténtalo de nuevo.",checkedCount:e=>`${e} elemento${e===1?"":"s"} revisado${e===1?"":"s"}`},activeBand:{clearAll:"Borrar todo",count:e=>`${e} ajuste${e===1?"":"s"} activo${e===1?"":"s"}`,removeAria:e=>`Quitar ${e}`,textSize:e=>`Tamaño de texto: +${e}%`,contrast:e=>`Contraste: ${e}%`,saturation:e=>`Saturación: ${e>0?"+":""}${e}%`,spacing:e=>`Espaciado: ${e}%`,lineHeight:e=>`Interlineado: ${e}%`,invertColors:"Invertir colores",dyslexia:"Apto para dislexia",pauseAnimations:"Pausar animaciones",highlightLinks:"Resaltar enlaces",hideImages:"Ocultar imágenes",bigCursor:"Cursor grande",textAlign:e=>`Alineación de texto: ${e}`,dictionary:"Diccionario",tooltips:"Información",readingGuide:"Guía de lectura",highlightTitles:"Resaltar títulos",highlightHover:"Resaltar al pasar el cursor",highlightFocus:"Resaltar enfoque",monochrome:"Monocromo",muteSounds:"Silenciar sonidos",voiceOver:"Voz",colorBlindSim:e=>`Simulación de daltonismo: ${e}`,bgColor:"Color de fondo",textColor:"Color de texto",titleColor:"Color de título",contrastMode:e=>`Contraste: ${e}`},footer:{synced:"Sincronizado en este dispositivo",reset:"Restablecer",poweredBy:"Desarrollado por AccessPath",statementLink:"Ver declaración de accesibilidad",reportProblem:"Reportar un problema"},statement:{title:"Declaración de accesibilidad",closeAria:"Cerrar declaración de accesibilidad"},announce:{reset:"Se han restablecido todos los ajustes de accesibilidad.",profileOn:e=>`Perfil ${e} activado.`,profileOff:e=>`Perfil ${e} desactivado.`,scanDone:(e,t)=>`Análisis de accesibilidad completado. ${e} problema${e===1?"":"s"} detectado${e===1?"":"s"}${t?`, ${t} para revisar manualmente`:""}.`},triggerAria:"Abrir los controles de accesibilidad de AccessPath"},An={header:{title:"Menu d'accessibilité ",shortcutSuffix:e=>`(${e})`,closeAria:"Fermer les paramètres d'accessibilité",dialogAria:"Paramètres d'accessibilité",themeToggle:{toDark:"Passer au thème sombre",toLight:"Passer au thème clair"},sideToggle:{toLeft:"Déplacer le panneau à gauche",toRight:"Déplacer le panneau à droite"}},profiles:{title:"Profils",hint:"Combinaisons de réglages prédéfinies pour un besoin spécifique.",reset:"Réinitialiser",applyAria:e=>`Activer/désactiver le profil ${e}`,names:{"low-vision":"Basse vision",dyslexia:"Dyslexie",seizure:"Sans risque de crise",motor:"Handicap moteur",colorblind:"Daltonisme",adhd:"TDAH","voice-over":"Synthèse vocale",elderly:"Personnes âgées",cognitive:"Cognitif et apprentissage"},descriptions:{"low-vision":"Améliore la visibilité avec un texte plus grand, plus de contraste et une meilleure netteté.",dyslexia:"Polices adaptées à la dyslexie, espacement plus large et lecture plus fluide.",seizure:"Réduit le mouvement et supprime les distractions pouvant déclencher des crises.",motor:"Simplifie l'interaction avec des cibles plus grandes et une navigation plus facile.",colorblind:"Contraste et motifs optimisés pour que la couleur ne soit jamais le seul repère.",adhd:"Réduit l'encombrement visuel et met en avant l'essentiel.","voice-over":"Lit toute la page à voix haute, bloc par bloc, pour écouter plutôt que lire.",elderly:"Texte plus grand, curseur plus grand et contraste renforcé, le tout à la fois.",cognitive:"Réduit les distractions et ajoute de l'espacement et des repères visuels pour lire plus facilement."}},quick:{title:"Réglages rapides",hint:"Le moyen le plus rapide de modifier les réglages les plus utilisés.",textSize:{label:"Taille du texte",aria:"Régler la taille du texte"},contrast:{label:"Contraste",aria:"Régler l'intensité du contraste"},spacing:{label:"Espacement",aria:"Régler l'espacement du texte"},lineHeight:{label:"Interligne",aria:"Régler l'interligne"},saturation:{label:"Saturation",aria:"Régler la saturation des couleurs"},pauseAnimations:{label:"Mettre en pause les animations",aria:"Activer/désactiver la pause des animations"}},vision:{title:"Vision",desc:"Inverser les couleurs, monochrome, préréglages de contraste",invertColors:{label:"Inverser les couleurs",aria:"Activer/désactiver l'inversion des couleurs",hint:"Inverse toutes les couleurs"},monochrome:{label:"Monochrome",aria:"Activer/désactiver le monochrome",hint:"Supprime toute couleur"},colorBlindSim:{label:"Simulation de daltonisme",none:"Aucune",protanopia:"Protanopie",deuteranopia:"Deutéranopie",tritanopia:"Tritanopie",achromatopsia:"Achromatopsie"},contrastMode:{label:"Contraste",default:"Par défaut",light:"Clair",dark:"Sombre",high:"Élevé",smart:"Intelligent"}},content:{title:"Texte et contenu",desc:"Taille du texte, dyslexie, info-bulles, couleurs",dyslexia:{label:"Adapté à la dyslexie",aria:"Activer/désactiver la police adaptée à la dyslexie",hint:"Police OpenDyslexic, espacement plus large"},tooltips:{label:"Info-bulles",aria:"Activer/désactiver les info-bulles du site",hint:"Affiche une info-bulle pour les contrôles sans étiquette"},bgColor:{label:"Couleur de fond"},textColor:{label:"Couleur du texte"},titleColor:{label:"Couleur des titres"},colorDefault:"Par défaut"},motion:{title:"Mouvement",desc:"Mettre en pause les animations, couper les sons",pauseAnimations:{label:"Mettre en pause les animations",aria:"Activer/désactiver la pause des animations",hint:"Arrête tout mouvement"},muteSounds:{label:"Couper les sons",aria:"Activer/désactiver la coupure des sons",hint:"Coupe l'audio et la vidéo de la page"}},reading:{title:"Lecture",desc:"Lecture à voix haute, dictionnaire, surligner liens/titres/survol/focus, masquer les images, grand curseur, alignement du texte, clavier virtuel",speechBlocked:"La lecture à voix haute n’a pas démarré. Vérifiez que l’appareil n’est pas en sourdine et que la synthèse vocale est activée dans les réglages du système.",speechBrave:"Brave bloque la lecture à voix haute par défaut. Cliquez sur l’icône Brave Shields dans la barre d’adresse et autorisez-la pour ce site, puis réessayez.",speechNoVoice:"Aucune voix de synthèse n’est disponible sur cet appareil. Ajoutez-en une dans les réglages de voix ou d’accessibilité du système.",readAloud:{label:"Lire à voix haute",stopLabel:"Arrêter la lecture",aria:"Lire à voix haute le texte sélectionné",hintSupported:"Lit la sélection actuelle, ou la page si rien n'est sélectionné",hintUnsupported:"Non pris en charge par ce navigateur"},voiceOver:{label:"Synthèse vocale",aria:"Activer la lecture à voix haute de toute la page",hint:"Lit toute la page à voix haute, bloc par bloc",play:"Lire",pause:"Pause",restart:"Recommencer",stop:"Arrêter",nav:"La synthèse vocale est activée. Appuyez sur Tab pour passer d'un lien ou bouton à l'autre, Entrée ou Espace pour l'activer.",roleLink:"lien",roleButton:"bouton",roleField:"champ de texte",rate:{label:"Vitesse de lecture",aria:"Régler la vitesse de lecture"},pitch:{label:"Hauteur de la voix",aria:"Régler la hauteur de la voix"},voice:{label:"Voix",aria:"Choisir la voix",default:"Par défaut du navigateur"}},highlightLinks:{label:"Surligner les liens",aria:"Activer/désactiver le surlignage des liens",hint:"Souligne tous les liens de la page"},highlightTitles:{label:"Surligner les titres",aria:"Activer/désactiver le surlignage des titres",hint:"Souligne tous les titres de la page"},highlightHover:{label:"Surligner au survol",aria:"Activer/désactiver le surlignage au survol",hint:"Souligne l'élément survolé par le curseur"},highlightFocus:{label:"Surligner le focus",aria:"Activer/désactiver le surlignage du focus",hint:"Souligne l'élément actuellement ciblé"},hideImages:{label:"Masquer les images",aria:"Activer/désactiver le masquage des images",hint:"Masque les images et les arrière-plans"},bigCursor:{label:"Grand curseur",aria:"Activer/désactiver le grand curseur",hint:"Curseur plus grand et plus contrasté"},cursorColor:{label:"Couleur du curseur",black:"Noir",white:"Blanc"},textAlign:{label:"Alignement du texte",default:"Par défaut",left:"Gauche",center:"Centre",right:"Droite"},dictionary:{label:"Dictionnaire",aria:"Activer/désactiver les recherches dans le dictionnaire",hint:"Double-cliquez sur un mot pour voir sa définition",activeHint:"Le dictionnaire est activé : double-cliquez sur n’importe quel mot de la page pour voir sa définition.",lookingUp:"Recherche…",noDefinition:"Aucune définition trouvée.",timedOut:"Impossible de joindre le dictionnaire. Vérifiez votre connexion et réessayez."},virtualKeyboard:{label:"Clavier virtuel",aria:"Activer/désactiver le clavier à l'écran"}},navigation:{title:"Navigation et focus",desc:"Structure de la page, guide de lecture",noHeadings:"Aucun titre trouvé sur cette page.",jumpToHeading:e=>`Aller au titre : ${e}`,readingGuide:{label:"Guide de lecture",aria:"Activer/désactiver le guide de lecture",hint:"Assombrit tout sauf une bande autour du curseur"}},allControlsTitle:"Tous les contrôles",actions:{title:"Actions",hint:"Actions personnalisées ajoutées par ce site."},audit:{title:"Vérificateur d'accessibilité",hint:"Ouvre un rapport complet dans un nouvel onglet et analyse cette page à la recherche de problèmes WCAG.",scanButton:"Analyser la page",scanning:"Ouverture du rapport et analyse…",idleHint:"Lancez une analyse pour ouvrir un rapport d'accessibilité complet de cette page.",summary:(e,t,i)=>e===0?`Les ${t} vérifications ont réussi. Bon travail.`:`${e} vérification${e===1?"":"s"} sur ${e+t} ont échoué${i?` (${i} non applicables)`:""}.`,scanFailed:"Échec de l'analyse. Réessayez.",checkedCount:e=>`${e} élément${e===1?"":"s"} vérifié${e===1?"":"s"}`},activeBand:{clearAll:"Tout effacer",count:e=>`${e} réglage${e===1?"":"s"} actif${e===1?"":"s"}`,removeAria:e=>`Supprimer ${e}`,textSize:e=>`Taille du texte : +${e}%`,contrast:e=>`Contraste : ${e} %`,saturation:e=>`Saturation : ${e>0?"+":""}${e} %`,spacing:e=>`Espacement : ${e} %`,lineHeight:e=>`Interligne : ${e} %`,invertColors:"Inverser les couleurs",dyslexia:"Adapté à la dyslexie",pauseAnimations:"Mettre en pause les animations",highlightLinks:"Surligner les liens",hideImages:"Masquer les images",bigCursor:"Grand curseur",textAlign:e=>`Alignement du texte : ${e}`,dictionary:"Dictionnaire",tooltips:"Info-bulles",readingGuide:"Guide de lecture",highlightTitles:"Surligner les titres",highlightHover:"Surligner au survol",highlightFocus:"Surligner le focus",monochrome:"Monochrome",muteSounds:"Couper les sons",voiceOver:"Synthèse vocale",colorBlindSim:e=>`Simulation de daltonisme : ${e}`,bgColor:"Couleur de fond",textColor:"Couleur du texte",titleColor:"Couleur des titres",contrastMode:e=>`Contraste : ${e}`},footer:{synced:"Synchronisé sur cet appareil",reset:"Réinitialiser",poweredBy:"Propulsé par AccessPath",statementLink:"Voir la déclaration d'accessibilité",reportProblem:"Signaler un problème"},statement:{title:"Déclaration d'accessibilité",closeAria:"Fermer la déclaration d'accessibilité"},announce:{reset:"Tous les paramètres d'accessibilité ont été réinitialisés.",profileOn:e=>`Profil ${e} activé.`,profileOff:e=>`Profil ${e} désactivé.`,scanDone:(e,t)=>`Analyse d'accessibilité terminée. ${e} problème${e===1?"":"s"} détecté${e===1?"":"s"}${t?`, ${t} à vérifier manuellement`:""}.`},triggerAria:"Ouvrir les contrôles d'accessibilité AccessPath"},kn={header:{title:"Barrierefreiheitsmenü ",shortcutSuffix:e=>`(${e})`,closeAria:"Barrierefreiheitseinstellungen schließen",dialogAria:"Barrierefreiheitseinstellungen",themeToggle:{toDark:"Zu dunklem Design wechseln",toLight:"Zu hellem Design wechseln"},sideToggle:{toLeft:"Panel nach links verschieben",toRight:"Panel nach rechts verschieben"}},profiles:{title:"Profile",hint:"Voreingestellte Kombinationen von Einstellungen für einen bestimmten Bedarf.",reset:"Zurücksetzen",applyAria:e=>`Profil ${e} umschalten`,names:{"low-vision":"Sehbehinderung",dyslexia:"Legasthenie",seizure:"Anfallssicher",motor:"Motorische Einschränkung",colorblind:"Farbenblindheit",adhd:"ADHS","voice-over":"Vorlesen",elderly:"Ältere Menschen",cognitive:"Kognition & Lernen"},descriptions:{"low-vision":"Verbessert die Sichtbarkeit mit größerem Text, mehr Kontrast und klarerem Fokus.",dyslexia:"Legasthenie-freundliche Schriften, breiterer Zeilenabstand und flüssigeres Lesen.",seizure:"Reduziert Bewegung und entfernt Ablenkungen, die Anfälle auslösen könnten.",motor:"Vereinfacht die Bedienung mit größeren Zielen und leichterer Navigation.",colorblind:"Optimierter Kontrast und Muster, damit Farbe nie das einzige Unterscheidungsmerkmal ist.",adhd:"Reduziert visuelle Unruhe und hebt das Wichtigste hervor.","voice-over":"Liest die ganze Seite Block für Block laut vor, zum Zuhören statt Lesen.",elderly:"Größerer Text, ein größerer Cursor und stärkerer Kontrast, alles zugleich.",cognitive:"Reduziert Ablenkungen und fügt Abstand und Fokushinweise für leichteres Lesen hinzu."}},quick:{title:"Schnelleinstellungen",hint:"Der schnellste Weg, die am häufigsten genutzten Einstellungen zu ändern.",textSize:{label:"Textgröße",aria:"Textgröße anpassen"},contrast:{label:"Kontrast",aria:"Kontrastintensität anpassen"},spacing:{label:"Abstand",aria:"Textabstand anpassen"},lineHeight:{label:"Zeilenhöhe",aria:"Zeilenhöhe anpassen"},saturation:{label:"Sättigung",aria:"Farbsättigung anpassen"},pauseAnimations:{label:"Animationen pausieren",aria:"Animationspause umschalten"}},vision:{title:"Sehen",desc:"Farben umkehren, Monochrom, Kontrast-Voreinstellungen",invertColors:{label:"Farben umkehren",aria:"Farbumkehr umschalten",hint:"Kehrt alle Farben um"},monochrome:{label:"Monochrom",aria:"Monochrom umschalten",hint:"Entfernt alle Farben"},colorBlindSim:{label:"Farbenblindheitssimulation",none:"Keine",protanopia:"Protanopie",deuteranopia:"Deuteranopie",tritanopia:"Tritanopie",achromatopsia:"Achromatopsie"},contrastMode:{label:"Kontrast",default:"Standard",light:"Hell",dark:"Dunkel",high:"Hoch",smart:"Intelligent"}},content:{title:"Text & Inhalt",desc:"Textgröße, Legasthenie, Tooltips, Farben",dyslexia:{label:"Legasthenie-freundlich",aria:"Legasthenie-freundliche Schrift umschalten",hint:"OpenDyslexic-Schrift, breiterer Abstand"},tooltips:{label:"Tooltips",aria:"Website-weite Tooltips umschalten",hint:"Zeigt einen Tooltip für beschriftungslose Steuerelemente"},bgColor:{label:"Hintergrundfarbe"},textColor:{label:"Textfarbe"},titleColor:{label:"Titelfarbe"},colorDefault:"Standard"},motion:{title:"Bewegung",desc:"Animationen pausieren, Töne stummschalten",pauseAnimations:{label:"Animationen pausieren",aria:"Animationspause umschalten",hint:"Stoppt jede Bewegung"},muteSounds:{label:"Töne stummschalten",aria:"Stummschaltung umschalten",hint:"Schaltet Audio und Video auf der Seite stumm"}},reading:{title:"Lesen",desc:"Vorlesen, Wörterbuch, Links/Titel/Hover/Fokus hervorheben, Bilder ausblenden, großer Cursor, Textausrichtung, Bildschirmtastatur",speechBlocked:"Das Vorlesen wurde nicht gestartet. Prüfen Sie, ob das Gerät stummgeschaltet ist und ob die Sprachausgabe in den Systemeinstellungen aktiviert ist.",speechBrave:"Brave blockiert das Vorlesen standardmäßig. Klicken Sie auf das Brave-Shields-Symbol in der Adressleiste und erlauben Sie es für diese Website, dann erneut versuchen.",speechNoVoice:"Auf diesem Gerät ist keine Stimme für die Sprachausgabe verfügbar. Fügen Sie eine in den Sprach- oder Barrierefreiheitseinstellungen des Systems hinzu.",readAloud:{label:"Vorlesen",stopLabel:"Vorlesen stoppen",aria:"Ausgewählten Text vorlesen",hintSupported:"Liest die aktuelle Auswahl vor, oder die Seite, wenn nichts ausgewählt ist",hintUnsupported:"In diesem Browser nicht unterstützt"},voiceOver:{label:"Vorlesen",aria:"Vorlesen der gesamten Seite umschalten",hint:"Liest die gesamte Seite Absatz für Absatz vor",play:"Wiedergabe",pause:"Pause",restart:"Neu starten",stop:"Stopp",nav:"Vorlesen ist aktiv. Mit Tab zwischen Links und Schaltflächen wechseln, mit Eingabe oder Leertaste aktivieren.",roleLink:"Link",roleButton:"Schaltfläche",roleField:"Textfeld",rate:{label:"Sprechgeschwindigkeit",aria:"Sprechgeschwindigkeit anpassen"},pitch:{label:"Tonhöhe",aria:"Tonhöhe anpassen"},voice:{label:"Stimme",aria:"Stimme auswählen",default:"Browser-Standard"}},highlightLinks:{label:"Links hervorheben",aria:"Linkhervorhebung umschalten",hint:"Umrandet jeden Link auf der Seite"},highlightTitles:{label:"Titel hervorheben",aria:"Titelhervorhebung umschalten",hint:"Umrandet jede Überschrift auf der Seite"},highlightHover:{label:"Hover hervorheben",aria:"Hover-Hervorhebung umschalten",hint:"Umrandet das Element unter dem Cursor"},highlightFocus:{label:"Fokus hervorheben",aria:"Fokus-Hervorhebung umschalten",hint:"Umrandet das aktuell fokussierte Element"},hideImages:{label:"Bilder ausblenden",aria:"Bilder ausblenden umschalten",hint:"Blendet Bilder und Hintergründe aus"},bigCursor:{label:"Großer Cursor",aria:"Großen Cursor umschalten",hint:"Größerer, kontrastreicherer Cursor"},cursorColor:{label:"Cursorfarbe",black:"Schwarz",white:"Weiß"},textAlign:{label:"Textausrichtung",default:"Standard",left:"Links",center:"Zentriert",right:"Rechts"},dictionary:{label:"Wörterbuch",aria:"Wörterbuchsuche umschalten",hint:"Doppelklicken Sie auf ein Wort für dessen Definition",activeHint:"Das Wörterbuch ist aktiv – doppelklicken Sie auf ein beliebiges Wort auf der Seite, um dessen Definition zu sehen.",lookingUp:"Wird nachgeschlagen…",noDefinition:"Keine Definition gefunden.",timedOut:"Das Wörterbuch ist nicht erreichbar. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut."},virtualKeyboard:{label:"Bildschirmtastatur",aria:"Bildschirmtastatur umschalten"}},navigation:{title:"Navigation & Fokus",desc:"Seitenstruktur, Lesehilfe",noHeadings:"Keine Überschriften auf dieser Seite gefunden.",jumpToHeading:e=>`Zu Überschrift springen: ${e}`,readingGuide:{label:"Lesehilfe",aria:"Lesehilfe umschalten",hint:"Dimmt alles außer einem Band um den Cursor"}},allControlsTitle:"Alle Einstellungen",actions:{title:"Aktionen",hint:"Von dieser Website hinzugefügte benutzerdefinierte Aktionen."},audit:{title:"Barrierefreiheitsprüfung",hint:"Öffnet einen vollständigen Bericht in einem neuen Tab und prüft diese Seite auf WCAG-Probleme.",scanButton:"Seite prüfen",scanning:"Bericht wird geöffnet und geprüft…",idleHint:"Starte eine Prüfung, um einen vollständigen Barrierefreiheitsbericht für diese Seite zu öffnen.",summary:(e,t,i)=>e===0?`Alle ${t} Prüfungen bestanden. Gut gemacht.`:`${e} von ${e+t} Prüfungen fehlgeschlagen${i?` (${i} nicht zutreffend)`:""}.`,scanFailed:"Prüfung fehlgeschlagen. Bitte erneut versuchen.",checkedCount:e=>`${e} Element${e===1?"":"e"} geprüft`},activeBand:{clearAll:"Alle löschen",count:e=>`${e} aktive Anpassung${e===1?"":"en"}`,removeAria:e=>`${e} entfernen`,textSize:e=>`Textgröße: +${e}%`,contrast:e=>`Kontrast: ${e}%`,saturation:e=>`Sättigung: ${e>0?"+":""}${e}%`,spacing:e=>`Abstand: ${e}%`,lineHeight:e=>`Zeilenhöhe: ${e}%`,invertColors:"Farben umkehren",dyslexia:"Legasthenie-freundlich",pauseAnimations:"Animationen pausieren",highlightLinks:"Links hervorheben",hideImages:"Bilder ausblenden",bigCursor:"Großer Cursor",textAlign:e=>`Textausrichtung: ${e}`,dictionary:"Wörterbuch",tooltips:"Tooltips",readingGuide:"Lesehilfe",highlightTitles:"Titel hervorheben",highlightHover:"Hover hervorheben",highlightFocus:"Fokus hervorheben",monochrome:"Monochrom",muteSounds:"Töne stummschalten",voiceOver:"Vorlesen",colorBlindSim:e=>`Farbenblindheitssimulation: ${e}`,bgColor:"Hintergrundfarbe",textColor:"Textfarbe",titleColor:"Titelfarbe",contrastMode:e=>`Kontrast: ${e}`},footer:{synced:"Auf diesem Gerät synchronisiert",reset:"Zurücksetzen",poweredBy:"Bereitgestellt von AccessPath",statementLink:"Barrierefreiheitserklärung ansehen",reportProblem:"Problem melden"},statement:{title:"Barrierefreiheitserklärung",closeAria:"Barrierefreiheitserklärung schließen"},announce:{reset:"Alle Barrierefreiheitseinstellungen zurückgesetzt.",profileOn:e=>`Profil ${e} aktiviert.`,profileOff:e=>`Profil ${e} deaktiviert.`,scanDone:(e,t)=>`Barrierefreiheitsprüfung abgeschlossen. ${e} Problem${e===1?"":"e"} gefunden${t?`, ${t} manuell zu prüfen`:""}.`},triggerAria:"AccessPath-Barrierefreiheitseinstellungen öffnen"},Cn={header:{title:"Menu de acessibilidade ",shortcutSuffix:e=>`(${e})`,closeAria:"Fechar configurações de acessibilidade",dialogAria:"Configurações de acessibilidade",themeToggle:{toDark:"Mudar para tema escuro",toLight:"Mudar para tema claro"},sideToggle:{toLeft:"Mover painel para a esquerda",toRight:"Mover painel para a direita"}},profiles:{title:"Perfis",hint:"Combinações predefinidas de ajustes para uma necessidade específica.",reset:"Redefinir",applyAria:e=>`Alternar perfil ${e}`,names:{"low-vision":"Baixa visão",dyslexia:"Dislexia",seizure:"Seguro para convulsões",motor:"Deficiência motora",colorblind:"Daltonismo",adhd:"TDAH","voice-over":"Locução",elderly:"Idosos",cognitive:"Cognitivo e aprendizagem"},descriptions:{"low-vision":"Melhora a visibilidade com texto maior, mais contraste e foco mais nítido.",dyslexia:"Fontes adequadas para dislexia, espaçamento maior e leitura mais fluida.",seizure:"Reduz o movimento e remove distrações que podem provocar convulsões.",motor:"Simplifica a interação com alvos maiores e navegação mais fácil.",colorblind:"Contraste e padrões otimizados para que a cor nunca seja a única pista.",adhd:"Reduz a desordem visual e destaca o que é mais importante.","voice-over":"Lê a página inteira em voz alta, bloco por bloco, para você ouvir em vez de ler.",elderly:"Texto maior, cursor maior e contraste mais forte, tudo ao mesmo tempo.",cognitive:"Reduz distrações e adiciona espaçamento e pistas de foco para facilitar a leitura."}},quick:{title:"Ajustes rápidos",hint:"A forma mais rápida de alterar as configurações mais usadas.",textSize:{label:"Tamanho do texto",aria:"Ajustar o tamanho do texto"},contrast:{label:"Contraste",aria:"Ajustar a intensidade do contraste"},spacing:{label:"Espaçamento",aria:"Ajustar o espaçamento do texto"},lineHeight:{label:"Altura da linha",aria:"Ajustar a altura da linha"},saturation:{label:"Saturação",aria:"Ajustar a saturação da cor"},pauseAnimations:{label:"Pausar animações",aria:"Alternar pausa de animações"}},vision:{title:"Visão",desc:"Inverter cores, monocromático, predefinições de contraste",invertColors:{label:"Inverter cores",aria:"Alternar inversão de cor",hint:"Inverte todas as cores"},monochrome:{label:"Monocromático",aria:"Alternar monocromático",hint:"Remove toda a cor"},colorBlindSim:{label:"Simulação de daltonismo",none:"Nenhuma",protanopia:"Protanopia",deuteranopia:"Deuteranopia",tritanopia:"Tritanopia",achromatopsia:"Acromatopsia"},contrastMode:{label:"Contraste",default:"Padrão",light:"Claro",dark:"Escuro",high:"Alto",smart:"Inteligente"}},content:{title:"Texto e conteúdo",desc:"Tamanho do texto, dislexia, dicas de ferramentas, cores",dyslexia:{label:"Adequado para dislexia",aria:"Alternar fonte adequada para dislexia",hint:"Fonte OpenDyslexic, espaçamento mais largo"},tooltips:{label:"Dicas de ferramentas",aria:"Alternar dicas de ferramentas do site",hint:"Mostra uma dica para controles sem rótulo"},bgColor:{label:"Cor de fundo"},textColor:{label:"Cor do texto"},titleColor:{label:"Cor do título"},colorDefault:"Padrão"},motion:{title:"Movimento",desc:"Pausar animações, silenciar sons",pauseAnimations:{label:"Pausar animações",aria:"Alternar pausa de animações",hint:"Interrompe todo o movimento"},muteSounds:{label:"Silenciar sons",aria:"Alternar silenciar sons",hint:"Silencia áudio e vídeo na página"}},reading:{title:"Leitura",desc:"Ler em voz alta, dicionário, destacar links/títulos/hover/foco, ocultar imagens, cursor grande, alinhamento de texto, teclado virtual",speechBlocked:"A leitura por voz não iniciou. Verifique se o dispositivo não está no mudo e se a síntese de voz está ativada nas configurações do sistema.",speechBrave:"O Brave bloqueia a leitura por voz por padrão. Clique no ícone do Brave Shields na barra de endereço e permita para este site, depois tente novamente.",speechNoVoice:"Nenhuma voz de síntese está disponível neste dispositivo. Adicione uma nas configurações de voz ou acessibilidade do sistema.",readAloud:{label:"Ler em voz alta",stopLabel:"Parar leitura",aria:"Ler o texto selecionado em voz alta",hintSupported:"Lê a seleção atual, ou a página se nada estiver selecionado",hintUnsupported:"Não suportado neste navegador"},voiceOver:{label:"Locução",aria:"Alternar a leitura de toda a página em voz alta",hint:"Lê a página inteira em voz alta, bloco a bloco",play:"Reproduzir",pause:"Pausar",restart:"Reiniciar",stop:"Parar",nav:"A locução está ativada. Pressione Tab para alternar entre links e botões, Enter ou Espaço para ativar.",roleLink:"link",roleButton:"botão",roleField:"campo de texto",rate:{label:"Velocidade da fala",aria:"Ajustar a velocidade da fala"},pitch:{label:"Tom da fala",aria:"Ajustar o tom da fala"},voice:{label:"Voz",aria:"Escolher a voz",default:"Padrão do navegador"}},highlightLinks:{label:"Destacar links",aria:"Alternar destaque de links",hint:"Contorna todos os links da página"},highlightTitles:{label:"Destacar títulos",aria:"Alternar destaque de títulos",hint:"Contorna todos os títulos da página"},highlightHover:{label:"Destacar ao passar o cursor",aria:"Alternar destaque ao passar o cursor",hint:"Contorna o elemento sob o cursor"},highlightFocus:{label:"Destacar foco",aria:"Alternar destaque de foco",hint:"Contorna o elemento com foco atual"},hideImages:{label:"Ocultar imagens",aria:"Alternar ocultar imagens",hint:"Oculta imagens e fundos"},bigCursor:{label:"Cursor grande",aria:"Alternar cursor grande",hint:"Cursor maior e com mais contraste"},cursorColor:{label:"Cor do cursor",black:"Preto",white:"Branco"},textAlign:{label:"Alinhamento de texto",default:"Padrão",left:"Esquerda",center:"Centro",right:"Direita"},dictionary:{label:"Dicionário",aria:"Alternar consultas ao dicionário",hint:"Clique duas vezes em uma palavra para ver sua definição",activeHint:"O dicionário está ativo — clique duas vezes em qualquer palavra da página para ver sua definição.",lookingUp:"Procurando…",noDefinition:"Nenhuma definição encontrada.",timedOut:"Não foi possível acessar o dicionário. Verifique sua conexão e tente novamente."},virtualKeyboard:{label:"Teclado virtual",aria:"Alternar teclado na tela"}},navigation:{title:"Navegação e foco",desc:"Estrutura da página, guia de leitura",noHeadings:"Nenhum título encontrado nesta página.",jumpToHeading:e=>`Ir para o título: ${e}`,readingGuide:{label:"Guia de leitura",aria:"Alternar guia de leitura",hint:"Escurece tudo exceto uma faixa ao redor do cursor"}},allControlsTitle:"Todos os controles",actions:{title:"Ações",hint:"Ações personalizadas adicionadas por este site."},audit:{title:"Verificador de acessibilidade",hint:"Abre um relatório completo em uma nova aba e analisa esta página em busca de problemas WCAG.",scanButton:"Analisar página",scanning:"Abrindo relatório e analisando…",idleHint:"Execute uma verificação para abrir um relatório completo de acessibilidade desta página.",summary:(e,t,i)=>e===0?`As ${t} verificações passaram. Bom trabalho.`:`${e} de ${e+t} verificações falharam${i?` (${i} não aplicáveis)`:""}.`,scanFailed:"Falha ao executar a verificação. Tente novamente.",checkedCount:e=>`${e} elemento${e===1?"":"s"} verificado${e===1?"":"s"}`},activeBand:{clearAll:"Limpar tudo",count:e=>`${e} ajuste${e===1?"":"s"} ativo${e===1?"":"s"}`,removeAria:e=>`Remover ${e}`,textSize:e=>`Tamanho do texto: +${e}%`,contrast:e=>`Contraste: ${e}%`,saturation:e=>`Saturação: ${e>0?"+":""}${e}%`,spacing:e=>`Espaçamento: ${e}%`,lineHeight:e=>`Altura da linha: ${e}%`,invertColors:"Inverter cores",dyslexia:"Adequado para dislexia",pauseAnimations:"Pausar animações",highlightLinks:"Destacar links",hideImages:"Ocultar imagens",bigCursor:"Cursor grande",textAlign:e=>`Alinhamento de texto: ${e}`,dictionary:"Dicionário",tooltips:"Dicas de ferramentas",readingGuide:"Guia de leitura",highlightTitles:"Destacar títulos",highlightHover:"Destacar ao passar o cursor",highlightFocus:"Destacar foco",monochrome:"Monocromático",muteSounds:"Silenciar sons",voiceOver:"Locução",colorBlindSim:e=>`Simulação de daltonismo: ${e}`,bgColor:"Cor de fundo",textColor:"Cor do texto",titleColor:"Cor do título",contrastMode:e=>`Contraste: ${e}`},footer:{synced:"Sincronizado neste dispositivo",reset:"Redefinir",poweredBy:"Desenvolvido por AccessPath",statementLink:"Ver declaração de acessibilidade",reportProblem:"Reportar um problema"},statement:{title:"Declaração de acessibilidade",closeAria:"Fechar declaração de acessibilidade"},announce:{reset:"Todas as configurações de acessibilidade foram redefinidas.",profileOn:e=>`Perfil ${e} ativado.`,profileOff:e=>`Perfil ${e} desativado.`,scanDone:(e,t)=>`Verificação de acessibilidade concluída. ${e} problema${e===1?"":"s"} encontrado${e===1?"":"s"}${t?`, ${t} para revisar manualmente`:""}.`},triggerAria:"Abrir os controles de acessibilidade do AccessPath"},Sn={en:Tt,es:wn,fr:An,de:kn,pt:Cn};function Ln(e,t){if(!t)return e;const i={...e};for(const n of Object.keys(t)){const a=t[n];if(a===void 0)continue;const r=e[n];i[n]=typeof r=="object"&&r!==null&&typeof a=="object"?{...r,...a}:a}return i}function Nt(e,t){const i=Sn[e??"en"]??Tt;return Ln(i,t)}function D(){return typeof window<"u"&&"speechSynthesis"in window}function En(){return D()&&window.speechSynthesis.getVoices().length>0}function Mt(e){return 2**((e-50)/50)}function Ft(e){if(!D())return null;const t=window.speechSynthesis.getVoices();if(!t.length)return null;if(e){const r=t.find(s=>s.voiceURI===e);if(r)return r}const i=(typeof navigator<"u"&&navigator.language||"en-US").toLowerCase(),n=i.slice(0,2),a=t.filter(r=>r.lang.toLowerCase().startsWith(n));return a.find(r=>r.default)??a.find(r=>r.lang.toLowerCase()===i)??a[0]??t.find(r=>r.default)??t[0]}function Rn(e,t=200){if(e.length<=t)return[e];const i=[];let n="";for(const a of e.split(new RegExp("(?<=[.!?。！？])\\s+")))n&&(n+" "+a).length>t?(i.push(n),n=a):n=n?n+" "+a:a;return n&&i.push(n),i}function zn(e,t,i,n){if(!D()||!e.trim())return;const a=window.speechSynthesis;a.getVoices();const r=Ft(t==null?void 0:t.voiceURI),s=Rn(e.replace(/\s+/g," ").trim());let o=0,d=!1,l=!1;const p=()=>{l||(l=!0,i==null||i())},g=()=>{if(o>=s.length){p();return}const f=new SpeechSynthesisUtterance(s[o++]);r&&(f.voice=r),(t==null?void 0:t.rateLevel)!=null&&(f.rate=Mt(t.rateLevel)),(t==null?void 0:t.pitchLevel)!=null&&(f.pitch=Math.max(0,Math.min(2,Mt(t.pitchLevel)))),f.onstart=()=>{d=!0},f.onend=g,f.onerror=b=>{b.error==="interrupted"||b.error==="canceled"||(d||n==null||n(),p())},a.speak(f)};a.resume(),(a.speaking||a.pending)&&a.cancel(),g(),window.setTimeout(()=>{!d&&!l&&!a.speaking&&!a.pending&&(n==null||n(),p())},1200)}function qt(){D()&&window.speechSynthesis.cancel()}function Bt(e,t){return Array.from(e.querySelectorAll(t)).map(i=>({level:Number(i.tagName[1]),text:(i.textContent??"").trim(),el:i})).filter(i=>i.text.length>0)}function Tn(e){const t=Bt(e,"h1,h2");return t.some(i=>i.level===2)?t:Bt(e,"h1,h2,h3")}const Nn="a11y-dict-popover";async function Mn(e,t=3e3){var i,n;const a=new AbortController,r=setTimeout(()=>a.abort(),t);try{const s=await fetch(`https://en.wiktionary.org/api/rest_v1/page/definition/${encodeURIComponent(e.toLowerCase())}`,{signal:a.signal,headers:{accept:"application/json"}});if(s.status===404)return{status:"none"};if(!s.ok)return{status:"error"};const o=await s.json(),d=((n=(i=o==null?void 0:o.en)==null?void 0:i[0])==null?void 0:n.definitions)??[];for(const l of d){const p=(l.definition??"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();if(p)return{status:"ok",definition:p}}return{status:"none"}}catch{return{status:"error"}}finally{clearTimeout(r)}}let le=null,Ge=null,be=null,ve=null;function ye(){be&&document.removeEventListener("mousedown",be),ve&&document.removeEventListener("keydown",ve),be=null,ve=null,le==null||le.remove(),le=null,Ge=null}function Fn(e,t,i,n){ye();const a=document.createElement("div");a.className=Nn,a.setAttribute("role","status"),a.setAttribute("aria-live","polite");const r=document.createElement("div");r.className="a11y-dict-word",r.textContent=t;const s=document.createElement("div");s.className="a11y-dict-def",s.textContent=n.lookingUp,a.append(r,s);const o=i.bottom+8,d=Math.max(8,Math.min(i.left,window.innerWidth-268));a.style.top=`${o}px`,a.style.left=`${d}px`,e.appendChild(a),le=a,Ge=t,be=l=>{l.composedPath().includes(a)||ye()},ve=l=>{l.key==="Escape"&&ye()},document.addEventListener("mousedown",be),document.addEventListener("keydown",ve)}function qn(e,t,i){if(!le||Ge!==e)return;const n=le.querySelector(".a11y-dict-def");n&&(n.textContent=t.status==="ok"?t.definition:t.status==="error"?i.timedOut:i.noDefinition)}let Bn=0;function Pn(e){const t=document.createElement("div");t.className="a11y-tip",t.setAttribute("role","tooltip"),t.hidden=!0,e.appendChild(t);let i=null,n=!1;function a(l){const p=l.getBoundingClientRect();t.hidden=!1;const g=t.offsetWidth,f=t.offsetHeight;let b=p.left+p.width/2-g/2;b=Math.max(8,Math.min(b,window.innerWidth-g-8));let y=p.bottom+8;y+f>window.innerHeight-8&&(y=p.top-f-8),t.style.left=`${b}px`,t.style.top=`${y}px`}function r(l){const p=l.dataset.tip;p&&(i=l,t.textContent=p,a(l),t.classList.add("show"))}function s(){i=null,n=!1,t.classList.remove("show"),t.hidden=!0}document.addEventListener("keydown",l=>{l.key==="Escape"&&i&&s()}),document.addEventListener("scroll",()=>{i&&s()},!0),document.addEventListener("pointerdown",l=>{if(!n||!i)return;const p=l.composedPath();!p.includes(i)&&!p.includes(t)&&s()},!0);function o(l,p){l.removeAttribute("title"),l.dataset.tip=p;const g=`a11y-tip-${++Bn}`,f=document.createElement("span");f.id=g,f.className="a11y-tip-sr",f.textContent=p,l.appendChild(f);const b=l.getAttribute("aria-describedby");l.setAttribute("aria-describedby",b?`${b} ${g}`:g),l.addEventListener("pointerenter",y=>{y.pointerType!=="touch"&&r(l)}),l.addEventListener("pointerleave",()=>{n||s()}),l.addEventListener("focus",()=>r(l)),l.addEventListener("blur",()=>{n||s()}),l.addEventListener("click",()=>{i===l&&n?s():(r(l),n=!0)})}function d(){e.querySelectorAll("[data-tip]").forEach(l=>{if(l===t)return;const p=l.dataset.tip;p&&o(l,p)})}return{attach:o,attachAll:d}}const Te="data-a11y-tooltip";function On(e){const t=e.querySelectorAll(`[aria-label]:not([title]):not([${Te}])`);for(const i of t)i.setAttribute("title",i.getAttribute("aria-label")??""),i.setAttribute(Te,"1")}function Dn(e){const t=e.querySelectorAll(`[${Te}]`);for(const i of t)i.removeAttribute("title"),i.removeAttribute(Te)}const Pt=120;function In(){const e=Ve()?"":" a11y-reading-guide-band--smooth",t=document.createElement("div");t.className=`a11y-reading-guide-band a11y-reading-guide-band--top${e}`;const i=document.createElement("div");i.className=`a11y-reading-guide-band a11y-reading-guide-band--bottom${e}`,document.documentElement.append(t,i);function n(a){t.style.height=`${Math.max(0,a.clientY-Pt/2)}px`,i.style.top=`${a.clientY+Pt/2}px`}return window.addEventListener("mousemove",n),{destroy(){window.removeEventListener("mousemove",n),t.remove(),i.remove()}}}const Ue="data:image/png;base64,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",Hn="http://www.w3.org/2000/svg";function k(e,t,i){const n=document.createElementNS(Hn,"svg");n.setAttribute("viewBox",e),n.setAttribute("aria-hidden","true");for(const[a,r]of Object.entries(i))n.setAttribute(a,r);return n.innerHTML=t,n}function S(e={}){return{fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round",...e}}function Ot(){return k("0 0 512 512",'<path d="M448,112c-66.82,17.92-119.55,32-192,32S130.82,129.92,64,112L48,163c48,20.53,96.71,35.16,147.2,53.2L144,496l56.4,16L246,336h20l45.6,176L368,496,316.8,216.2C367.26,199.93,416,183.53,464,164Z"/><path d="M256,112a56,56,0,1,1,56-56A56.06,56.06,0,0,1,256,112Z"/>',{fill:"currentColor"})}function Dt(){return k("0 0 24 24",'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',S({width:"18",height:"18","stroke-width":"2.5"}))}function jn(){return k("0 0 24 24",'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',S({width:"16",height:"16","stroke-width":"2"}))}const Wn={"low-vision":'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',seizure:'<path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/>',motor:'<circle cx="18" cy="4" r="2" fill="currentColor" stroke="none"/><path d="m17.836 12.014-4.345.725 3.29-4.113a1 1 0 0 0-.227-1.457l-6-4a.999.999 0 0 0-1.262.125l-4 4 1.414 1.414 3.42-3.42 2.584 1.723-2.681 3.352a5.913 5.913 0 0 0-5.5.752l1.451 1.451A3.972 3.972 0 0 1 8 12c2.206 0 4 1.794 4 4 0 .739-.216 1.425-.566 2.02l1.451 1.451A5.961 5.961 0 0 0 14 16c0-.445-.053-.878-.145-1.295L17 14.181V20h2v-7a.998.998 0 0 0-1.164-.986zM8 20c-2.206 0-4-1.794-4-4 0-.739.216-1.425.566-2.02l-1.451-1.451A5.961 5.961 0 0 0 2 16c0 3.309 2.691 6 6 6 1.294 0 2.49-.416 3.471-1.115l-1.451-1.451A3.972 3.972 0 0 1 8 20z" fill="currentColor" stroke="none"/>',colorblind:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/><line x1="12" y1="3" x2="12" y2="21" stroke="currentColor" stroke-width="1.8"/>',adhd:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',"voice-over":'<path d="M4 9v6h4l5 5V4L8 9H4z"/><path d="M17.5 8.5a5 5 0 0 1 0 7"/><path d="M20.5 5.5a9 9 0 0 1 0 13"/>',elderly:'<circle cx="14" cy="5" r="2.2" fill="currentColor" stroke="none"/><path d="M13 7c-2.5 1.8-5.5 4-6 7.5"/><path d="M7 14.5 6 20.5"/><path d="M7 14.5 8.5 20.5"/><path d="M9.5 11.5 13.5 13"/><path d="M13.5 13h6.5"/><path d="M13.5 13v7.5"/><path d="M20 13v5.2"/><circle cx="20" cy="19.6" r="1.2" fill="currentColor" stroke="none"/>',cognitive:'<circle cx="12" cy="12" r="9"/><path d="M9.5 10a2.5 2.5 0 0 1 5 0c0 1.2-.8 1.7-1.2 2.6-.2.4-.3.9-.3 1.4"/><line x1="12" y1="16.5" x2="12" y2="16.51"/>'};function Vn(e){const t=Wn[e];return t?k("0 0 24 24",t,S()):null}function It(){return k("0 0 24 24",'<path d="M3 17 8 6l5 11"/><path d="M4.3 14h7.4"/><path d="M14 17v-7a2.5 2.5 0 0 1 5 0v7"/><path d="M14 13.5h5"/>',S())}function xe(){return k("0 0 24 24",'<circle cx="12" cy="12" r="9" fill="none"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/>',S())}function Ht(){return k("0 0 24 24",'<path d="M12 3s6.5 6.94 6.5 11.25a6.5 6.5 0 0 1-13 0C5.5 9.94 12 3 12 3z"/>',S())}function Gn(){return k("0 0 24 24",'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',S())}function $e(){return k("0 0 24 24",'<line x1="4" y1="5" x2="4" y2="19" fill="none"/><line x1="20" y1="5" x2="20" y2="19" fill="none"/><path d="M8 12h8" fill="none"/><path d="m9 9-3 3 3 3" fill="none"/><path d="m15 9 3 3-3 3" fill="none"/>',S())}function Un(){return k("0 0 24 24",'<line x1="3" y1="6" x2="13" y2="6"/><line x1="3" y1="12" x2="13" y2="12"/><line x1="3" y1="18" x2="13" y2="18"/><path d="m18 8 3-3 3 3"/><line x1="21" y1="5" x2="21" y2="19"/><path d="m18 16 3 3 3-3"/>',S())}function we(){return k("0 0 24 24",'<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>',{})}function $n(){return k("0 0 24 24",'<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',S({width:"18",height:"18"}))}function Kn(){return k("0 0 24 24",'<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>',S({width:"18",height:"18"}))}function Jn(){return k("0 0 24 24",'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',S({width:"18",height:"18"}))}function Ne(){return k("0 0 24 24",'<path d="M4 9v6h4l5 5V4L8 9H4z"/><path d="M17.5 8.5a5 5 0 0 1 0 7"/><path d="M20.5 5.5a9 9 0 0 1 0 13"/>',S())}function Xn(){return k("0 0 24 24",'<path d="M9 15a5 5 0 0 1 0-7l2-2a5 5 0 0 1 7 7l-1 1"/><path d="M15 9a5 5 0 0 1 0 7l-2 2a5 5 0 0 1-7-7l1-1"/>',S())}function Zn(){return k("0 0 24 24",'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.5" fill="currentColor" stroke="none"/><path d="m4 18 5-5 4 4 3-3 4 4"/><line x1="3" y1="21" x2="21" y2="3"/>',S())}function Yn(){return k("0 0 24 24",'<path d="M4 3 19 11 12 12.5 9.5 20 4 3z"/>',S({"stroke-linejoin":"round"}))}function jt(){return k("0 0 24 24",'<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5v-17z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><line x1="9" y1="7" x2="15" y2="7"/><line x1="9" y1="10.5" x2="14" y2="10.5"/>',S())}function Qn(){return k("0 0 24 24",'<rect x="3" y="5" width="18" height="11" rx="2"/><path d="m9 20 3-4 3 4"/><circle cx="12" cy="10.5" r="0.9" fill="currentColor" stroke="none"/>',S())}function Ke(){return k("0 0 24 24",'<path d="M3 9V5a2 2 0 0 1 2-2h4"/><path d="M15 3h4a2 2 0 0 1 2 2v4"/><path d="M21 15v4a2 2 0 0 1-2 2h-4"/><path d="M9 21H5a2 2 0 0 1-2-2v-4"/><line x1="3" y1="12" x2="21" y2="12"/>',S())}function _n(e){return k("0 0 24 24",`<rect x="3" y="4" width="18" height="16" rx="2"/><rect x="${e==="left"?3:16}" y="4" width="5" height="16" rx="1" fill="currentColor" stroke="none"/>`,S())}function Je(){return k("0 0 24 24",'<circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="16.5"/><circle cx="12" cy="7.75" r="0.9" fill="currentColor" stroke="none"/>',S({"stroke-width":"1.6"}))}function Me(){return k("0 0 24 24",'<polyline points="9 5 16 12 9 19"/>',S({"stroke-width":"2"}))}function Wt(){return k("0 0 24 24",'<circle cx="12" cy="12" r="9"/><polyline points="8 12.5 11 15.5 16 9"/>',S({"stroke-width":"1.8"}))}function ei(){return k("0 0 24 24",'<circle cx="12" cy="12" r="4.2"/><line x1="12" y1="2.5" x2="12" y2="4.5"/><line x1="12" y1="19.5" x2="12" y2="21.5"/><line x1="4.6" y1="4.6" x2="6" y2="6"/><line x1="18" y1="18" x2="19.4" y2="19.4"/><line x1="2.5" y1="12" x2="4.5" y2="12"/><line x1="19.5" y1="12" x2="21.5" y2="12"/><line x1="4.6" y1="19.4" x2="6" y2="18"/><line x1="18" y1="6" x2="19.4" y2="4.6"/>',S({"stroke-width":"1.8"}))}function ti(){return k("0 0 24 24",'<path d="M12 3.5a7.5 7.5 0 1 0 8.5 8.5 8.5 8.5 0 0 1-8.5-8.5z"/>',S({"stroke-width":"1.8","stroke-linejoin":"round"}))}function Vt(){return k("0 0 24 24",'<circle cx="18" cy="4" r="2"/><path d="m17.836 12.014-4.345.725 3.29-4.113a1 1 0 0 0-.227-1.457l-6-4a.999.999 0 0 0-1.262.125l-4 4 1.414 1.414 3.42-3.42 2.584 1.723-2.681 3.352a5.913 5.913 0 0 0-5.5.752l1.451 1.451A3.972 3.972 0 0 1 8 12c2.206 0 4 1.794 4 4 0 .739-.216 1.425-.566 2.02l1.451 1.451A5.961 5.961 0 0 0 14 16c0-.445-.053-.878-.145-1.295L17 14.181V20h2v-7a.998.998 0 0 0-1.164-.986zM8 20c-2.206 0-4-1.794-4-4 0-.739.216-1.425.566-2.02l-1.451-1.451A5.961 5.961 0 0 0 2 16c0 3.309 2.691 6 6 6 1.294 0 2.49-.416 3.471-1.115l-1.451-1.451A3.972 3.972 0 0 1 8 20z"/>',{fill:"currentColor"})}function Gt(){return k("0 0 16 16",'<path fill-rule="evenodd" clip-rule="evenodd" d="M16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8ZM9.25 3.75C9.25 4.44036 8.69036 5 8 5C7.30964 5 6.75 4.44036 6.75 3.75C6.75 3.05964 7.30964 2.5 8 2.5C8.69036 2.5 9.25 3.05964 9.25 3.75ZM12 8H9.41901L11.2047 13H9.081L8 9.97321L6.91901 13H4.79528L6.581 8H4V6H12V8Z"/>',{fill:"currentColor"})}function ai(){return k("0 0 24 24",'<circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/>',S())}function ni(){return k("0 0 24 24",'<path d="M4 9v6h4l5 5V4L8 9H4z"/><line x1="16" y1="9" x2="22" y2="15"/><line x1="22" y1="9" x2="16" y2="15"/>',S())}function ii(){return k("0 0 24 24",'<rect x="2" y="6" width="20" height="12" rx="2"/><line x1="6" y1="10" x2="6" y2="10.01"/><line x1="9" y1="10" x2="9" y2="10.01"/><line x1="12" y1="10" x2="12" y2="10.01"/><line x1="15" y1="10" x2="15" y2="10.01"/><line x1="18" y1="10" x2="18" y2="10.01"/><line x1="6" y1="14" x2="14" y2="14"/><line x1="17" y1="14" x2="18" y2="14"/>',S({"stroke-linecap":"round"}))}function Xe(){return k("0 0 24 24",'<path d="M12 3a9 9 0 1 0 0 18c1.3 0 2-.8 2-1.8 0-.5-.2-1-.5-1.4-.3-.4-.5-.9-.5-1.4 0-1 .8-1.9 1.9-1.9H17a4 4 0 0 0 4-4c0-4.7-4-7.5-9-7.5z"/><circle cx="7.5" cy="10.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="7.3" r="1.2" fill="currentColor" stroke="none"/><circle cx="16.2" cy="10.5" r="1.2" fill="currentColor" stroke="none"/>',S())}function Ut(){return k("0 0 240 230",`<image href="${Ue}" x="0" y="0" width="240" height="230" preserveAspectRatio="xMidYMid meet"/>`,{})}const oi="h1,h2,h3,h4,h5,h6,p,li,blockquote,figcaption,dt,dd,th,td,summary,caption",ri='a[href],button,input,select,textarea,summary,[tabindex]:not([tabindex="-1"]),[role="button"],[role="link"]';function si(e){var t,i,n;const a=e.getAttribute("aria-label");if(a)return a.trim();const r=e.getAttribute("aria-labelledby");if(r){const o=r.split(/\s+/).map(d=>{var l;return((l=e.ownerDocument.getElementById(d))==null?void 0:l.textContent)??""}).join(" ").trim();if(o)return o}if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement){const o=(n=(i=(t=e.labels)==null?void 0:t[0])==null?void 0:i.textContent)==null?void 0:n.trim();if(o)return o;if(e.placeholder)return e.placeholder.trim()}return(e.textContent??"").replace(/\s+/g," ").trim()||(e.getAttribute("title")||e.getAttribute("alt")||"").trim()}function li(e,t){const i=e.tagName.toLowerCase(),n=e.getAttribute("role");if(n==="link"||i==="a")return t.roleLink;if(n==="button"||i==="button"||i==="summary")return t.roleButton;if(i==="select"||i==="textarea")return t.roleField;if(i==="input"){const a=e.type;return a==="button"||a==="submit"||a==="reset"?t.roleButton:t.roleField}return""}function ci(e){return Kt(e).map(t=>(t.textContent??"").replace(/\s+/g," ").trim()).filter(Boolean).join(". ")}function $t(e){return 2**((e-50)/50)}function di(){return D()?window.speechSynthesis.getVoices():[]}function Kt(e){const t=[];for(const i of Array.from(e.querySelectorAll(oi))){if(i.closest('[aria-hidden="true"]')||t.some(a=>a.contains(i))||!(i.textContent??"").replace(/\s+/g," ").trim())continue;const n=getComputedStyle(i);n.display==="none"||n.visibility==="hidden"||i.getClientRects().length&&t.push(i)}return t}function pi(e,t,i,n){if(!D())return{destroy(){}};function a(C){const E=new SpeechSynthesisUtterance(C),z=n();E.rate=$t(z.rateLevel),E.pitch=Math.max(0,Math.min(2,$t(z.pitchLevel)));const I=Ft(z.voiceURI);return I&&(E.voice=I),E}const r=window.speechSynthesis,s=Kt(e);let o=0,d=!1,l=!1,p=0;function g(C){if(C.length<=200)return[C];const E=[];let z="";for(const I of C.split(new RegExp("(?<=[.!?。！？])\\s+")))z&&(z+" "+I).length>200?(E.push(z),z=I):z=z?z+" "+I:I;return z&&E.push(z),E}function f(C,E){r.resume(),E&&(r.speaking||r.pending)?(r.cancel(),window.setTimeout(()=>{l||r.speak(C)},120)):r.speak(C)}const b=document.createElement("div");b.className="a11y-voiceover-bar",b.setAttribute("role","toolbar"),b.setAttribute("aria-label","Voice Over controls");const y=document.createElement("button");y.type="button",y.className="a11y-voiceover-btn";const A=document.createElement("button");A.type="button",A.className="a11y-voiceover-btn",A.setAttribute("aria-label",t.restart),A.appendChild(Jn());const R=document.createElement("button");R.type="button",R.className="a11y-voiceover-btn",R.setAttribute("aria-label",t.stop),R.appendChild(Dt());const M=document.createElement("span");M.className="a11y-voiceover-status",M.setAttribute("aria-live","polite"),b.append(y,A,M,R),document.documentElement.appendChild(b);function T(){return o>=s.length}function P(){const C=d||T();y.replaceChildren(C?$n():Kn()),y.setAttribute("aria-label",C?t.play:t.pause)}function j(){M.textContent=s.length?`${Math.min(o+1,s.length)} / ${s.length}`:""}function O(){e.querySelectorAll(".a11y-vo-reading").forEach(C=>C.classList.remove("a11y-vo-reading"))}function W(C){const E=++p;if(O(),l||d)return;if(T()){P(),j();return}const z=s[o];z.classList.add("a11y-vo-reading"),z.scrollIntoView({block:"center",behavior:"smooth"}),j();const I=g((z.textContent??"").replace(/\s+/g," ").trim());let pe=0;const Oe=De=>{if(l||d||E!==p)return;const ue=a(I[pe]),Ae=()=>{l||d||E!==p||(pe++,pe<I.length?Oe(!1):(o++,W(!1)))};ue.onend=Ae,ue.onerror=Ie=>{Ie.error!=="interrupted"&&Ie.error!=="canceled"&&Ae()},f(ue,De)};Oe(C)}function U(C){l||!C||(p++,d=!0,O(),f(a(C),!0),P(),j())}function v(C){const E=C.target;if(!(E instanceof HTMLElement)||b.contains(E)||!E.matches(ri))return;const z=[si(E),li(E,t)].filter(Boolean).join(", ");z&&U(z)}document.addEventListener("focusin",v),y.addEventListener("click",()=>{T()?(o=0,d=!1,W(!0)):d?(d=!1,W(!0)):(d=!0,p++,r.cancel()),P()}),A.addEventListener("click",()=>{o=0,d=!1,W(!0),P()}),R.addEventListener("click",()=>{i()}),P(),j();const w=()=>{!l&&!d&&p===0&&W(!1)},B=()=>{if(l)return;const C=a(t.nav);C.onend=w,C.onerror=E=>{E.error!=="interrupted"&&E.error!=="canceled"&&w()},f(C,!0)};let N;const te=()=>{N==null||N(),N=void 0,B()};if(!navigator.userActivation||navigator.userActivation.isActive)te();else{const C=()=>te();document.addEventListener("pointerdown",C,!0),document.addEventListener("keydown",C,!0),N=()=>{document.removeEventListener("pointerdown",C,!0),document.removeEventListener("keydown",C,!0)}}return{destroy(){l=!0,N==null||N(),document.removeEventListener("focusin",v),r.cancel(),O(),b.remove()}}}function ui(e){const t=e.replace("#",""),i=t.length===3?t.split("").map(n=>n+n).join(""):t;return/^[0-9a-fA-F]{6}$/.test(i)?[parseInt(i.slice(0,2),16),parseInt(i.slice(2,4),16),parseInt(i.slice(4,6),16)]:null}function Jt([e,t,i],n,a){const r=s=>Math.round(s+(n-s)*a);return`${r(e)}, ${r(t)}, ${r(i)}`}function Xt(e,t){const i=ui(t);if(!i)return;const[n,a,r]=i;e.style.setProperty("--ap-brand",t),e.style.setProperty("--ap-brand-2",`rgb(${Jt(i,0,.12)})`),e.style.setProperty("--ap-brand-soft",`rgba(${n}, ${a}, ${r}, 0.08)`),e.style.setProperty("--ap-brand-border",`rgba(${n}, ${a}, ${r}, 0.25)`),e.style.setProperty("--ap-brand-glow",`rgb(${Jt(i,255,.55)})`)}const Zt="-theme";function hi(e,t){localStorage.setItem(e+Zt,JSON.stringify(t))}function gi(e){try{const t=localStorage.getItem(e+Zt);if(t===null)return null;const i=JSON.parse(t);return typeof i=="boolean"?i:null}catch{return null}}function h(e,t=160){const i=e.outerHTML;return i.length>t?i.slice(0,t)+"…":i}function Ze(e,t=60){return e instanceof Element?h(e,t):e instanceof Document?"<document>":"<shadow-root>"}const mi="::unsupported-root::";function m(e){const t=e.getRootNode()===document?"":mi;if(e.id)return t+`#${CSS.escape(e.id)}`;const i=[];let n=e;for(let a=0;n&&a<6;a++){if(n.id){i.unshift(`#${CSS.escape(n.id)}`);break}const r=n.parentElement;if(!r){i.unshift(n.tagName.toLowerCase());break}const s=Array.from(r.children).filter(o=>o.tagName===n.tagName).indexOf(n)+1;i.unshift(`${n.tagName.toLowerCase()}:nth-of-type(${s})`),n=r}return t+i.join(" > ")}function Fe(e,t){return e.getRootNode().querySelector(`#${CSS.escape(t)}`)}function J(e){const t=e.getAttribute("aria-label");if(t!=null&&t.trim())return t.trim();const i=e.getAttribute("aria-labelledby");if(i){const n=i.split(/\s+/).map(a=>{var r,s;return((s=(r=Fe(e,a))==null?void 0:r.textContent)==null?void 0:s.trim())??""}).join(" ").trim();if(n)return n}return(e.textContent??"").trim()}function Ye(e){const t=getComputedStyle(e);if(t.display==="none"||t.visibility==="hidden")return!1;const i=e.getBoundingClientRect();return i.width>0&&i.height>0}function Qe(e,t=new Set){if(t.has(e))return[];t.add(e);const i=[e],n=[];e instanceof Element&&n.push(e),n.push(...Array.from(e.querySelectorAll("*")));for(const a of n)if(a.shadowRoot&&!t.has(a.shadowRoot)&&i.push(...Qe(a.shadowRoot,t)),a.tagName==="IFRAME")try{const r=a.contentDocument;r!=null&&r.body&&!t.has(r)&&i.push(...Qe(r,t))}catch{}return i}function _e(e){const t=e.match(/rgba?\(([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\)/);return t?[Number(t[1]),Number(t[2]),Number(t[3]),t[4]!==void 0?Number(t[4]):1]:null}function Yt([e,t,i]){const[n,a,r]=[e,t,i].map(s=>{const o=s/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)});return .2126*n+.7152*a+.0722*r}function Qt(e,t){const i=Yt(e),n=Yt(t),a=Math.max(i,n),r=Math.min(i,n);return(a+.05)/(r+.05)}function _t(e){let t=e;for(;t;){const i=getComputedStyle(t);if(i.backgroundImage!=="none")return null;const n=_e(i.backgroundColor);if(n&&n[3]>=.99)return[n[0],n[1],n[2]];t=t.parentElement}return[255,255,255]}function ea(e){return e.children.length>0?!1:(e.textContent??"").trim().length>0}const fi=new Set(["alert","alertdialog","application","article","banner","blockquote","button","caption","cell","checkbox","code","columnheader","combobox","complementary","contentinfo","definition","deletion","dialog","directory","document","emphasis","feed","figure","form","generic","grid","gridcell","group","heading","img","insertion","link","list","listbox","listitem","log","main","mark","marquee","math","menu","menubar","menuitem","menuitemcheckbox","menuitemradio","meter","navigation","none","note","option","paragraph","presentation","progressbar","radio","radiogroup","region","row","rowgroup","rowheader","scrollbar","search","searchbox","separator","slider","spinbutton","status","strong","subscript","superscript","switch","tab","table","tablist","tabpanel","term","textbox","time","timer","toolbar","tooltip","tree","treegrid","treeitem"]),ta=new Set(["aria-activedescendant","aria-atomic","aria-autocomplete","aria-busy","aria-checked","aria-colcount","aria-colindex","aria-colspan","aria-controls","aria-current","aria-describedby","aria-details","aria-disabled","aria-dropeffect","aria-errormessage","aria-expanded","aria-flowto","aria-grabbed","aria-haspopup","aria-hidden","aria-invalid","aria-keyshortcuts","aria-label","aria-labelledby","aria-level","aria-live","aria-modal","aria-multiline","aria-multiselectable","aria-orientation","aria-owns","aria-placeholder","aria-posinset","aria-pressed","aria-readonly","aria-relevant","aria-required","aria-roledescription","aria-rowcount","aria-rowindex","aria-rowspan","aria-selected","aria-setsize","aria-sort","aria-valuemax","aria-valuemin","aria-valuenow","aria-valuetext"]),bi={"aria-checked":["true","false","mixed"],"aria-pressed":["true","false","mixed"],"aria-expanded":["true","false"],"aria-selected":["true","false"],"aria-hidden":["true","false"],"aria-disabled":["true","false"],"aria-required":["true","false"],"aria-readonly":["true","false"],"aria-multiline":["true","false"],"aria-multiselectable":["true","false"],"aria-modal":["true","false"],"aria-busy":["true","false"],"aria-atomic":["true","false"],"aria-grabbed":["true","false"],"aria-invalid":["true","false","grammar","spelling"],"aria-live":["off","polite","assertive"],"aria-orientation":["horizontal","vertical"],"aria-haspopup":["false","true","menu","listbox","tree","grid","dialog"],"aria-current":["page","step","location","date","time","true","false"],"aria-autocomplete":["inline","list","both","none"],"aria-sort":["none","ascending","descending","other"]},aa={checkbox:["aria-checked","aria-required","aria-readonly"],radio:["aria-checked","aria-required"],switch:["aria-checked"],button:["aria-expanded","aria-pressed"],combobox:["aria-expanded","aria-autocomplete","aria-required","aria-readonly","aria-activedescendant"],listbox:["aria-multiselectable","aria-required","aria-activedescendant","aria-orientation"],option:["aria-selected","aria-checked","aria-posinset","aria-setsize"],tab:["aria-selected"],tabpanel:[],menuitem:["aria-expanded"],menuitemcheckbox:["aria-checked"],menuitemradio:["aria-checked"],slider:["aria-valuemax","aria-valuemin","aria-valuenow","aria-valuetext","aria-orientation","aria-readonly"],spinbutton:["aria-valuemax","aria-valuemin","aria-valuenow","aria-valuetext","aria-required","aria-readonly"],progressbar:["aria-valuemax","aria-valuemin","aria-valuenow","aria-valuetext"],meter:["aria-valuemax","aria-valuemin","aria-valuenow","aria-valuetext"],textbox:["aria-multiline","aria-required","aria-readonly","aria-placeholder","aria-activedescendant","aria-autocomplete"],searchbox:["aria-multiline","aria-required","aria-readonly","aria-placeholder","aria-activedescendant","aria-autocomplete"],grid:["aria-multiselectable","aria-readonly","aria-colcount","aria-rowcount","aria-activedescendant"],gridcell:["aria-selected","aria-readonly","aria-required","aria-colindex","aria-rowindex","aria-colspan","aria-rowspan","aria-expanded"],row:["aria-selected","aria-level","aria-rowindex","aria-posinset","aria-setsize","aria-expanded"],heading:["aria-level"],tree:["aria-multiselectable","aria-required","aria-activedescendant"],treeitem:["aria-selected","aria-checked","aria-expanded","aria-level","aria-posinset","aria-setsize"],dialog:["aria-modal"],alertdialog:["aria-modal"],region:[],article:[],feed:["aria-busy","aria-activedescendant"],separator:["aria-valuemax","aria-valuemin","aria-valuenow","aria-orientation"],scrollbar:["aria-valuemax","aria-valuemin","aria-valuenow","aria-orientation","aria-controls"]},na=new Set(["aria-label","aria-labelledby","aria-describedby","aria-details","aria-hidden","aria-disabled","aria-live","aria-atomic","aria-relevant","aria-busy","aria-controls","aria-owns","aria-flowto","aria-keyshortcuts","aria-roledescription","aria-current","aria-errormessage","aria-haspopup","aria-invalid","aria-dropeffect","aria-grabbed"]),qe='header, [role="banner"], nav, [role="navigation"], main, [role="main"], aside, [role="complementary"], footer, [role="contentinfo"], form[aria-label], form[aria-labelledby], [role="form"], search, [role="search"], section[aria-label], section[aria-labelledby], [role="region"]',et='a[href], button, input:not([type="hidden"]), select, textarea, [role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"], [role="combobox"], [role="slider"], [role="spinbutton"], [role="textbox"], [role="searchbox"]',ia={checkbox:["aria-checked"],switch:["aria-checked"],radio:["aria-checked"],combobox:["aria-expanded"],slider:["aria-valuenow"],spinbutton:["aria-valuenow"]},oa={list:["listitem"],listbox:["option"],tablist:["tab"],menu:["menuitem","menuitemcheckbox","menuitemradio"],menubar:["menuitem","menuitemcheckbox","menuitemradio"],radiogroup:["radio"],tree:["treeitem","group"],grid:["row","rowgroup"],treegrid:["row","rowgroup"],row:["cell","gridcell","columnheader","rowheader"]},ra={listitem:["list"],option:["listbox"],tab:["tablist"],menuitem:["menu","menubar"],menuitemcheckbox:["menu","menubar"],menuitemradio:["menu","menubar"],radio:["radiogroup"],treeitem:["tree","group"],row:["grid","treegrid","rowgroup","table"],gridcell:["row"],columnheader:["row"],rowheader:["row"]};function vi(){try{for(const e of Array.from(document.styleSheets)){let t;try{t=e.cssRules}catch{continue}for(const i of Array.from(t))if(i instanceof CSSMediaRule&&/prefers-reduced-motion/i.test(i.media.mediaText))return!0}}catch{}return!1}const tt=[{id:"img-alt",scope:"static",help:"Images must have alternate text",description:"Screen readers can't describe an image with no alt text — visitors relying on one hear nothing where the image is.",wcag:"WCAG 2.1 — 1.1.1 Non-text Content",impact:"critical",category:"names-labels",level:"A",tags:["wcag2a","wcag111"],profiles:[],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("img"));for(const n of i){const a=n.hasAttribute("alt"),r=n.getAttribute("role")==="presentation"||n.getAttribute("aria-hidden")==="true";!a&&!r&&t({html:h(n),target:m(n),fix:'Add an alt attribute describing the image, e.g. alt="A dog catching a frisbee in a park". If the image is purely decorative, use alt="" instead so screen readers skip it.'})}return i.length},passReason:e=>`All ${e} image${e===1?"":"s"} on the page have alt text (or are marked decorative).`,notApplicableReason:"No images found on this page."},{id:"image-redundant-alt",scope:"static",help:"Image alt text should not repeat adjacent text",description:`When an image's alt text just repeats the visible text right next to it (e.g. a logo linking home with alt="Company logo" beside the visible words "Company logo"), a screen reader announces the same thing twice.`,wcag:"WCAG 2.1 — 1.1.1 Non-text Content (best practice)",impact:"minor",category:"names-labels",level:"A",tags:["best-practice"],profiles:[],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("img[alt]")).filter(n=>{var a;return(a=n.getAttribute("alt"))==null?void 0:a.trim()});for(const n of i){const a=n.getAttribute("alt").trim().toLowerCase(),r=n.parentElement,s=r?Array.from(r.childNodes).filter(o=>o.nodeType===Node.TEXT_NODE||o.nodeType===Node.ELEMENT_NODE&&o!==n).map(o=>o.textContent??"").join(" ").trim().toLowerCase():"";a.length>0&&s.includes(a)&&t({html:h(n),target:m(n),fix:'Either remove the redundant alt text (use alt="" since the adjacent visible text already conveys it) or remove the duplicate visible text.'})}return i.length},passReason:e=>`None of the ${e} image${e===1?"":"s"} with alt text repeat their adjacent visible text.`,notApplicableReason:"No images with alt text found on this page."},{id:"input-label",scope:"static",help:"Form fields must have a label",description:`A field with no associated label announces only as its input type ("edit text") — visitors using a screen reader can't tell what to enter.`,wcag:"WCAG 2.1 — 1.3.1 Info and Relationships, 4.1.2 Name, Role, Value",impact:"critical",category:"names-labels",level:"A",tags:["wcag2a","wcag412","wcag131"],profiles:[],run({container:e,push:t}){var i;const n=Array.from(e.querySelectorAll("input, select, textarea")).filter(a=>a.type!=="hidden"&&a.type!=="submit"&&a.type!=="button");for(const a of n){const r=a.getAttribute("id"),s=r&&e.querySelector(`label[for="${CSS.escape(r)}"]`),o=a.closest("label"),d=(i=a.getAttribute("aria-label"))==null?void 0:i.trim(),l=a.getAttribute("aria-labelledby");!s&&!o&&!d&&!l&&t({html:h(a),target:m(a),fix:`Add a <label for="..."> pointing at this field's id, wrap the field in a <label>, or add an aria-label/aria-labelledby attribute directly on it.`})}return n.length},passReason:e=>`All ${e} form field${e===1?"":"s"} have an associated label.`,notApplicableReason:"No form fields found on this page."},{id:"link-name",scope:"static",help:"Links must have discernible text",description:`A link with no text (and no accessible name from aria-label or an inner image's alt) announces as just "link" — visitors can't tell where it goes.`,wcag:"WCAG 2.1 — 2.4.4 Link Purpose, 4.1.2 Name, Role, Value",impact:"serious",category:"names-labels",level:"A",tags:["wcag2a","wcag244","wcag412"],profiles:[],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("a[href]"));for(const n of i){const a=Array.from(n.querySelectorAll("img")).some(r=>{var s;return(s=r.getAttribute("alt"))==null?void 0:s.trim()});!J(n)&&!a&&t({html:h(n),target:m(n),fix:"Add visible link text, an aria-label describing the destination, or (if the link wraps only an image) an alt attribute on that image."})}return i.length},passReason:e=>`All ${e} link${e===1?"":"s"} have discernible text.`,notApplicableReason:"No links found on this page."},{id:"button-name",scope:"static",help:"Buttons must have discernible text",description:`A button with no text and no aria-label announces as just "button" — visitors can't tell what it does.`,wcag:"WCAG 2.1 — 4.1.2 Name, Role, Value",impact:"serious",category:"names-labels",level:"A",tags:["wcag2a","wcag412"],profiles:[],run({container:e,push:t}){const i=Array.from(e.querySelectorAll('button, [role="button"]'));for(const n of i)J(n)||t({html:h(n),target:m(n),fix:'Add visible text inside the button, or an aria-label describing what it does (e.g. aria-label="Close dialog" for an icon-only close button).'});return i.length},passReason:e=>`All ${e} button${e===1?"":"s"} have discernible text.`,notApplicableReason:"No buttons found on this page."},{id:"iframe-title",scope:"static",help:"iframes must have a title",description:'Screen readers announce an iframe by its title so visitors know what the embedded content is before entering it — with none, it announces as just "iframe".',wcag:"WCAG 2.1 — 4.1.2 Name, Role, Value",impact:"moderate",category:"names-labels",level:"A",tags:["wcag2a","wcag412"],profiles:[],run({container:e,push:t}){var i;const n=Array.from(e.querySelectorAll("iframe"));for(const a of n)(i=a.getAttribute("title"))!=null&&i.trim()||t({html:h(a),target:m(a),fix:'Add a title attribute describing the embedded content, e.g. title="YouTube video: product demo".'});return n.length},passReason:e=>`All ${e} iframe${e===1?"":"s"} have a title.`,notApplicableReason:"No iframes found on this page."},{id:"document-lang",documentScope:!0,scope:"static",help:"The page must have a lang attribute",description:"Without a lang attribute, screen readers guess the page's language and often mispronounce every word.",wcag:"WCAG 2.1 — 3.1.1 Language of Page",impact:"serious",category:"language",level:"A",tags:["wcag2a","wcag311"],profiles:[],run({push:e}){var t;const i=document.documentElement;return(t=i.getAttribute("lang"))!=null&&t.trim()||e({html:h(i,60),target:"html",fix:'Add a lang attribute to the <html> tag, e.g. <html lang="en">.'}),1},passReason:()=>`The <html> tag declares lang="${document.documentElement.getAttribute("lang")}".`,notApplicableReason:"No document to check."},{id:"html-lang-valid",documentScope:!0,scope:"static",help:"The lang attribute value must be a real language code",description:`A lang attribute that's present but not a valid BCP-47 language code (e.g. lang="xyz") passes a simple presence check but still doesn't tell assistive tech the actual language.`,wcag:"WCAG 2.1 — 3.1.1 Language of Page",impact:"serious",category:"language",level:"A",tags:["wcag2a","wcag311"],profiles:[],run({push:e}){var t;const i=(t=document.documentElement.getAttribute("lang"))==null?void 0:t.trim();if(i)try{const n=Intl.getCanonicalLocales;n(i).length===0&&e({html:h(document.documentElement,60),target:"html",fix:`"${i}" isn't a recognized language code — use a valid BCP-47 code like "en", "en-US", or "es".`})}catch{e({html:h(document.documentElement,60),target:"html",fix:`"${i}" isn't a recognized language code — use a valid BCP-47 code like "en", "en-US", or "es".`})}return i?1:0},passReason:()=>`"${document.documentElement.getAttribute("lang")}" is a valid language code.`,notApplicableReason:'No lang attribute is set (see the separate "page must have a lang attribute" check).'},{id:"document-title",documentScope:!0,scope:"static",help:"The page must have a title",description:"The <title> is usually the first thing a screen reader announces on page load, and it's what shows in browser tabs/history — an empty one leaves visitors with no idea where they are.",wcag:"WCAG 2.1 — 2.4.2 Page Titled",impact:"moderate",category:"navigation",level:"A",tags:["wcag2a","wcag242"],profiles:[],run({push:e}){return document.title.trim()||e({html:"<title></title>",target:"title",fix:"Add a descriptive <title> to the page's <head>, e.g. <title>Contact Us — Acme Inc.</title>."}),1},passReason:()=>`The page title is "${document.title}".`,notApplicableReason:"No document to check."},{id:"page-has-heading-one",scope:"static",help:"The page should have a top-level heading",description:"A page with no <h1> has no clear entry point for screen-reader users navigating by heading — one of the most common structural misses.",wcag:"WCAG 2.1 — 1.3.1 Info and Relationships (best practice)",impact:"moderate",category:"navigation",level:"A",tags:["best-practice"],profiles:["dyslexia"],run({container:e,push:t}){return e.querySelector("h1")||t({html:Ze(e,60),target:"body",fix:"Add a single <h1> describing the main content of this page."}),1},passReason:()=>"The page has at least one <h1>.",notApplicableReason:"No document to check."},{id:"heading-order",scope:"static",help:"Heading levels should not skip",description:"Jumping from an h2 straight to an h4 (skipping h3) breaks the outline visitors using a screen reader's heading navigation rely on to understand page structure.",wcag:"WCAG 2.1 — 1.3.1 Info and Relationships",impact:"moderate",category:"navigation",level:"A",tags:["best-practice","wcag131"],profiles:["dyslexia"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("h1, h2, h3, h4, h5, h6"));let n=0;for(const a of i){const r=Number(a.tagName[1]);n>0&&r>n+1&&t({html:h(a),target:m(a),fix:`This is an h${r} directly after an h${n} — add an h${n+1} in between, or change this heading's level, so the outline doesn't skip a step.`}),n=r}return i.length},passReason:e=>`The ${e} heading${e===1?"":"s"} on this page step down in order with no skipped levels.`,notApplicableReason:"No headings found on this page."},{id:"empty-heading",scope:"static",help:"Headings must not be empty",description:"An empty heading is announced as a blank stop in a screen reader's heading list, with no information about what section follows.",wcag:"WCAG 2.1 — 1.3.1 Info and Relationships, 2.4.6 Headings and Labels",impact:"minor",category:"navigation",level:"AA",tags:["wcag2aa","wcag246"],profiles:["dyslexia"],run({container:e,push:t}){var i;const n=Array.from(e.querySelectorAll("h1, h2, h3, h4, h5, h6"));for(const a of n)(i=a.textContent)!=null&&i.trim()||t({html:h(a),target:m(a),fix:"Add text describing the section this heading introduces, or remove the empty heading tag if it's not needed."});return n.length},passReason:e=>`All ${e} heading${e===1?"":"s"} have text.`,notApplicableReason:"No headings found on this page."},{id:"bypass-blocks",scope:"static",help:"The page should offer a way to skip repeated content",description:"Without a skip link or landmark structure, a keyboard user has to tab through the entire header/nav on every single page before reaching the main content.",wcag:"WCAG 2.1 — 2.4.1 Bypass Blocks",impact:"moderate",category:"navigation",level:"A",tags:["wcag2a","wcag241"],profiles:["motor","adhd"],run({container:e,push:t}){const i=!!e.querySelector('main, [role="main"]'),n=!!e.querySelector('a[href^="#main"], a[href^="#content"], [class*="skip-link" i], [class*="skip-to" i]');return!i&&!n&&t({html:Ze(e,60),target:"body",fix:'Add a <main> landmark around the primary content, or add a "Skip to content" link as the first focusable element on the page.'}),1},passReason:()=>"The page has a <main> landmark or a skip link.",notApplicableReason:"No document to check."},{id:"positive-tabindex",scope:"static",help:"tabindex values greater than 0 should be avoided",description:"A positive tabindex forces this element earlier in tab order than the page's natural reading order, which is confusing for keyboard users and rarely intentional.",wcag:"WCAG 2.1 — 2.4.3 Focus Order",impact:"moderate",category:"navigation",level:"A",tags:["best-practice","wcag243"],profiles:["motor"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("[tabindex]"));for(const n of i){const a=Number(n.getAttribute("tabindex"));Number.isFinite(a)&&a>0&&t({html:h(n),target:m(n),fix:`tabindex="${a}" forces an out-of-order tab stop — use tabindex="0" (natural order) or restructure the markup instead.`})}return i.length},passReason:e=>`All ${e} tabindex attribute${e===1?"":"s"} on this page are 0 or negative.`,notApplicableReason:"No tabindex attributes found on this page."},{id:"focus-outline-removed",scope:"static",help:"Focus outline should not be disabled inline",description:"An inline style that turns off the focus outline (outline: none/0) with nothing visible replacing it leaves keyboard users with no way to see which element is focused.",wcag:"WCAG 2.1 — 2.4.7 Focus Visible",impact:"serious",category:"navigation",level:"AA",tags:["wcag2aa","wcag247"],profiles:["motor","low-vision"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("a[href], button, input, select, textarea, [tabindex]")),n=i.filter(a=>/outline\s*:\s*(none|0)/i.test(a.getAttribute("style")??""));for(const a of n)t({html:h(a),target:m(a),fix:"Remove the inline outline:none/0, or replace it with another clearly visible focus style (e.g. a box-shadow or border change) applied via :focus-visible."});return i.length},passReason:e=>`None of the ${e} focusable element${e===1?"":"s"} disable their focus outline via inline style.`,notApplicableReason:"No focusable elements found on this page."},{id:"duplicate-id",scope:"static",help:"id attributes must be unique",description:"Duplicate ids break aria-labelledby/aria-describedby references and <label for> associations, since only the first match resolves.",wcag:"WCAG 2.1 — 4.1.1 Parsing",impact:"moderate",category:"best-practices",level:"A",tags:["wcag2a","wcag411"],profiles:[],run({container:e,push:t}){const i=new Map,n=Array.from(e.querySelectorAll("[id]"));for(const a of n){const r=a.id;i.has(r)?t({html:h(a),target:m(a),fix:`The id "${r}" is used more than once on this page — give each element a unique id.`}):i.set(r,a)}return n.length},passReason:e=>`All ${e} id attribute${e===1?"":"s"} on this page are unique.`,notApplicableReason:"No id attributes found on this page."},{id:"aria-hidden-focusable",scope:"static",help:"aria-hidden elements must not contain focusable content",description:`aria-hidden="true" removes an element from the accessibility tree, but a keyboard user can still Tab into a focusable descendant — landing on something a screen reader was told doesn't exist.`,wcag:"WCAG 2.1 — 4.1.2 Name, Role, Value",impact:"serious",category:"aria",level:"A",tags:["wcag2a","wcag412"],profiles:["motor"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll('[aria-hidden="true"]')),n="a[href], button, input, select, textarea, [tabindex]";for(const a of i)(a.matches(n)||a.querySelector(n))&&t({html:h(a),target:m(a),fix:`Remove aria-hidden from this element, or add tabindex="-1" (and disable any inputs) on every focusable element inside it so keyboard users can't reach hidden content.`});return i.length},passReason:e=>`None of the ${e} aria-hidden element${e===1?"":"s"} on this page trap focusable content.`,notApplicableReason:"No aria-hidden elements found on this page."},{id:"aria-valid-reference",scope:"static",help:"ARIA id references must point to a real element",description:"aria-labelledby/aria-describedby/aria-controls/aria-owns pointing at an id that doesn't exist silently fails — assistive tech gets nothing instead of the intended label or relationship.",wcag:"WCAG 2.1 — 4.1.2 Name, Role, Value",impact:"serious",category:"aria",level:"A",tags:["wcag2a","wcag412"],profiles:[],run({container:e,push:t}){const i=["aria-labelledby","aria-describedby","aria-controls","aria-owns","aria-activedescendant"],n=Array.from(e.querySelectorAll(i.map(a=>`[${a}]`).join(", ")));for(const a of n)for(const r of i){const s=a.getAttribute(r);if(!s)continue;const o=s.split(/\s+/).filter(d=>d&&!Fe(a,d));if(o.length>0){t({html:h(a),target:m(a),fix:`${r}="${s}" references id${o.length===1?"":"s"} "${o.join(", ")}" which don't exist on the page — fix the id, or add the missing element.`});break}}return n.length},passReason:e=>`All ${e} ARIA id reference${e===1?"":"s"} on this page resolve to a real element.`,notApplicableReason:"No aria-labelledby/describedby/controls/owns/activedescendant attributes found on this page."},{id:"color-contrast",scope:"needs-layout",help:"Text must have sufficient contrast against its background",description:"Low-contrast text is the single most common accessibility failure on the web (present on over 80% of home pages per WebAIM's annual scan) — it's unreadable for visitors with low vision and hard to read for everyone in bright light.",wcag:"WCAG 2.1 — 1.4.3 Contrast (Minimum)",impact:"critical",category:"contrast",level:"AA",tags:["wcag2aa","wcag143"],profiles:["low-vision","colorblind"],run({container:e,push:t,pushIncomplete:i}){const n=Array.from(e.querySelectorAll("*")).filter(r=>ea(r)&&Ye(r));let a=0;for(const r of n){const s=getComputedStyle(r),o=_e(s.color);if(!o)continue;const d=_t(r);if(!d){i({html:h(r),target:m(r),fix:"This text sits on a background image, so contrast can't be measured automatically — check it manually against the image behind it, or add a solid background-color fallback the text can be measured against."});continue}a++;const l=parseFloat(s.fontSize),p=Number(s.fontWeight)||(s.fontWeight==="bold"?700:400),g=l>=24||l>=18.66&&p>=700,f=g?3:4.5,b=Qt([o[0],o[1],o[2]],d);b<f&&t({html:h(r),target:m(r),fix:`Contrast ratio is ${b.toFixed(2)}:1, below the required ${f}:1 for ${g?"large":"normal-size"} text — darken the text color, lighten the background, or both, until the ratio clears ${f}:1.`})}return a},passReason:e=>`All ${e} checked text element${e===1?"":"s"} meet the required contrast ratio. (Elements with a background image behind them can't be automatically measured — see the incomplete/needs-review section if any were found.)`,notApplicableReason:"No text elements with a checkable (non-image) background were found on this page."},{id:"target-size",scope:"needs-layout",help:"Touch targets should be at least 24x24 CSS pixels",description:"A tap target smaller than 24x24px is hard to hit accurately for visitors with limited fine motor control, especially on touchscreens.",wcag:"WCAG 2.2 — 2.5.8 Target Size (Minimum)",impact:"moderate",category:"sizing",level:"AA",tags:["wcag22aa","wcag258"],profiles:["motor"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll('a[href], button, input:not([type="hidden"]), select, [role="button"]')).filter(n=>Ye(n)&&getComputedStyle(n).display!=="inline");for(const n of i){const a=n.getBoundingClientRect();a.width>0&&a.height>0&&(a.width<24||a.height<24)&&t({html:h(n),target:m(n),fix:`This target is ${Math.round(a.width)}x${Math.round(a.height)}px — increase padding or min-width/min-height until it's at least 24x24px, or ensure adequate spacing from neighboring targets.`})}return i.length},passReason:e=>`All ${e} checked touch target${e===1?"":"s"} are at least 24x24px. (Inline text links are exempt per WCAG 2.5.8.)`,notApplicableReason:"No non-inline interactive elements found on this page."},{id:"text-spacing-override",scope:"static",help:"Text spacing should not be locked with !important",description:"Some visitors apply a custom stylesheet to increase line-height/letter-spacing/word-spacing for readability — an inline !important on those properties blocks that override entirely.",wcag:"WCAG 2.1 — 1.4.12 Text Spacing",impact:"minor",category:"sizing",level:"AA",tags:["wcag2aa","wcag1412"],profiles:["dyslexia","low-vision"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("[style]")),n=i.filter(a=>/(line-height|letter-spacing|word-spacing)\s*:[^;]+!important/i.test(a.getAttribute("style")??""));for(const a of n)t({html:h(a),target:m(a),fix:"Remove !important from the inline line-height/letter-spacing/word-spacing declaration so a visitor's own stylesheet (or AccessPath's own spacing controls) can still override it."});return i.length},passReason:e=>`None of the ${e} element${e===1?"":"s"} with inline styles lock text spacing with !important.`,notApplicableReason:"No elements with inline styles found on this page."},{id:"banned-elements",scope:"static",help:"Deprecated blinking/scrolling elements should not be used",description:"<blink> and <marquee> force distracting, uncontrollable motion that can't be paused — both are obsolete and actively harmful for visitors with attention or vestibular conditions.",wcag:"WCAG 2.1 — 2.2.2 Pause, Stop, Hide",impact:"moderate",category:"best-practices",level:"A",tags:["wcag2a","wcag222"],profiles:["seizure","adhd"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("blink, marquee"));for(const n of i)t({html:h(n),target:m(n),fix:`Replace this <${n.tagName.toLowerCase()}> with normal markup and, if animation is wanted, a CSS animation that respects prefers-reduced-motion.`});return 1},passReason:()=>"No <blink> or <marquee> elements found.",notApplicableReason:"No document to check."},{id:"meta-refresh",documentScope:!0,scope:"static",help:"The page should not auto-refresh with a fixed delay",description:'A timed <meta http-equiv="refresh"> redirect can fire before a visitor using a screen reader or extra reading time has finished the page, with no way to stop or extend it.',wcag:"WCAG 2.1 — 2.2.1 Timing Adjustable, 2.2.4 Interruptions",impact:"serious",category:"best-practices",level:"A",tags:["wcag2a","wcag221"],profiles:["seizure","adhd"],run({push:e}){const t=document.querySelector('meta[http-equiv="refresh" i]'),i=(t==null?void 0:t.getAttribute("content"))??"",n=parseFloat(i);return t&&Number.isFinite(n)&&n>0&&e({html:h(t,100),target:'meta[http-equiv="refresh"]',fix:"Remove the timed refresh, or replace it with a mechanism the visitor can pause/extend/turn off themselves."}),1},passReason:()=>"No timed meta-refresh redirect found.",notApplicableReason:"No document to check."},{id:"meta-viewport",documentScope:!0,scope:"static",help:"The viewport should allow zooming to at least 200%",description:"user-scalable=no or a low maximum-scale in the viewport meta tag blocks visitors with low vision from zooming in, which WCAG requires be possible up to 200%.",wcag:"WCAG 2.1 — 1.4.4 Resize Text",impact:"serious",category:"sizing",level:"AA",tags:["wcag2aa","wcag144"],profiles:["low-vision"],run({push:e}){const t=document.querySelector('meta[name="viewport" i]'),i=(t==null?void 0:t.getAttribute("content"))??"",n=/user-scalable\s*=\s*no/i.test(i),a=i.match(/maximum-scale\s*=\s*([\d.]+)/i),r=a?parseFloat(a[1]):null;return t&&(n||r!==null&&r<2)&&e({html:h(t,100),target:'meta[name="viewport"]',fix:"Remove user-scalable=no and any maximum-scale below 2 from the viewport meta tag so visitors can zoom to at least 200%."}),1},passReason:()=>"The viewport meta tag allows zooming to at least 200% (or sets no restriction).",notApplicableReason:"No viewport meta tag found."},{id:"autocomplete-valid",scope:"static",help:"autocomplete values should be recognized tokens",description:'A misspelled or made-up autocomplete value (e.g. autocomplete="fullname") silently does nothing — browsers and assistive tech only act on the standard token list.',wcag:"WCAG 2.1 — 1.3.5 Identify Input Purpose",impact:"minor",category:"best-practices",level:"AA",tags:["wcag2aa","wcag135"],profiles:["motor"],run({container:e,push:t}){const i=new Set(["on","off","name","honorific-prefix","given-name","additional-name","family-name","honorific-suffix","nickname","email","username","new-password","current-password","one-time-code","organization-title","organization","street-address","address-line1","address-line2","address-line3","address-level4","address-level3","address-level2","address-level1","country","country-name","postal-code","cc-name","cc-given-name","cc-additional-name","cc-family-name","cc-number","cc-exp","cc-exp-month","cc-exp-year","cc-csc","cc-type","transaction-currency","transaction-amount","language","bday","bday-day","bday-month","bday-year","sex","tel","tel-country-code","tel-national","tel-area-code","tel-local","tel-extension","url","photo"]),n=Array.from(e.querySelectorAll("[autocomplete]"));for(const a of n){const r=a.getAttribute("autocomplete").trim().toLowerCase(),s=r.split(/\s+/),o=s[s.length-1];i.has(o)||t({html:h(a),target:m(a),fix:`autocomplete="${r}" isn't a recognized token — use one from the WHATWG autofill field list, e.g. "email", "given-name", "street-address".`})}return n.length},passReason:e=>`All ${e} autocomplete attribute${e===1?"":"s"} use a recognized token.`,notApplicableReason:"No autocomplete attributes found on this page."},{id:"color-contrast-enhanced",scope:"needs-layout",help:"Text should meet AAA enhanced contrast where possible",description:"WCAG's enhanced (AAA) contrast threshold — 7:1 for normal text, 4.5:1 for large text — goes beyond the AA minimum and helps visitors with more significant low vision.",wcag:"WCAG 2.1 — 1.4.6 Contrast (Enhanced)",impact:"minor",category:"contrast",level:"AAA",tags:["wcag2aaa","wcag146"],profiles:["low-vision","colorblind"],run({container:e,push:t,pushIncomplete:i}){const n=Array.from(e.querySelectorAll("*")).filter(r=>ea(r)&&Ye(r));let a=0;for(const r of n){const s=getComputedStyle(r),o=_e(s.color);if(!o)continue;const d=_t(r);if(!d){i({html:h(r),target:m(r),fix:"This text sits on a background image, so contrast can't be measured automatically — check it manually against the image behind it."});continue}a++;const l=parseFloat(s.fontSize),p=Number(s.fontWeight)||(s.fontWeight==="bold"?700:400),g=l>=24||l>=18.66&&p>=700,f=g?4.5:7,b=Qt([o[0],o[1],o[2]],d);b<f&&t({html:h(r),target:m(r),fix:`Contrast ratio is ${b.toFixed(2)}:1, below the AAA-enhanced ${f}:1 for ${g?"large":"normal-size"} text. This is a stretch goal beyond the AA minimum, not required for standard compliance.`})}return a},passReason:e=>`All ${e} checked text element${e===1?"":"s"} meet the AAA enhanced contrast ratio.`,notApplicableReason:"No text elements with a checkable (non-image) background were found on this page."},{id:"identical-links-same-purpose",scope:"static",help:"Links with the same name should lead to the same place",description:'Two different links sharing identical accessible text (e.g. two "Read more" links) but pointing at different destinations forces a screen-reader user navigating by link name to guess which is which.',wcag:"WCAG 2.1 — 2.4.9 Link Purpose (Link Only)",impact:"minor",category:"names-labels",level:"AAA",tags:["wcag2aaa","wcag249"],profiles:["adhd"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("a[href]")),n=new Map;for(const r of i){const s=J(r).trim().toLowerCase();if(!s)continue;const o=r.getAttribute("href")??"";n.has(s)||n.set(s,new Set),n.get(s).add(o)}const a=new Set;for(const[r,s]of n)s.size>1&&a.add(r);for(const r of i){const s=J(r).trim().toLowerCase();a.has(s)&&t({html:h(r),target:m(r),fix:`Multiple links share the text "${s}" but point at different destinations — give each a more specific accessible name (e.g. "Read more about pricing"), or make them point to the same place.`})}return i.length},passReason:e=>`None of the ${e} link${e===1?"":"s"} share identical text while pointing at different destinations.`,notApplicableReason:"No links found on this page."},{id:"aria-hidden-body",documentScope:!0,scope:"static",help:'aria-hidden="true" must not be present on the document body',description:"aria-hidden on <body> would hide the entire page from assistive technology — almost always a mistake, typically left over from a modal library that forgot to clean up.",wcag:"WCAG 2.1 — 4.1.2 Name, Role, Value",impact:"critical",category:"aria",level:"A",tags:["wcag2a","wcag412"],profiles:[],run({push:e}){const t=document.body;return(t==null?void 0:t.getAttribute("aria-hidden"))==="true"&&e({html:h(t,60),target:"body",fix:'Remove aria-hidden="true" from <body> — this hides the entire page from screen readers.'}),1},passReason:()=>'aria-hidden="true" is not present on <body>.',notApplicableReason:"No document to check."},{id:"aria-valid-attr",scope:"static",help:"Attributes starting with aria- must be real ARIA attributes",description:"A misspelled ARIA attribute (e.g. aria-lable instead of aria-label) is silently ignored by browsers and assistive tech — it looks right in the markup but does nothing.",wcag:"WCAG 2.1 — 4.1.2 Name, Role, Value",impact:"serious",category:"aria",level:"A",tags:["wcag2a","wcag412"],profiles:[],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("*"));let n=0;for(const a of i)for(const r of Array.from(a.attributes))r.name.startsWith("aria-")&&(n++,ta.has(r.name)||t({html:h(a),target:m(a),fix:`"${r.name}" isn't a recognized ARIA attribute — check for a typo (e.g. aria-label, not aria-lable).`}));return n},passReason:e=>`All ${e} aria-* attribute${e===1?"":"s"} on this page are recognized ARIA attributes.`,notApplicableReason:"No aria-* attributes found on this page."},{id:"aria-valid-attr-value",scope:"static",help:"ARIA attributes must have valid values",description:'Boolean/enum ARIA attributes like aria-checked or aria-live only work with a specific set of values — an unrecognized value (e.g. aria-checked="yes") is treated as invalid and ignored.',wcag:"WCAG 2.1 — 4.1.2 Name, Role, Value",impact:"serious",category:"aria",level:"A",tags:["wcag2a","wcag412"],profiles:[],run({container:e,push:t}){let i=0;for(const[n,a]of Object.entries(bi)){const r=Array.from(e.querySelectorAll(`[${n}]`));for(const s of r){i++;const o=s.getAttribute(n).trim().toLowerCase();a.includes(o)||t({html:h(s),target:m(s),fix:`${n}="${o}" isn't valid — use one of: ${a.join(", ")}.`})}}return i},passReason:e=>`All ${e} checked ARIA attribute value${e===1?"":"s"} are valid.`,notApplicableReason:"No value-checkable ARIA attributes (aria-checked, aria-live, aria-current, etc.) found on this page."},{id:"aria-allowed-attr",scope:"static",help:"ARIA attributes must be supported by the element's role",description:"An ARIA state/property that the element's role doesn't support (e.g. aria-checked on a plain button) is ignored by assistive tech — it looks meaningful in the markup but does nothing.",wcag:"WCAG 2.1 — 4.1.2 Name, Role, Value",impact:"moderate",category:"aria",level:"A",tags:["wcag2a","wcag412"],profiles:[],run({container:e,push:t}){const i=Object.keys(aa),n=Array.from(e.querySelectorAll(i.map(a=>`[role="${a}"]`).join(", ")));for(const a of n){const r=a.getAttribute("role"),s=new Set([...na,...aa[r]??[]]),o=Array.from(a.attributes).map(d=>d.name).filter(d=>d.startsWith("aria-")&&ta.has(d)&&!s.has(d));o.length>0&&t({html:h(a),target:m(a),fix:`role="${r}" doesn't support ${o.join(", ")} — remove ${o.length===1?"it":"them"}, or use a role that does.`})}return n.length},passReason:e=>`All ${e} checked element${e===1?"":"s"} only use ARIA attributes their role supports.`,notApplicableReason:"No elements with a checkable ARIA role were found on this page."},{id:"aria-allowed-role",scope:"static",help:"role values must be valid ARIA roles",description:'A misspelled or made-up role attribute (e.g. role="buton") is not a recognized ARIA role, so the element falls back to no semantic role at all.',wcag:"WCAG 2.1 — 4.1.2 Name, Role, Value (best practice)",impact:"moderate",category:"aria",level:"A",tags:["best-practice","wcag412"],profiles:[],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("[role]"));for(const n of i){const a=(n.getAttribute("role")??"").trim().split(/\s+/)[0].toLowerCase();a&&!fi.has(a)&&t({html:h(n),target:m(n),fix:`role="${a}" isn't a recognized ARIA role — check for a typo, or remove it if it's not needed.`})}return i.length},passReason:e=>`All ${e} role attribute${e===1?"":"s"} on this page use a recognized ARIA role.`,notApplicableReason:"No role attributes found on this page."},{id:"aria-prohibited-attr",scope:"static",help:"aria-label/aria-labelledby/aria-describedby must not be used on presentational elements",description:'role="presentation"/"none" tells assistive tech this element carries no semantic meaning — adding an accessible-name attribute on top of that is contradictory and gets dropped.',wcag:"WCAG 2.1 — 4.1.2 Name, Role, Value (best practice)",impact:"minor",category:"aria",level:"A",tags:["best-practice","wcag412"],profiles:[],run({container:e,push:t}){const i=Array.from(e.querySelectorAll('[role="presentation"], [role="none"]'));for(const n of i){const a=["aria-label","aria-labelledby","aria-describedby"].filter(r=>n.hasAttribute(r));a.length>0&&t({html:h(n),target:m(n),fix:`role="${n.getAttribute("role")}" conflicts with ${a.join(", ")} — remove the naming attribute${a.length===1?"":"s"}, or remove the presentational role if this element does carry meaning.`})}return i.length},passReason:e=>`None of the ${e} presentational element${e===1?"":"s"} also carry a naming attribute.`,notApplicableReason:'No role="presentation"/"none" elements found on this page.'},{id:"landmark-one-main",scope:"static",help:"The document should have exactly one main landmark",description:'A <main>/[role="main"] landmark tells assistive tech where the primary content starts — having none (or more than one) removes that single clear jump-to-content target.',wcag:"WCAG 2.1 — 1.3.1 Info and Relationships (best practice)",impact:"moderate",category:"navigation",level:"A",tags:["best-practice"],profiles:["motor","adhd"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll('main, [role="main"]'));return i.length!==1&&t({html:Ze(e,60),target:"body",fix:i.length===0?"Add a single <main> element wrapping the primary content.":`There are ${i.length} main landmarks — keep only one.`}),1},passReason:()=>"The document has exactly one main landmark.",notApplicableReason:"No document to check."},{id:"landmark-no-duplicate-main",scope:"static",help:"The document should have at most one main landmark",description:`Multiple <main>/[role="main"] elements confuse assistive tech's "jump to main content" navigation — it should point at exactly one place.`,wcag:"WCAG 2.1 — 1.3.1 Info and Relationships (best practice)",impact:"moderate",category:"navigation",level:"A",tags:["best-practice"],profiles:["motor","adhd"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll('main, [role="main"]'));if(i.length>1)for(const n of i)t({html:h(n),target:m(n),fix:`There are ${i.length} main landmarks on this page — keep only one.`});return 1},passReason:()=>"The document has at most one main landmark.",notApplicableReason:"No document to check."},{id:"landmark-no-duplicate-banner",scope:"static",help:"The document should have at most one banner landmark",description:'A <header>/[role="banner"] at the page level represents site-wide header content — more than one is ambiguous for assistive tech users jumping between landmarks.',wcag:"WCAG 2.1 — 1.3.1 Info and Relationships (best practice)",impact:"moderate",category:"navigation",level:"A",tags:["best-practice"],profiles:["motor","adhd"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll('body > header, [role="banner"]'));if(i.length>1)for(const n of i)t({html:h(n),target:m(n),fix:`There are ${i.length} banner landmarks on this page — keep only one top-level <header>.`});return 1},passReason:()=>"The document has at most one banner landmark.",notApplicableReason:"No document to check."},{id:"landmark-no-duplicate-contentinfo",scope:"static",help:"The document should have at most one contentinfo landmark",description:'A <footer>/[role="contentinfo"] at the page level represents site-wide footer content (copyright, sitemap links) — more than one is ambiguous for assistive tech users.',wcag:"WCAG 2.1 — 1.3.1 Info and Relationships (best practice)",impact:"moderate",category:"navigation",level:"A",tags:["best-practice"],profiles:["motor","adhd"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll('body > footer, [role="contentinfo"]'));if(i.length>1)for(const n of i)t({html:h(n),target:m(n),fix:`There are ${i.length} contentinfo landmarks on this page — keep only one top-level <footer>.`});return 1},passReason:()=>"The document has at most one contentinfo landmark.",notApplicableReason:"No document to check."},{id:"landmark-banner-is-top-level",scope:"static",help:"The banner landmark must not be nested inside another landmark",description:`A <header>/[role="banner"] only counts as the page banner when it's a direct top-level landmark — nested inside <main> or another landmark, it loses that meaning.`,wcag:"WCAG 2.1 — 1.3.1 Info and Relationships (best practice)",impact:"moderate",category:"navigation",level:"A",tags:["best-practice"],profiles:["motor","adhd"],run({container:e,push:t}){var i;const n=Array.from(e.querySelectorAll('header, [role="banner"]'));for(const a of n){const r=(i=a.parentElement)==null?void 0:i.closest(qe);r&&r!==a&&t({html:h(a),target:m(a),fix:`Move this <header> so it's a direct child of <body> (or otherwise not nested inside another landmark), or remove role="banner" if it's not meant to be the page banner.`})}return n.length},passReason:e=>`All ${e} banner landmark${e===1?"":"s"} are top-level, not nested inside another landmark.`,notApplicableReason:"No banner landmarks found on this page."},{id:"landmark-main-is-top-level",scope:"static",help:"The main landmark must not be nested inside another landmark",description:`A <main>/[role="main"] only counts as the primary-content landmark when it's top-level — nested inside another landmark, assistive tech's "skip to main" loses its meaning.`,wcag:"WCAG 2.1 — 1.3.1 Info and Relationships (best practice)",impact:"moderate",category:"navigation",level:"A",tags:["best-practice"],profiles:["motor","adhd"],run({container:e,push:t}){var i;const n=Array.from(e.querySelectorAll('main, [role="main"]'));for(const a of n){const r=(i=a.parentElement)==null?void 0:i.closest(qe);r&&r!==a&&t({html:h(a),target:m(a),fix:"Move this <main> so it's not nested inside another landmark (header/nav/aside/footer/etc)."})}return n.length},passReason:e=>`All ${e} main landmark${e===1?"":"s"} are top-level, not nested inside another landmark.`,notApplicableReason:"No main landmarks found on this page."},{id:"landmark-unique",scope:"static",help:"Repeated landmark roles must have distinct accessible names",description:`Two <nav> elements (or two <section aria-label>, etc.) with the same role and no distinguishing name both announce as just "navigation" — a visitor can't tell them apart when jumping between landmarks.`,wcag:"WCAG 2.1 — 1.3.1 Info and Relationships (best practice)",impact:"moderate",category:"navigation",level:"A",tags:["best-practice"],profiles:["motor","adhd"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll('nav, [role="navigation"], aside, [role="complementary"], section[aria-label], section[aria-labelledby], [role="region"]')),n=new Map;for(const a of i){const r=a.getAttribute("role")??a.tagName.toLowerCase(),s=J(a).trim().toLowerCase(),o=r+"|"+s;n.set(o,(n.get(o)??0)+1)}for(const a of i){const r=a.getAttribute("role")??a.tagName.toLowerCase(),s=J(a).trim().toLowerCase(),o=r+"|"+s;(n.get(o)??0)>1&&t({html:h(a),target:m(a),fix:`Multiple "${r}" landmarks share the ${s?`name "${s}"`:"same (empty) name"} — add a distinct aria-label to each so they can be told apart.`})}return i.length},passReason:e=>`All ${e} repeatable landmark${e===1?"":"s"} on this page have distinct names.`,notApplicableReason:"No repeatable landmarks (nav, aside, labeled section/region) found on this page."},{id:"region",scope:"static",help:"Page content should be contained by a landmark",description:"Text or controls sitting directly in <body> (outside any header/nav/main/aside/footer) fall outside the landmark structure assistive tech users rely on to navigate by region.",wcag:"WCAG 2.1 — 1.3.1 Info and Relationships (best practice)",impact:"moderate",category:"navigation",level:"A",tags:["best-practice"],profiles:["motor","adhd"],run({container:e,push:t}){const i="tagName"in e&&e.tagName==="BODY"?e:e.querySelector("body");if(!i)return 0;const n=Array.from(i.children).filter(a=>{const r=a.tagName.toLowerCase();return["script","style","link","noscript","template"].includes(r)||a.closest(qe)||a.matches(qe)?!1:(a.textContent??"").trim().length>0||a.querySelector("a, button, input, select, textarea")});for(const a of n)t({html:h(a),target:m(a),fix:"Wrap this content in a landmark region — <main> for primary content, <nav> for navigation, <aside> for tangential content, or <footer> for site-wide footer content."});return 1},passReason:()=>"All top-level page content is contained within a landmark region.",notApplicableReason:"No document to check."},{id:"nested-interactive",scope:"static",help:"Interactive controls should not be nested inside each other",description:"A button inside a link (or any interactive-in-interactive nesting) is not reliably announced by screen readers, and click targets become ambiguous.",wcag:"WCAG 2.1 — 4.1.2 Name, Role, Value (best practice)",impact:"serious",category:"aria",level:"A",tags:["best-practice","wcag412"],profiles:["motor"],run({container:e,push:t}){var i;const n=Array.from(e.querySelectorAll(et));for(const a of n)(i=a.parentElement)!=null&&i.closest(et)&&t({html:h(a),target:m(a),fix:"Restructure the markup so interactive elements don't nest — e.g. move this control outside the enclosing link/button, or replace the outer wrapper with a non-interactive element plus a separate click handler."});return n.length},passReason:e=>`None of the ${e} interactive element${e===1?"":"s"} are nested inside another interactive element.`,notApplicableReason:"No interactive elements found on this page."},{id:"presentation-role-conflict",scope:"static",help:"Presentational elements should not carry global ARIA or tabindex",description:`role="presentation"/"none" tells assistive tech to ignore this element's semantics — a global ARIA attribute or tabindex on it contradicts that and can produce inconsistent behavior across screen readers.`,wcag:"WCAG 2.1 — 4.1.2 Name, Role, Value (best practice)",impact:"minor",category:"aria",level:"A",tags:["best-practice","wcag412"],profiles:[],run({container:e,push:t}){const i=Array.from(e.querySelectorAll('[role="presentation"], [role="none"]'));for(const n of i){const a=Array.from(n.attributes).some(s=>s.name.startsWith("aria-")&&na.has(s.name)&&s.name!=="aria-hidden"),r=n.hasAttribute("tabindex")&&n.getAttribute("tabindex")!=="-1";(a||r)&&t({html:h(n),target:m(n),fix:'Remove the global ARIA attribute(s) and/or tabindex from this presentational element, or remove role="presentation"/"none" if it does need to be exposed to assistive tech.'})}return i.length},passReason:e=>`None of the ${e} presentational element${e===1?"":"s"} carry a conflicting global ARIA attribute or tabindex.`,notApplicableReason:'No role="presentation"/"none" elements found on this page.'},{id:"scrollable-region-focusable",scope:"needs-layout",help:"Scrollable regions must be keyboard accessible",description:`An element with its own scrollable overflow that contains no focusable child needs tabindex="0" itself, or keyboard users can't scroll it — Safari in particular won't let arrow keys reach an unfocusable scroll container.`,wcag:"WCAG 2.1 — 2.1.1 Keyboard",impact:"moderate",category:"navigation",level:"A",tags:["wcag2a","wcag211"],profiles:["motor"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("*")).filter(n=>{const a=getComputedStyle(n),r=a.overflowY==="auto"||a.overflowY==="scroll",s=a.overflowX==="auto"||a.overflowX==="scroll";return!r&&!s?!1:n.scrollHeight>n.clientHeight||n.scrollWidth>n.clientWidth});for(const n of i){const a=!!n.querySelector(et),r=n.hasAttribute("tabindex")&&n.getAttribute("tabindex")!=="-1";!a&&!r&&t({html:h(n),target:m(n),fix:'Add tabindex="0" to this scrollable element so keyboard users can focus and scroll it.'})}return i.length},passReason:e=>`All ${e} scrollable region${e===1?"":"s"} are keyboard accessible.`,notApplicableReason:"No scrollable regions found on this page."},{id:"scope-attr-valid",scope:"static",help:"The scope attribute must have a valid value",description:'The scope attribute on a table header cell only works with a specific set of values — an invalid value (e.g. scope="cell") is ignored, leaving the header/data-cell relationship unclear to assistive tech.',wcag:"WCAG 2.1 — 1.3.1 Info and Relationships",impact:"moderate",category:"best-practices",level:"A",tags:["wcag2a","wcag131"],profiles:[],run({container:e,push:t}){const i=["row","col","rowgroup","colgroup"],n=Array.from(e.querySelectorAll("[scope]"));for(const a of n){const r=(a.getAttribute("scope")??"").trim().toLowerCase();i.includes(r)||t({html:h(a),target:m(a),fix:`scope="${r}" isn't valid — use one of: row, col, rowgroup, colgroup.`})}return n.length},passReason:e=>`All ${e} scope attribute${e===1?"":"s"} on this page use a valid value.`,notApplicableReason:"No scope attributes found on this page."},{id:"td-headers-attr",scope:"static",help:"The headers attribute must reference real header cells",description:"A table cell's headers attribute lists the ids of the header cells that describe it — if an id doesn't exist (or doesn't point at a <th>), assistive tech loses that header/data relationship entirely.",wcag:"WCAG 2.1 — 1.3.1 Info and Relationships",impact:"serious",category:"best-practices",level:"A",tags:["wcag2a","wcag131"],profiles:[],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("td[headers], th[headers]"));for(const n of i){const a=(n.getAttribute("headers")??"").trim().split(/\s+/).filter(Boolean).filter(r=>{var s;return((s=Fe(n,r))==null?void 0:s.tagName)!=="TH"});a.length>0&&t({html:h(n),target:m(n),fix:`headers="${n.getAttribute("headers")}" references id${a.length===1?"":"s"} "${a.join(", ")}" that don't exist or aren't a <th> — fix the id(s) or add the missing header cell.`})}return i.length},passReason:e=>`All ${e} headers attribute${e===1?"":"s"} on this page reference a real <th> element.`,notApplicableReason:"No table cells with a headers attribute found on this page."},{id:"th-has-data-cells",scope:"static",help:"Header cells in complex tables need an explicit scope or headers association",description:`A table with header cells spread across more than one row or column (a "complex" table) can't rely on simple first-row/first-column position to convey which header goes with which data — each header needs a scope attribute or an explicit headers reference, or assistive tech can't tell which one applies.`,wcag:"WCAG 2.1 — 1.3.1 Info and Relationships",impact:"moderate",category:"best-practices",level:"A",tags:["wcag2a","wcag131"],profiles:[],run({container:e,push:t}){var i;const n=Array.from(e.querySelectorAll("table"));let a=0;for(const r of n){const s=Array.from(r.querySelectorAll("th"));if(s.length===0||!(new Set(s.map(d=>d.closest("tr"))).size>1&&s.some(d=>{var l;return(((l=d.closest("tr"))==null?void 0:l.querySelectorAll("td").length)??0)>0})))continue;const o=new Set;r.querySelectorAll("[headers]").forEach(d=>{(d.getAttribute("headers")??"").trim().split(/\s+/).filter(Boolean).forEach(l=>o.add(l))});for(const d of s){a++;const l=!!((i=d.getAttribute("scope"))!=null&&i.trim()),p=!!d.id&&o.has(d.id);!l&&!p&&t({html:h(d),target:m(d),fix:`This table mixes header cells across multiple rows/columns — add a scope="col"/"row" attribute to this header, or give it an id and reference it from the data cells' headers attribute.`})}}return a},passReason:e=>`All ${e} header cell${e===1?"":"s"} in complex tables on this page have an explicit scope or headers association.`,notApplicableReason:"No complex data tables (header cells spanning multiple rows/columns) found on this page."},{id:"table-caption",scope:"static",help:"Data tables should have a caption or accessible name",description:"A <caption> (or aria-label/aria-labelledby) tells a screen-reader user what a table is for before they start navigating its cells — without one, a visitor has to infer the table's purpose from its contents alone.",wcag:"WCAG 2.1 — 1.3.1 Info and Relationships (best practice)",impact:"minor",category:"best-practices",level:"A",tags:["best-practice"],profiles:["dyslexia"],run({container:e,push:t}){var i,n,a;const r=Array.from(e.querySelectorAll("table")).filter(s=>s.querySelector("th"));for(const s of r){const o=!!((n=(i=s.querySelector("caption"))==null?void 0:i.textContent)!=null&&n.trim()),d=!!((a=s.getAttribute("aria-label"))!=null&&a.trim()||s.getAttribute("aria-labelledby"));!o&&!d&&t({html:h(s,100),target:m(s),fix:"Add a <caption> as the table's first child describing what the table shows, or an aria-label/aria-labelledby on the <table>."})}return r.length},passReason:e=>`All ${e} data table${e===1?"":"s"} have a caption or accessible name.`,notApplicableReason:"No data tables (tables with header cells) found on this page."},{id:"fieldset-legend-group",scope:"static",help:"Radio and checkbox groups need a fieldset/legend or a named group role",description:`When two or more radio buttons or checkboxes share a name (a single question with multiple options), a screen-reader user needs to hear the group's question once, not repeated per option — a <fieldset>+<legend> (or a named role="group"/"radiogroup") provides that.`,wcag:"WCAG 2.1 — 1.3.1 Info and Relationships",impact:"serious",category:"best-practices",level:"A",tags:["wcag2a","wcag131"],profiles:[],run({container:e,push:t}){const i=Array.from(e.querySelectorAll('input[type="radio"][name], input[type="checkbox"][name]')),n=new Map;for(const r of i){const s=r.type+"|"+r.name;n.has(s)||n.set(s,[]),n.get(s).push(r)}let a=0;for(const r of n.values()){if(r.length<2)continue;a++;const s=r.every(l=>{var p,g;const f=l.closest("fieldset");return!!f&&!!((g=(p=f.querySelector("legend"))==null?void 0:p.textContent)!=null&&g.trim())}),o=r[0].closest('[role="group"], [role="radiogroup"]'),d=!!o&&r.every(l=>o.contains(l))&&!!J(o);!s&&!d&&t({html:h(r[0]),target:m(r[0]),fix:`These ${r.length} ${r[0].type} inputs share the name "${r[0].name}" but aren't wrapped in a <fieldset> with a <legend>, and no named role="group"/"radiogroup" wraps them — a screen reader can't tell they're one question.`})}return a},passReason:e=>`All ${e} radio/checkbox group${e===1?"":"s"} on this page have a fieldset/legend or a named group role.`,notApplicableReason:"No radio or checkbox groups (2+ inputs sharing a name) found on this page."},{id:"aria-required-attr",scope:"static",help:"Elements must have the ARIA attributes their role requires",description:`Some ARIA roles are meaningless without a specific state attribute — a role="checkbox" with no aria-checked, for instance, tells assistive tech "this is a checkbox" but never says whether it's checked.`,wcag:"WCAG 2.1 — 4.1.2 Name, Role, Value",impact:"serious",category:"aria",level:"A",tags:["wcag2a","wcag412"],profiles:[],run({container:e,push:t}){const i=Object.keys(ia),n=Array.from(e.querySelectorAll(i.map(a=>`[role="${a}"]`).join(", ")));for(const a of n){const r=a.getAttribute("role"),s=ia[r].filter(o=>!a.hasAttribute(o));s.length>0&&t({html:h(a),target:m(a),fix:`role="${r}" requires ${s.join(", ")} — add ${s.length===1?"it":"them"} so assistive tech knows this element's current state.`})}return n.length},passReason:e=>`All ${e} checked element${e===1?"":"s"} carry the ARIA attributes their role requires.`,notApplicableReason:"No elements with a role that requires a specific ARIA attribute were found on this page."},{id:"aria-required-children",scope:"static",help:"Elements with a container role must contain the right child roles",description:'A role="list" that contains no role="listitem" children (or role="tablist" with no role="tab" children, etc.) breaks the parent/child relationship assistive tech relies on to announce "list with N items", "tab 2 of 5", and similar structural cues.',wcag:"WCAG 2.1 — 1.3.1 Info and Relationships",impact:"serious",category:"aria",level:"A",tags:["wcag2a","wcag131"],profiles:[],run({container:e,push:t}){const i=Object.keys(oa),n=Array.from(e.querySelectorAll(i.map(r=>`[role="${r}"]`).join(", ")));let a=0;for(const r of n){if(r.hasAttribute("aria-owns"))continue;a++;const s=r.getAttribute("role"),o=oa[s];o.some(d=>r.querySelector(`[role="${d}"]`))||t({html:h(r),target:m(r),fix:`role="${s}" should contain at least one element with role="${o.join('" or role="')}" — add the expected child role, or remove role="${s}" if this isn't really a ${s}.`})}return a},passReason:e=>`All ${e} checked container${e===1?"":"s"} contain the child role their role requires.`,notApplicableReason:"No elements with a role requiring specific child roles were found on this page."},{id:"aria-required-parent",scope:"static",help:"Elements with a child role must sit inside the right parent role",description:`A role="listitem" with no ancestor role="list" (or role="tab" with no ancestor role="tablist", etc.) is announced out of context — assistive tech can't tell a visitor "item 2 of a list" if it never finds the list.`,wcag:"WCAG 2.1 — 1.3.1 Info and Relationships",impact:"serious",category:"aria",level:"A",tags:["wcag2a","wcag131"],profiles:[],run({container:e,push:t}){var i;const n=Object.keys(ra),a=Array.from(e.querySelectorAll(n.map(s=>`[role="${s}"]`).join(", ")));let r=0;for(const s of a){if(s.id&&e.querySelector(`[aria-owns~="${CSS.escape(s.id)}"]`))continue;r++;const o=s.getAttribute("role"),d=ra[o],l=d.map(p=>`[role="${p}"]`).join(", ");(i=s.parentElement)!=null&&i.closest(l)||t({html:h(s),target:m(s),fix:`role="${o}" should sit inside an element with role="${d.join('" or role="')}" — move it there, or remove role="${o}" if it isn't really a ${o} in this context.`})}return r},passReason:e=>`All ${e} checked element${e===1?"":"s"} sit inside the parent role their role requires.`,notApplicableReason:"No elements with a role requiring a specific parent role were found on this page."},{id:"label-content-name-mismatch",scope:"static",help:"Visible label text must be included in the accessible name",description:`Voice-control users say the text they see ("click Submit") to activate a control — if the accessible name (aria-label) doesn't contain the visible label text, that command fails even though the visible label looks right.`,wcag:"WCAG 2.1 — 2.5.3 Label in Name",impact:"serious",category:"names-labels",level:"A",tags:["wcag2a","wcag253"],profiles:["motor"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll('button, a[href], [role="button"], [role="link"], input[type="submit"], input[type="button"]')).filter(a=>a.hasAttribute("aria-label")),n=a=>a.toLowerCase().replace(/\s+/g," ").trim();for(const a of i){const r=((a.tagName==="INPUT"?a.value:a.textContent)??"").trim();if(!r)continue;const s=(a.getAttribute("aria-label")??"").trim();s&&(n(s).includes(n(r))||t({html:h(a),target:m(a),fix:`The visible text "${r}" isn't contained in aria-label="${s}" — voice-control users saying the visible text won't activate this control. Include the visible text in the aria-label, e.g. aria-label="${r} — additional context".`}))}return i.length},passReason:e=>`All ${e} checked control${e===1?"":"s"} have their visible text included in the accessible name.`,notApplicableReason:"No controls with both visible text and an aria-label were found on this page."},{id:"video-caption",scope:"static",help:"Videos should have a captions track",description:`Without a <track kind="captions"> element, a deaf or hard-of-hearing visitor has no way to follow a video's dialogue or important sound cues.`,wcag:"WCAG 2.1 — 1.2.2 Captions (Prerecorded)",impact:"serious",category:"best-practices",level:"A",tags:["wcag2a","wcag122"],profiles:[],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("video"));for(const n of i)n.querySelector('track[kind="captions"], track[kind="subtitles"]')||t({html:h(n,100),target:m(n),fix:`Add a <track kind="captions" src="..." srclang="en" label="English"> child to this <video>, or confirm the video genuinely has no dialogue or important audio if captions don't apply.`});return i.length},passReason:e=>`All ${e} video${e===1?"":"s"} on this page have a captions or subtitles track.`,notApplicableReason:"No <video> elements found on this page."},{id:"no-autoplay-media",scope:"static",help:"Audio/video should not autoplay without user control",description:"Audio or video that starts playing on page load without the visitor's say-so can drown out a screen reader, and a visitor with limited fine motor control may struggle to find and hit stop in time.",wcag:"WCAG 2.1 — 1.4.2 Audio Control, 2.2.2 Pause, Stop, Hide",impact:"serious",category:"best-practices",level:"A",tags:["wcag2a","wcag142"],profiles:["seizure","adhd"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("video[autoplay], audio[autoplay]"));for(const n of i){const a=n.hasAttribute("muted"),r=n.hasAttribute("controls");!a&&!r&&t({html:h(n),target:m(n),fix:"Remove autoplay, add muted (video only), or add controls so the visitor can immediately pause/stop the audio."})}return i.length},passReason:e=>`All ${e} autoplaying media element${e===1?"":"s"} on this page are muted or provide visible controls.`,notApplicableReason:"No autoplaying <video>/<audio> elements found on this page."},{id:"list-structure",scope:"static",help:"Lists must only contain list item children",description:`A <ul>/<ol> is announced to screen readers as "list, N items" — a direct child that isn't an <li> (a stray <div> or <p>, say) breaks that count and confuses the structure being announced.`,wcag:"WCAG 2.1 — 1.3.1 Info and Relationships",impact:"moderate",category:"best-practices",level:"A",tags:["wcag2a","wcag131"],profiles:["dyslexia"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("ul, ol")),n=new Set(["LI","SCRIPT","TEMPLATE"]);for(const a of i){const r=Array.from(a.children).filter(s=>!n.has(s.tagName));for(const s of r)t({html:h(s),target:m(s),fix:`<${s.tagName.toLowerCase()}> is a direct child of <${a.tagName.toLowerCase()}> — only <li> (and <script>/<template>) may be direct children of a list; wrap this content in an <li>, or move it outside the list.`})}return i.length},passReason:e=>`All ${e} list${e===1?"":"s"} on this page only directly contain list items.`,notApplicableReason:"No <ul>/<ol> elements found on this page."},{id:"listitem-in-list",scope:"static",help:"<li> elements must sit inside a list",description:'An <li> with no list parent has no list for a screen reader to announce it as part of — it loses its "item N of M" context entirely.',wcag:"WCAG 2.1 — 1.3.1 Info and Relationships",impact:"moderate",category:"best-practices",level:"A",tags:["wcag2a","wcag131"],profiles:["dyslexia"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("li"));for(const n of i){const a=n.parentElement;a&&(a.tagName==="UL"||a.tagName==="OL"||a.getAttribute("role")==="list")||t({html:h(n),target:m(n),fix:'Move this <li> inside a <ul>, <ol>, or an element with role="list" — an <li> outside a list loses its list context for screen readers.'})}return i.length},passReason:e=>`All ${e} <li> element${e===1?"":"s"} on this page sit inside a list.`,notApplicableReason:"No <li> elements found on this page."},{id:"definition-list-structure",scope:"static",help:"Definition lists must only contain dt/dd (and grouping divs)",description:"A <dl> should alternate <dt> (term) and <dd> (description) children — any other direct child breaks the term/description pairing assistive tech relies on to announce a definition list correctly.",wcag:"WCAG 2.1 — 1.3.1 Info and Relationships",impact:"moderate",category:"best-practices",level:"A",tags:["wcag2a","wcag131"],profiles:["dyslexia"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("dl")),n=new Set(["DT","DD","SCRIPT","TEMPLATE"]);for(const a of i){const r=Array.from(a.children).filter(s=>n.has(s.tagName)?!1:s.tagName==="DIV"?Array.from(s.children).some(o=>!n.has(o.tagName)):!0);for(const s of r)t({html:h(s),target:m(s),fix:`<${s.tagName.toLowerCase()}> is a direct child of <dl> — only <dt>/<dd> (optionally grouped in a <div>) may appear directly inside a definition list.`})}return i.length},passReason:e=>`All ${e} definition list${e===1?"":"s"} on this page only contain dt/dd children.`,notApplicableReason:"No <dl> elements found on this page."},{id:"svg-img-alt",scope:"static",help:"SVGs used as images must have an accessible name",description:'An <svg role="img"> is announced to assistive tech as an image — with no accessible name (aria-label, aria-labelledby, or a <title> child) it announces as nothing at all, the same problem as a missing alt attribute.',wcag:"WCAG 2.1 — 1.1.1 Non-text Content",impact:"serious",category:"names-labels",level:"A",tags:["wcag2a","wcag111"],profiles:[],run({container:e,push:t}){var i,n,a;const r=Array.from(e.querySelectorAll('svg[role="img"]'));for(const s of r){const o=(i=s.getAttribute("aria-label"))==null?void 0:i.trim(),d=s.getAttribute("aria-labelledby"),l=(a=(n=s.querySelector("title"))==null?void 0:n.textContent)==null?void 0:a.trim();!o&&!d&&!l&&t({html:h(s),target:m(s),fix:"Add an aria-label, aria-labelledby, or a <title> child element describing what this SVG shows."})}return r.length},passReason:e=>`All ${e} svg[role="img"] element${e===1?"":"s"} have an accessible name.`,notApplicableReason:'No svg[role="img"] elements found on this page.'},{id:"area-alt",scope:"static",help:"Image map areas must have alt text",description:"An <area> inside an image map with no alt text announces as nothing to a screen reader — the visitor has no way to know what that clickable region does.",wcag:"WCAG 2.1 — 1.1.1 Non-text Content",impact:"serious",category:"names-labels",level:"A",tags:["wcag2a","wcag111"],profiles:[],run({container:e,push:t}){var i;const n=Array.from(e.querySelectorAll("area[href]"));for(const a of n)(i=a.getAttribute("alt"))!=null&&i.trim()||t({html:h(a),target:m(a),fix:"Add an alt attribute describing where this image-map region links to."});return n.length},passReason:e=>`All ${e} image-map area${e===1?"":"s"} have alt text.`,notApplicableReason:"No <area> elements found on this page."},{id:"input-image-alt",scope:"static",help:"Image-type inputs must have alt text",description:`An <input type="image"> is a clickable image acting as a submit button — with no alt text a screen reader announces it as an unlabeled image, giving no clue it's actually a button.`,wcag:"WCAG 2.1 — 1.1.1 Non-text Content",impact:"serious",category:"names-labels",level:"A",tags:["wcag2a","wcag111"],profiles:[],run({container:e,push:t}){var i;const n=Array.from(e.querySelectorAll('input[type="image"]'));for(const a of n)(i=a.getAttribute("alt"))!=null&&i.trim()||t({html:h(a),target:m(a),fix:'Add an alt attribute describing what this image button does, e.g. alt="Submit search".'});return n.length},passReason:e=>`All ${e} image input${e===1?"":"s"} have alt text.`,notApplicableReason:'No input[type="image"] elements found on this page.'},{id:"input-button-name",scope:"static",help:"Submit/button/reset inputs must have a discernible name",description:'An <input type="button"> with an empty value and no aria-label has no text at all for a screen reader to announce — unlike submit/reset, type="button" has no built-in default label to fall back on.',wcag:"WCAG 2.1 — 4.1.2 Name, Role, Value",impact:"serious",category:"names-labels",level:"A",tags:["wcag2a","wcag412"],profiles:[],run({container:e,push:t}){var i,n;const a=Array.from(e.querySelectorAll('input[type="submit"], input[type="button"], input[type="reset"]'));for(const r of a){const s=((i=r.getAttribute("aria-label"))==null?void 0:i.trim())||r.getAttribute("aria-labelledby"),o=(n=r.getAttribute("value"))==null?void 0:n.trim(),d=r.type!=="button"&&!r.hasAttribute("value");if(!s&&!o&&!d){const l=r.type==="submit"?"Submit":r.type==="reset"?"Reset":"Click me";t({html:h(r),target:m(r),fix:`Add a value attribute (e.g. value="${l}") or an aria-label so this button has a name.`})}}return a.length},passReason:e=>`All ${e} submit/button/reset input${e===1?"":"s"} have a discernible name.`,notApplicableReason:'No input[type="submit"|"button"|"reset"] elements found on this page.'},{id:"summary-name",scope:"static",help:"<summary> elements must have text",description:"A <summary> with no text announces as an empty toggle button — a visitor navigating a <details> element has no idea what section it expands.",wcag:"WCAG 2.1 — 4.1.2 Name, Role, Value",impact:"serious",category:"names-labels",level:"A",tags:["wcag2a","wcag412"],profiles:[],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("summary"));for(const n of i)J(n)||t({html:h(n),target:m(n),fix:"Add text inside this <summary> describing what the <details> section contains, or an aria-label."});return i.length},passReason:e=>`All ${e} <summary> element${e===1?"":"s"} have text.`,notApplicableReason:"No <summary> elements found on this page."},{id:"duplicate-accesskey",scope:"static",help:"accesskey values must be unique",description:"Two elements sharing the same accesskey means the keyboard shortcut only ever reaches one of them (exact behavior varies by browser) — the other becomes unreachable via that shortcut.",wcag:"WCAG 2.1 — 2.1.1 Keyboard (best practice)",impact:"minor",category:"best-practices",level:"A",tags:["best-practice","wcag211"],profiles:["motor"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll("[accesskey]")),n=new Map;for(const a of i){const r=(a.getAttribute("accesskey")??"").trim().toLowerCase();r&&(n.has(r)?t({html:h(a),target:m(a),fix:`accesskey="${r}" is used by more than one element on this page — give each element a unique accesskey.`}):n.set(r,a))}return i.length},passReason:e=>`All ${e} accesskey attribute${e===1?"":"s"} on this page are unique.`,notApplicableReason:"No accesskey attributes found on this page."},{id:"skip-link-target",scope:"static",help:"Skip links must point at a real, focusable target",description:`A "Skip to content" link whose href fragment doesn't match any element on the page does nothing when activated — and even where the id exists, the target needs to be focusable (or have tabindex="-1") for focus to actually move there for keyboard/screen-reader users.`,wcag:"WCAG 2.1 — 2.4.1 Bypass Blocks",impact:"moderate",category:"navigation",level:"A",tags:["wcag2a","wcag241"],profiles:["motor","adhd"],run({container:e,push:t}){const i=Array.from(e.querySelectorAll('a[href^="#main"], a[href^="#content"], a[class*="skip-link" i], a[class*="skip-to" i]')),n=["A","BUTTON","INPUT","SELECT","TEXTAREA","IFRAME"];for(const a of i){const r=(a.getAttribute("href")??"").slice(1);if(!r)continue;const s=Fe(a,r);if(!s){t({html:h(a),target:m(a),fix:`This skip link points at "#${r}" but no element on the page has that id — add id="${r}" to the main content container, or fix the link's href.`});continue}s.hasAttribute("tabindex")||n.includes(s.tagName)||t({html:h(s),target:m(s),fix:`The skip link's target (#${r}) isn't natively focusable — add tabindex="-1" to it so focus actually moves there when the link is activated.`})}return i.length},passReason:e=>`All ${e} skip link${e===1?"":"s"} point at a real, focusable target.`,notApplicableReason:'No skip links found on this page (see the separate "bypass blocks" check).'},{id:"css-blink-animation",scope:"needs-layout",help:"Fast, looping CSS animations should respect prefers-reduced-motion",description:"A CSS animation that loops faster than about 3 times per second (a duration under ~333ms) reads as blinking or flashing — potentially triggering for visitors with seizure disorders — unless the page also provides a prefers-reduced-motion: reduce fallback that turns it off. This is a heuristic based purely on animation timing (it can't tell whether the animation actually toggles a visually flashing property like opacity or background-color), so findings are marked as needing manual review rather than a definite failure.",wcag:"WCAG 2.1 — 2.3.1 Three Flashes or Below Threshold, 2.2.2 Pause, Stop, Hide",impact:"serious",category:"best-practices",level:"A",tags:["wcag2a","wcag231"],profiles:["seizure"],run({container:e,pushIncomplete:t}){if(vi())return 0;const i=Array.from(e.querySelectorAll("*"));for(const n of i){const a=getComputedStyle(n);if(a.animationName==="none")continue;const r=a.animationDuration.split(",").map(o=>parseFloat(o)),s=a.animationIterationCount.split(",").map(o=>o.trim());r.some((o,d)=>o>0&&o<.333&&s[d%s.length]==="infinite")&&t({html:h(n),target:m(n),fix:"This element has a looping animation faster than ~3 times per second with no page-wide prefers-reduced-motion fallback detected — verify manually whether it actually flashes/blinks a visible property (opacity, visibility, background), and if so, slow it down or add an @media (prefers-reduced-motion: reduce) rule that disables it."})}return 0},passReason:()=>"No fast-looping CSS animations found.",notApplicableReason:"No animation on this page loops fast enough to warrant a manual flash/blink review (or the page already provides a prefers-reduced-motion fallback)."}],sa={fail:0,incomplete:1,pass:2,"not-applicable":3},la={critical:0,serious:1,moderate:2,minor:3};async function ca(e,t){const i=[];let n=0;const a=Qe(e);for(let r=0;r<tt.length;r++){const s=tt[r];await new Promise(b=>setTimeout(b,90));const o=[],d=[],l=b=>o.push(b),p=b=>d.push(b);let g=0;if(s.documentScope)g=s.run({container:e,push:l,pushIncomplete:p});else for(const b of a)g+=s.run({container:b,push:l,pushIncomplete:p});n+=g;const f={id:s.id,impact:s.impact,category:s.category,level:s.level,tags:s.tags,profiles:s.profiles,help:s.help,description:s.description,wcag:s.wcag,scope:s.scope,checkedCount:g};o.length>0?i.push({...f,status:"fail",nodes:o}):d.length>0?i.push({...f,status:"incomplete",nodes:d}):g===0?i.push({...f,status:"not-applicable",nodes:[],reason:s.notApplicableReason}):i.push({...f,status:"pass",nodes:[],reason:s.passReason(g)}),t==null||t(r+1,tt.length,s.help)}return i.sort((r,s)=>{const o=sa[r.status]-sa[s.status];return o!==0?o:la[r.impact]-la[s.impact]}),{checks:i,failCount:i.filter(r=>r.status==="fail").length,passCount:i.filter(r=>r.status==="pass").length,notApplicableCount:i.filter(r=>r.status==="not-applicable").length,incompleteCount:i.filter(r=>r.status==="incomplete").length,checkedElementCount:n,scannedAt:Date.now()}}async function yi(e,t){const i=ki({...t,heroImageUrl:xi(e)}),{iframe:n,close:a}=wi(i),r=n.contentWindow,s=r?await Ai(r,4e3):!1;if(!r||!s)return a(),ca(e);const o=await ca(e,(d,l,p)=>{da(r,{source:"accesspath-audit",type:"progress",completed:d,total:l,ruleHelp:p})});return da(r,{source:"accesspath-audit",type:"result",result:o}),o}function xi(e){const t=document.querySelector('meta[property="og:image"]');if(t!=null&&t.content)try{return new URL(t.content,document.baseURI).href}catch{}const i=Array.from(e.querySelectorAll("img"));for(const n of i){const a=n.getBoundingClientRect();if(a.width<200||a.height<120)continue;const r=n.currentSrc||n.src;if(r)try{return new URL(r,document.baseURI).href}catch{continue}}return null}function wi(e){const t=document.createElement("div");t.className="accesspath-report-overlay",t.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483010;background:#fff;border:none;";const i=document.createElement("iframe");i.style.cssText="display:block;width:100%;height:100%;border:none;",i.title="Accessibility Report",i.srcdoc=e,t.appendChild(i),document.documentElement.appendChild(t);const n=document.body.style.overflow;document.body.style.overflow="hidden";function a(){t.remove(),document.body.style.overflow=n,document.removeEventListener("keydown",r),window.removeEventListener("message",s)}function r(o){o.key==="Escape"&&a()}function s(o){var d,l;o.source===i.contentWindow&&((d=o.data)==null?void 0:d.source)==="accesspath-audit"&&((l=o.data)==null?void 0:l.type)==="close"&&a()}return document.addEventListener("keydown",r),window.addEventListener("message",s),{iframe:i,close:a}}function da(e,t){try{e.postMessage(t,"*")}catch{}}function Ai(e,t){return new Promise(i=>{let n=!1;const a=r=>{r.source!==e||!r.data||r.data.source!=="accesspath-audit"||r.data.type!=="ready"||n||(n=!0,window.removeEventListener("message",a),i(!0))};window.addEventListener("message",a),window.setTimeout(()=>{n||(n=!0,window.removeEventListener("message",a),i(!1))},t)})}function at(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ki(e){const t=e.brandColor??"#4928F3";return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Accessibility Report — ${at(e.pageTitle)}</title>
<style>
${Ci.replace("__BRAND__",t)}
</style>
</head>
<body>
  <header class="topbar">
    <span class="brand-mark"><img src="${Ue}" alt="" width="20" height="19"> AccessPath</span>
    <div class="topbar-actions">
      <button class="print-btn" id="pdf-btn" onclick="window.print()" hidden>Download as PDF</button>
      <button type="button" class="close-btn" id="close-btn" aria-label="Close report">&times;</button>
    </div>
  </header>

  <main class="wrap">
    <!-- Separate from the two visual-only progress labels below (which update on every
         rule, far too fast for a screen reader to usefully narrate) — this one only
         updates twice: scan start and scan complete. See setProgress()/renderResult().
         Lives outside both view containers so it survives the loading→results swap. -->
    <p id="sr-status" class="sr-only" role="status" aria-live="polite"></p>

    <div id="loading-view" class="loading-view">
      <div class="loading-card">
        <div class="loader-thumb" aria-hidden="true">
          ${e.heroImageUrl?`<img class="loader-thumb-img" src="${at(e.heroImageUrl)}" alt="" onerror="this.remove()">`:""}
          <div class="loader-thumb-shimmer"></div>
          <div class="loader-thumb-badge">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18"/></svg>
          </div>
        </div>
        <div class="loader-steps-viewport" aria-hidden="true">
          <ul class="loader-steps" id="loader-steps">
            <li class="loader-step loader-step-a">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              <span>Identifying issues affecting usability &amp; compliance</span>
            </li>
            <li class="loader-step loader-step-b">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <span>Evaluating potential business impact</span>
            </li>
            <li class="loader-step loader-step-c">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V4a1 1 0 0 1 1-1h3"/><path d="M17 3h3a1 1 0 0 1 1 1v3"/><path d="M21 17v3a1 1 0 0 1-1 1h-3"/><path d="M7 21H4a1 1 0 0 1-1-1v-3"/></svg>
              <span>Analyzing accessibility requirements</span>
            </li>
            <!-- Duplicate of the three items above so the marquee can scroll continuously
                 and reset exactly one set's height (102px) later without a visible jump —
                 see the loader-steps-scroll keyframes below. -->
            <li class="loader-step loader-step-a" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              <span>Identifying issues affecting usability &amp; compliance</span>
            </li>
            <li class="loader-step loader-step-b" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <span>Evaluating potential business impact</span>
            </li>
            <li class="loader-step loader-step-c" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V4a1 1 0 0 1 1-1h3"/><path d="M17 3h3a1 1 0 0 1 1 1v3"/><path d="M21 17v3a1 1 0 0 1-1 1h-3"/><path d="M7 21H4a1 1 0 0 1-1-1v-3"/></svg>
              <span>Analyzing accessibility requirements</span>
            </li>
          </ul>
        </div>
        <p class="loading-page">${at(e.pageUrl)}</p>
      </div>
    </div>

    <div id="results-view" class="results-view" hidden></div>
  </main>

<script>
(function () {
  var META_PAGE_URL = ${JSON.stringify(e.pageUrl)};
  var META_HERO_IMAGE = ${JSON.stringify(e.heroImageUrl)};
  var SCAN_STARTED_AT = Date.now();

  var IMPACT_LABEL = { critical: 'Critical', serious: 'Serious', moderate: 'Moderate', minor: 'Minor' };
  var IMPACT_COLOR = { critical: '#D92D20', serious: '#E8702A', moderate: '#C79000', minor: '#6F7580' };
  var CATEGORY_LABEL = {
    'names-labels': 'Names and Labels', navigation: 'Navigation', language: 'Language',
    aria: 'ARIA', contrast: 'Contrast', sizing: 'Sizing and Spacing', 'best-practices': 'Best Practices'
  };
  var CATEGORY_ORDER = ['contrast', 'names-labels', 'navigation', 'aria', 'language', 'sizing', 'best-practices'];
  var LEVEL_GROUP_ORDER = ['A', 'AA', 'AAA', 'best-practice'];
  var LEVEL_GROUP_LABEL = { A: 'WCAG Level A', AA: 'WCAG Level AA', AAA: 'WCAG Level AAA', 'best-practice': 'Best Practices (not scored)' };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // Wraps tag-like mentions (e.g. "the <meta http-equiv="refresh"> tag") inside
  // already-escaped prose (description/reason/fix text) in inline code styling, so
  // markup mentioned in running text reads as code instead of blending into the
  // paragraph. Operates only on text esc() has already escaped — matches whole
  // &lt;...&gt; spans, so it can't reintroduce real markup, only relocate already-safe
  // escaped text inside a hardcoded <code> wrapper.
  function codifyInline(escapedText) {
    return escapedText.replace(/&lt;.*?&gt;/g, function (m) { return '<code class="inline-code">' + m + '</code>'; });
  }

  // The step labels are a friendly narrative gloss on the scan, not per-rule detail
  // (the actual per-rule work is invisible to a visitor; see sr-status below for what
  // screen readers get instead), so they scroll on a continuous CSS marquee
  // (loader-steps-scroll, see CSS below) rather than being tied to real progress — each
  // label also brightens and grows via its own loader-step-pulse animation timed (via a
  // negative animation-delay per .loader-step-a/-b/-c) to peak exactly when that label
  // is passing through the viewport's vertical center, so the "current" label still
  // reads as highlighted even though the whole list is moving continuously, not jumping
  // between discrete positions. stopLoaderLoop() just pauses both once results are ready.
  function stopLoaderLoop() {
    document.getElementById('loader-steps').style.animationPlayState = 'paused';
    var steps = document.querySelectorAll('.loader-step');
    for (var i = 0; i < steps.length; i++) steps[i].style.animationPlayState = 'paused';
  }

  function setProgress(completed, total) {
    // Announce once, at the start, not on every rule — 44 rapid-fire live-region
    // updates would be unusable for a screen reader (each takes longer to speak than
    // the ~90ms between them). See renderResult() for the matching completion announcement.
    if (completed === 1) {
      document.getElementById('sr-status').textContent = 'Running accessibility audit on ' + META_PAGE_URL + '. This may take a few seconds.';
    }
  }


  function computeWcagLevel(checks) {
    var failsA = checks.some(function (c) { return c.status === 'fail' && c.level === 'A'; });
    var failsAA = checks.some(function (c) { return c.status === 'fail' && c.level === 'AA'; });
    var failsAAA = checks.some(function (c) { return c.status === 'fail' && c.level === 'AAA'; });
    if (failsA) return 'Fails A';
    if (failsAA) return 'A';
    if (failsAAA) return 'AA';
    return 'AAA';
  }

  function heroHeadline(score) {
    if (score >= 90) return 'Your website looks great';
    if (score >= 50) return 'Your website has some accessibility gaps';
    return 'Your website needs accessibility work';
  }

  var PROFILE_LABEL = {
    'low-vision': 'Low Vision', dyslexia: 'Dyslexia', seizure: 'Seizure Safe',
    motor: 'Motor Impaired', colorblind: 'Color Blind', adhd: 'ADHD'
  };
  // Same path data as PROFILE_ICON_MARKUP in icons.ts — kept as literal strings here
  // since this script runs inside a generated static document, not through the
  // widget's own DOM-building code, but the glyphs stay visually identical to the
  // profile pills in the panel itself. Dyslexia uses the same "Df" text glyph the
  // panel uses (dyslexiaGlyph() in panel-dom.ts) rather than an svg.
  var PROFILE_ICON_PATH = {
    'low-vision': '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    seizure: '<path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/>',
    motor: '<circle cx="18" cy="4" r="2" fill="currentColor" stroke="none"/><path d="m17.836 12.014-4.345.725 3.29-4.113a1 1 0 0 0-.227-1.457l-6-4a.999.999 0 0 0-1.262.125l-4 4 1.414 1.414 3.42-3.42 2.584 1.723-2.681 3.352a5.913 5.913 0 0 0-5.5.752l1.451 1.451A3.972 3.972 0 0 1 8 12c2.206 0 4 1.794 4 4 0 .739-.216 1.425-.566 2.02l1.451 1.451A5.961 5.961 0 0 0 14 16c0-.445-.053-.878-.145-1.295L17 14.181V20h2v-7a.998.998 0 0 0-1.164-.986zM8 20c-2.206 0-4-1.794-4-4 0-.739.216-1.425.566-2.02l-1.451-1.451A5.961 5.961 0 0 0 2 16c0 3.309 2.691 6 6 6 1.294 0 2.49-.416 3.471-1.115l-1.451-1.451A3.972 3.972 0 0 1 8 20z" fill="currentColor" stroke="none"/>',
    colorblind: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/><line x1="12" y1="3" x2="12" y2="21" stroke="currentColor" stroke-width="1.8"/>',
    adhd: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'
  };

  function profileIconSvg(key) {
    if (key === 'dyslexia') return '<span class="profile-df" aria-hidden="true">Df</span>';
    return '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + PROFILE_ICON_PATH[key] + '</svg>';
  }

  // Level badge and profile icons are informational text/labels, not controls — no
  // tabindex. They previously had tabindex="0" while sitting inside the row's own
  // <button>, which is exactly the nested-interactive-elements problem this scanner's
  // own "nested-interactive" rule flags; role="img" + aria-label makes the profile
  // icons' meaning available to assistive tech without needing focus at all (the
  // hover tooltip remains a mouse-only convenience layered on top, not the only way
  // to get the information).
  function levelBadgeHtml(check) {
    var isBestPractice = check.tags.indexOf('best-practice') !== -1;
    var label = isBestPractice ? 'Best Practice' : check.level;
    var tooltip = isBestPractice ? 'Best Practice (not scored)' : 'WCAG Level ' + check.level;
    return '<span class="level-badge" data-tooltip="' + esc(tooltip) + '" aria-label="' + esc(tooltip) + '">' + esc(label) + '</span>';
  }

  function profileIconsHtml(check) {
    if (!check.profiles || check.profiles.length === 0) return '';
    return check.profiles.map(function (key) {
      return '<span class="profile-icon" role="img" data-tooltip="' + esc(PROFILE_LABEL[key]) + '" aria-label="Relevant to the ' + esc(PROFILE_LABEL[key]) + ' profile">' + profileIconSvg(key) + '</span>';
    }).join('');
  }

  function impactedProfilesBlock(check) {
    if (!check.profiles || check.profiles.length === 0) {
      return '<div class="profile-block"><p class="profile-block-title">Impacted AccessPath Profiles</p>' +
        '<p class="side-block-empty">None — this is a code-level fix; no AccessPath profile mitigates it.</p></div>';
    }
    var rows = check.profiles.map(function (key) {
      return '<li>' + profileIconSvg(key) + '<span>' + esc(PROFILE_LABEL[key]) + '</span></li>';
    }).join('');
    return '<div class="profile-block"><p class="profile-block-title">Impacted AccessPath Profiles</p><ul class="profile-list">' + rows + '</ul></div>';
  }

  function statusExplanation(check) {
    if (check.status === 'fail') {
      return '<p class="side-block-title">' + IMPACT_LABEL[check.impact] + '</p><p class="side-block-body">' + check.nodes.length + ' element' + (check.nodes.length === 1 ? '' : 's') + ' on this page fail this check.</p>';
    }
    if (check.status === 'incomplete') {
      return '<p class="side-block-title">Needs Manual Review</p><p class="side-block-body">' + check.nodes.length + ' element' + (check.nodes.length === 1 ? '' : 's') + ' on this page could not be automatically evaluated for this check — see below.</p>';
    }
    if (check.status === 'pass') {
      return '<p class="side-block-title">Passed</p><p class="side-block-body">' + codifyInline(esc(check.reason)) + '</p>';
    }
    return '<p class="side-block-title">Not Applicable</p><p class="side-block-body">' + codifyInline(esc(check.reason)) + '</p>';
  }

  function learnMoreLink(check) {
    if (check.tags.indexOf('best-practice') !== -1 && check.tags.length === 1) return '';
    var url = 'https://www.w3.org/WAI/WCAG22/quickref/?levels=' + (check.level || 'a').toLowerCase();
    return '<a class="learn-more" href="' + url + '" target="_blank" rel="noopener noreferrer">Learn more about this issue &#8599;</a>';
  }

  // Minimal HTML syntax highlighting for the affected-element code snippets — operates
  // on already-escaped text (esc() has already turned every real < > " into an entity),
  // so this only ever relocates already-safe substrings inside hardcoded <span> wrappers;
  // it can't reintroduce markup from the scanned page's content.
  function highlightHtml(escapedHtml) {
    return escapedHtml
      .replace(/(&lt;[/]?)([a-zA-Z0-9-]+)/g, '$1<span class="code-tag">$2</span>')
      .replace(/([a-zA-Z-]+)(=)(&quot;[^&]*&quot;)/g, '<span class="code-attr">$1</span>$2<span class="code-val">$3</span>');
  }

  function affectedElementsHtml(check) {
    var nodes = check.nodes;
    var isIncomplete = check.status === 'incomplete';
    var visible = nodes.slice(0, 5);
    var rest = nodes.slice(5);
    var listLabel = isIncomplete ? 'Elements Needing Manual Review' : 'Affected Elements';
    var noteLabel = isIncomplete ? 'Check:' : 'Fix:';
    var html = '<p class="affected-hdr">' + listLabel + ' (' + nodes.length + '):</p><ol class="affected-list">';
    function row(node) {
      return '<li><div class="affected-code"><code>' + highlightHtml(esc(node.html)) + '</code></div>' +
        '<div class="affected-selector">' + esc(node.target) + '</div>' +
        '<div class="affected-fix"><em>' + noteLabel + '</em> ' + codifyInline(esc(node.fix)) + '</div></li>';
    }
    for (var i = 0; i < visible.length; i++) html += row(visible[i]);
    html += '</ol>';
    if (rest.length > 0) {
      html += '<button type="button" class="show-all-btn" data-rule="' + esc(check.id) + '">Show all ' + nodes.length + ' elements</button>';
      html += '<ol class="affected-list affected-list-rest" id="rest-' + esc(check.id) + '" hidden start="6">';
      for (var j = 0; j < rest.length; j++) html += row(rest[j]);
      html += '</ol>';
    }
    return html;
  }

  function statusIconSvg(status) {
    if (status === 'fail') return '<svg viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="10" fill="#D92D20"/><path d="m8.5 8.5 7 7m0-7-7 7" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
    if (status === 'incomplete') return '<svg viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="10" fill="#C79000"/><path d="M12 7v6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="16.5" r="1" fill="#fff" stroke="none"/></svg>';
    if (status === 'pass') return '<svg viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="10" fill="#15803D"/><path d="m7 12.5 3 3 7-7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    return '<svg viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="10" fill="none" stroke="#6F7580" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#6F7580" stroke-width="2"/></svg>';
  }

  var rowIdSeq = 0;

  function checkRow(check) {
    var right = check.status === 'fail'
      ? '<span class="row-count row-count-fail">' + check.nodes.length + ' issue' + (check.nodes.length === 1 ? '' : 's') + '</span>'
      : check.status === 'incomplete'
        ? '<span class="row-count row-count-incomplete">' + check.nodes.length + ' to review</span>'
        : check.status === 'pass'
          ? '<span class="row-count row-count-pass">&#10003; ' + check.checkedCount + ' checked</span>'
          : '<span class="row-count row-count-na">Not applicable</span>';

    // Two-column detail: Requirement (left) mirrors the "What to check" copy, status +
    // Impacted AccessPath Profiles (right, tinted by status so pass/fail/n-a is visible
    // at a glance rather than every box using the same flat color) — then affected
    // elements (fail only) full-width below, since that list can run long.
    var body = '<div class="detail-grid">' +
      '<div class="side-block side-block-requirement"><p class="side-block-title">Requirement</p><p class="side-block-body">' + codifyInline(esc(check.description)) + '</p>' + learnMoreLink(check) + '</div>' +
      '<div class="side-block side-block-status side-block-status-' + check.status + '">' + statusExplanation(check) +
      '<hr class="side-divider">' + impactedProfilesBlock(check) + '</div>' +
      '</div>';
    if (check.status === 'fail' || check.status === 'incomplete') body += affectedElementsHtml(check);
    // The readable citation (e.g. "WCAG 2.1 — 2.2.2 Pause, Stop, Hide"), not the raw
    // machine tags (wcag2a/wcag222) — those exist for tooling/filtering, not for a
    // visitor reading the report to make sense of.
    body += '<p class="wcag-citation">' + esc(check.wcag) + '</p>';

    var bodyId = 'row-body-' + (++rowIdSeq);
    return '<div class="check-row" data-status="' + check.status + '" data-impact="' + check.impact + '" data-issue-count="' + check.nodes.length + '">' +
      '<button type="button" class="row-hdr" aria-expanded="false" aria-controls="' + bodyId + '">' +
      '<span class="row-icon" aria-hidden="true">' + statusIconSvg(check.status) + '</span>' +
      '<span class="row-title">' + esc(check.help) + '</span>' +
      '<span class="row-badges">' +
      levelBadgeHtml(check) +
      profileIconsHtml(check) +
      '</span>' +
      right +
      '<span class="row-chevron" aria-hidden="true">&#9662;</span>' +
      '</button>' +
      '<div class="row-body" id="' + bodyId + '" hidden>' + body + '</div>' +
      '</div>';
  }

  function categoryScoreBadge(checks) {
    // Incomplete checks are excluded the same as not-applicable — the automated scan
    // genuinely doesn't know pass/fail for them, so they shouldn't silently drag the
    // score down (or up); they're surfaced separately as their own needs-review count.
    var scoreable = checks.filter(function (c) { return c.status !== 'not-applicable' && c.status !== 'incomplete' && c.tags.indexOf('best-practice') === -1; });
    if (scoreable.length === 0) return '<span class="cat-score cat-score-neutral">Neutral</span>';
    var pass = scoreable.filter(function (c) { return c.status === 'pass'; }).length;
    var score = Math.round((pass / scoreable.length) * 100);
    var cls = score >= 90 ? 'cat-score-good' : score >= 50 ? 'cat-score-mid' : 'cat-score-bad';
    return '<span class="cat-score ' + cls + '">Score ' + score + '%</span>';
  }

  function categorySection(category, checks) {
    var html = '<div class="cat-card" data-category="' + category + '">' +
      '<div class="cat-hdr"><h2 class="cat-name">' + CATEGORY_LABEL[category] + '</h2>' + categoryScoreBadge(checks) + '</div>';

    for (var li = 0; li < LEVEL_GROUP_ORDER.length; li++) {
      var levelKey = LEVEL_GROUP_ORDER[li];
      var groupChecks = checks.filter(function (c) {
        var isBestPractice = c.tags.indexOf('best-practice') !== -1;
        return levelKey === 'best-practice' ? isBestPractice : !isBestPractice && c.level === levelKey;
      });
      if (groupChecks.length === 0) continue;
      html += '<div class="level-group" data-level-group="' + levelKey + '">' +
        '<div class="level-hdr">' + LEVEL_GROUP_LABEL[levelKey] + '</div>';
      for (var ci = 0; ci < groupChecks.length; ci++) html += checkRow(groupChecks[ci]);
      html += '</div>';
    }
    html += '</div>';
    return html;
  }

  function attachInteractivity(root) {
    var headers = root.querySelectorAll('.row-hdr');
    for (var i = 0; i < headers.length; i++) {
      headers[i].addEventListener('click', function () {
        var body = this.parentElement.querySelector('.row-body');
        var open = !body.hidden;
        body.hidden = open;
        this.setAttribute('aria-expanded', String(!open));
        this.querySelector('.row-chevron').style.transform = open ? '' : 'rotate(180deg)';
      });
    }
    var showAllBtns = root.querySelectorAll('.show-all-btn');
    for (var j = 0; j < showAllBtns.length; j++) {
      showAllBtns[j].addEventListener('click', function () {
        var rest = document.getElementById('rest-' + this.getAttribute('data-rule'));
        rest.hidden = false;
        this.hidden = true;
      });
    }
  }

  function applyFilters() {
    var statusVal = document.getElementById('filter-status').value;
    var impactVal = document.getElementById('filter-impact').value;
    var visibleRules = 0, visibleIssues = 0;
    var catSections = document.querySelectorAll('.cat-card');
    for (var ci = 0; ci < catSections.length; ci++) {
      var cat = catSections[ci];
      var catHasVisible = false;
      var levelGroups = cat.querySelectorAll('.level-group');
      for (var lgi = 0; lgi < levelGroups.length; lgi++) {
        var lg = levelGroups[lgi];
        var rows = lg.querySelectorAll('.check-row');
        var groupHasVisible = false;
        for (var ri = 0; ri < rows.length; ri++) {
          var row = rows[ri];
          var statusMatch = statusVal === 'all' || row.getAttribute('data-status') === statusVal;
          var impactMatch = impactVal === 'all' || row.getAttribute('data-impact') === impactVal;
          var show = statusMatch && impactMatch;
          row.hidden = !show;
          if (show) {
            groupHasVisible = true;
            catHasVisible = true;
            visibleRules++;
            visibleIssues += parseInt(row.getAttribute('data-issue-count'), 10) || 0;
          }
        }
        lg.hidden = !groupHasVisible;
      }
      cat.hidden = !catHasVisible;
    }
    document.getElementById('filter-summary').textContent = 'Showing ' + visibleRules + ' check' + (visibleRules === 1 ? '' : 's') + ' (' + visibleIssues + ' affected elements)';
  }

  function renderResult(result) {
    stopLoaderLoop();
    document.getElementById('loading-view').hidden = true;
    var view = document.getElementById('results-view');
    view.hidden = false;
    document.getElementById('pdf-btn').hidden = false;

    var totalRules = result.failCount + result.passCount;
    var score = totalRules > 0 ? Math.round((result.passCount / totalRules) * 100) : 100;
    document.getElementById('sr-status').textContent =
      'Scan complete. ' + result.failCount + ' of ' + totalRules + ' checks failed. Accessibility score ' + score + ' out of 100.' +
      (result.incompleteCount ? ' ' + result.incompleteCount + ' additional check' + (result.incompleteCount === 1 ? '' : 's') + ' need manual review.' : '');
    var scanMs = Date.now() - SCAN_STARTED_AT;
    var hostname = META_PAGE_URL;
    try { hostname = new URL(META_PAGE_URL).hostname; } catch (e) {}

    var failed = result.checks.filter(function (c) { return c.status === 'fail'; });
    var totalAffected = failed.reduce(function (sum, c) { return sum + c.nodes.length; }, 0);
    var errorCount = failed.filter(function (c) { return c.level !== 'AAA' && c.tags.indexOf('best-practice') === -1; }).length;
    var warningCount = failed.filter(function (c) { return c.level === 'AAA'; }).length;
    var noticeCount = failed.filter(function (c) { return c.level !== 'AAA' && c.tags.indexOf('best-practice') !== -1; }).length;

    var wcagLevel = computeWcagLevel(result.checks);

    var html = '';
    var isGood = score >= 90;

    html += '<div class="hero-card">' +
      '<div class="hero-banner">' +
      (META_HERO_IMAGE ? '<img class="hero-banner-img" src="' + esc(META_HERO_IMAGE) + '" alt="" onerror="this.remove()">' : '') +
      '<div class="hero-banner-fade"></div>' +
      '</div>' +
      '<div class="hero-body">' +
      '<div class="hero-icon-badge ' + (isGood ? 'badge-good' : 'badge-bad') + '">' +
      (isGood
        ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg>'
        : '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M12 7v6"/><line x1="12" y1="17" x2="12" y2="17"/></svg>') +
      '</div>' +
      '<p class="hero-label">Scan results for <strong>' + esc(hostname) + '</strong></p>' +
      '<h1 class="hero-heading">' + heroHeadline(score) + '</h1>' +
      '<div class="hero-pill">' + result.passCount + ' of ' + totalRules + ' applicable checks passed' + (result.notApplicableCount ? ' &middot; ' + result.notApplicableCount + ' not applicable' : '') + (result.incompleteCount ? ' &middot; ' + result.incompleteCount + ' need review' : '') + '</div>' +
      '<div class="hero-stats">' +
      '<div class="hero-stat"><span class="hero-stat-label">WCAG Level</span><strong>' + esc(wcagLevel) + '</strong></div>' +
      '<div class="hero-stat"><span class="hero-stat-label">Tests Passed</span><strong>' + result.passCount + '/' + totalRules + '</strong></div>' +
      // "Applicable" checks (pass+fail) undercounts what the scanner actually ran —
      // not-applicable and needs-review checks are real work too, just not
      // scoreable — so this total is checks.length (every rule that ran), not
      // totalRules, to make "how many checks does this scanner even have" legible
      // at a glance instead of only inferable by adding up three other numbers.
      '<div class="hero-stat"><span class="hero-stat-label">Checks Run</span><strong>' + result.checks.length + '</strong></div>' +
      '<div class="hero-stat"><span class="hero-stat-label">Scan Time</span><strong>' + scanMs + 'ms</strong></div>' +
      '</div>' +
      '</div></div>';

    var errorGlyph = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="m7 7 10 10m0-10L7 17"/></svg>';
    var warningGlyph = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4 3 20h18L12 4z"/><path d="M12 10.5v4"/><line x1="12" y1="17" x2="12" y2="17"/></svg>';
    var noticeGlyph = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><line x1="12" y1="8" x2="12" y2="8"/></svg>';
    var reviewGlyph = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M12 7v6"/><line x1="12" y1="16.5" x2="12" y2="16.5"/></svg>';

    html += '<div class="issue-cards-row">' +
      '<div class="issue-card"><div class="issue-card-icon icon-error">' + errorGlyph + '</div>' +
      '<p class="issue-card-title">' + errorCount + ' Error' + (errorCount === 1 ? '' : 's') + '</p>' +
      '<p class="issue-card-desc">Critical WCAG A/AA failures that block access for assistive-tech users.</p></div>' +
      '<div class="issue-card"><div class="issue-card-icon icon-warning">' + warningGlyph + '</div>' +
      '<p class="issue-card-title">' + warningCount + ' Warning' + (warningCount === 1 ? '' : 's') + '</p>' +
      '<p class="issue-card-desc">WCAG AAA failures — stricter checks beyond the standard compliance bar.</p></div>' +
      '<div class="issue-card"><div class="issue-card-icon icon-notice">' + noticeGlyph + '</div>' +
      '<p class="issue-card-title">' + noticeCount + ' Notice' + (noticeCount === 1 ? '' : 's') + '</p>' +
      '<p class="issue-card-desc">Best-practice gaps that aren’t scored but are worth fixing.</p></div>' +
      '<div class="issue-card"><div class="issue-card-icon icon-review">' + reviewGlyph + '</div>' +
      '<p class="issue-card-title">' + result.incompleteCount + ' Need' + (result.incompleteCount === 1 ? 's' : '') + ' Review</p>' +
      '<p class="issue-card-desc">Elements an automated scan can’t reliably judge (e.g. text over a background image) — check these by hand.</p></div>' +
      '</div>';

    html += '<div class="filter-row">' +
      '<label class="sr-only" for="filter-status">Filter by status</label>' +
      '<select id="filter-status"><option value="all">All Statuses</option><option value="fail">Failed</option><option value="incomplete">Needs Review</option><option value="pass">Passed</option><option value="not-applicable">Not Applicable</option></select>' +
      '<label class="sr-only" for="filter-impact">Filter by impact level</label>' +
      '<select id="filter-impact"><option value="all">All Impact Levels</option><option value="critical">Critical</option><option value="serious">Serious</option><option value="moderate">Moderate</option><option value="minor">Minor</option></select>' +
      '<span class="filter-summary" id="filter-summary">Showing ' + totalRules + ' check' + (totalRules === 1 ? '' : 's') + ' (' + totalAffected + ' affected elements)</span>' +
      '</div>';

    html += '<div id="cat-list">';
    for (var oi = 0; oi < CATEGORY_ORDER.length; oi++) {
      var cat = CATEGORY_ORDER[oi];
      var catChecks = result.checks.filter(function (c) { return c.category === cat; });
      if (catChecks.length === 0) continue;
      html += categorySection(cat, catChecks);
    }
    html += '</div>';

    var disclaimer = '<p class="disclaimer">This is an automated scan &mdash; it catches roughly 30&ndash;50% of WCAG issues by ' +
      'industry consensus (the same limit every automated tool, including axe-core, WAVE and Lighthouse, states about ' +
      'itself). A passing scan is not a WCAG conformance certification; issues like alt-text quality, reading level, or ' +
      'keyboard-trap behavior need a human reviewer. See <a href="https://www.w3.org/WAI/test-evaluate/" target="_blank" rel="noopener noreferrer">W3C\\'s guide to manual accessibility evaluation</a> for what to check next.</p>';

    var footer = '<footer>&copy; ' + new Date().getFullYear() + ' AccessPath. Free, open-source, self-hosted. Built for WCAG compliance.</footer>';

    view.innerHTML = html + disclaimer + footer;

    attachInteractivity(view);
    document.getElementById('filter-status').addEventListener('change', applyFilters);
    document.getElementById('filter-impact').addEventListener('change', applyFilters);
  }

  window.addEventListener('message', function (e) {
    if (!e.data || e.data.source !== 'accesspath-audit') return;
    if (e.data.type === 'progress') setProgress(e.data.completed, e.data.total);
    if (e.data.type === 'result') renderResult(e.data.result);
  });

  function requestClose() {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ source: 'accesspath-audit', type: 'close' }, '*');
    }
  }
  document.getElementById('close-btn').addEventListener('click', requestClose);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') requestClose();
  });

  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ source: 'accesspath-audit', type: 'ready' }, '*');
  }
})();
<\/script>
</body>
</html>`}const Ci=`
  :root {
    --brand: __BRAND__;
    /* AccessPath brand tokens (docs/brand.md) — same palette the widget panel and
       public site use, so the report reads as part of the product, not a bolt-on. */
    --ap-ink: #040D29;
    --ap-ink-secondary: #3C4255;
    --ap-text-muted: #6F7580;
    --ap-canvas: #FDFDFD;
    --ap-surface: #FFFFFF;
    --ap-surface-soft: #F4F1F9;
    --ap-violet-soft: #F0EDFF;
    --ap-violet-glow: #E5DCF9;
    --ap-border: #E8E7ED;
    --ap-border-strong: #D8D7E2;
  }
  * { box-sizing: border-box; }
  html, body { height: 100%; }
  body {
    margin: 0;
    font-family: Geist, Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    background: var(--ap-canvas);
    color: var(--ap-ink);
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .topbar {
    display: flex; align-items: center; justify-content: space-between; gap: 16px;
    padding: 16px 24px; border-bottom: 1px solid var(--ap-border);
    position: sticky; top: 0; background: var(--ap-surface); z-index: 1;
  }
  .topbar-actions { display: flex; align-items: center; gap: 10px; }
  .close-btn {
    width: 34px; height: 34px; border-radius: 999px; border: 1px solid var(--ap-border);
    background: var(--ap-surface); color: var(--ap-text-muted); font-size: 1.125rem; line-height: 1;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    transition: background-color 0.15s, color 0.15s;
  }
  .close-btn:hover { background: var(--ap-surface-soft); color: var(--ap-ink); }
  .brand-mark { display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 0.9375rem; color: var(--ap-ink); }
  .brand-mark img { display: block; border-radius: 5px; }
  .print-btn {
    background: var(--brand); color: #fff; border: none; border-radius: 10px;
    padding: 10px 18px; font-size: 0.875rem; font-weight: 600; cursor: pointer;
    font-family: inherit; transition: opacity 0.2s;
  }
  .print-btn:hover { opacity: 0.9; }
  .wrap { max-width: 920px; margin: 0 auto; padding: 24px 20px 80px; }

  .loading-view { display: none; align-items: center; justify-content: center; min-height: 70vh; padding: 40px 20px; }
  .loading-view:not([hidden]) { display: flex; }
  .loading-card {
    display: flex; flex-direction: column; align-items: center; text-align: center;
    max-width: 440px; width: 100%;
  }
  .loader-thumb {
    position: relative; width: 100%; max-width: 260px; aspect-ratio: 16 / 10;
    border-radius: 14px; overflow: hidden; margin-bottom: 28px;
    background: linear-gradient(135deg, var(--ap-violet-soft), var(--ap-surface-soft));
  }
  .loader-thumb-img {
    position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
    filter: saturate(0.9);
  }
  .loader-thumb-shimmer {
    position: absolute; inset: 0;
    background: linear-gradient(115deg, transparent 20%, var(--ap-violet-glow) 45%, transparent 70%);
    background-size: 250% 100%;
    animation: loader-shimmer-sweep 2.2s ease-in-out infinite;
  }
  .loader-thumb-img + .loader-thumb-shimmer {
    background: linear-gradient(115deg, transparent 20%, rgba(255, 255, 255, 0.55) 45%, transparent 70%);
    mix-blend-mode: overlay;
  }
  @keyframes loader-shimmer-sweep {
    0% { background-position: 120% 0; }
    100% { background-position: -50% 0; }
  }
  .loader-thumb-badge {
    position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
    display: inline-flex; align-items: center; justify-content: center;
    width: 30px; height: 30px; border-radius: 9px; background: var(--brand);
    box-shadow: 0 6px 16px rgba(73, 40, 243, 0.35);
    animation: loader-badge-breathe 2.2s ease-in-out infinite;
  }
  @keyframes loader-badge-breathe {
    0%, 100% { transform: translate(-50%, -50%) scale(1); }
    50% { transform: translate(-50%, -50%) scale(1.08); }
  }

  .loader-steps-viewport {
    height: 102px; width: 100%; overflow: hidden; margin-bottom: 22px;
    -webkit-mask-image: linear-gradient(to bottom, transparent, black 34%, black 66%, transparent);
    mask-image: linear-gradient(to bottom, transparent, black 34%, black 66%, transparent);
  }
  /* A hold-then-glide step motion, not a constant-speed ticker: the list dwells on each
     centered label for ~1.3s, then eases smoothly to the next one — three stops per
     6s cycle (translateY 0 / -34px / -68px), landing on -102px exactly one duplicated
     set below its start so the reset is invisible and the loop never visibly jumps.
     ease-in-out on an animation with unmoving keyframe pairs (0%→22%, 33%→55%, etc.)
     only affects the glide segments in between, which is what gives each stop its
     settle-in/settle-out feel instead of the whole thing sliding at one flat speed. */
  .loader-steps {
    display: flex; flex-direction: column;
    list-style: none; margin: 0; padding: 0; width: 100%;
    animation: loader-steps-scroll 6s ease-in-out infinite;
  }
  @keyframes loader-steps-scroll {
    0%, 22% { transform: translateY(0); }
    33%, 55% { transform: translateY(-34px); }
    67%, 89% { transform: translateY(-68px); }
    100% { transform: translateY(-102px); }
  }
  /* Each label brightens/grows to full strength for exactly its own hold window and
     fades for the other two — phase-shifted via animation-delay (0s / -2s / -4s, one
     per 2s segment of the 6s cycle above) so the currently-centered label is the one
     that's visibly "active", the way the old discrete step version highlighted one
     row at a time, but arrived at smoothly instead of snapping. */
  .loader-step {
    display: flex; align-items: center; justify-content: center; gap: 9px; height: 34px;
    color: var(--ap-text-muted); font-size: 0.875rem; font-weight: 500;
    opacity: 0.4; transform: scale(0.94);
    animation: loader-step-pulse 6s ease-in-out infinite;
  }
  @keyframes loader-step-pulse {
    0%, 22% { opacity: 1; color: var(--ap-ink); transform: scale(1); }
    33%, 89% { opacity: 0.4; color: var(--ap-text-muted); transform: scale(0.94); }
    100% { opacity: 1; color: var(--ap-ink); transform: scale(1); }
  }
  .loader-step-b { animation-delay: 0s; }
  .loader-step-c { animation-delay: -4s; }
  .loader-step-a { animation-delay: -2s; }

  .loading-page { color: var(--ap-text-muted); font-size: 0.8125rem; margin-top: 4px; word-break: break-all; }

  .hero-card {
    position: relative; overflow: hidden;
    background: var(--ap-surface); border: 1px solid var(--ap-border); border-radius: 18px;
    margin-bottom: 16px;
  }
  .hero-banner {
    position: relative; height: 108px;
    background: linear-gradient(135deg, var(--ap-violet-soft), var(--ap-surface-soft));
  }
  .hero-banner-img {
    position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
    filter: saturate(0.95);
  }
  .hero-banner-fade {
    position: absolute; inset: 0;
    background: linear-gradient(180deg, rgba(0, 0, 0, 0.04) 0%, var(--ap-surface) 96%);
  }
  .hero-body { position: relative; padding: 0 28px 28px; }
  .hero-icon-badge {
    display: inline-flex; align-items: center; justify-content: center;
    width: 44px; height: 44px; border-radius: 50%; margin-top: -22px; margin-bottom: 14px;
    box-shadow: 0 0 0 4px var(--ap-surface);
  }
  .badge-good { background: #15803D; }
  .badge-bad { background: #D92D20; }
  .hero-label { font-size: 0.8125rem; color: var(--ap-text-muted); margin: 0 0 4px; }
  .hero-heading { font-size: 1.5rem; margin: 0 0 14px; color: var(--ap-ink); }
  .hero-pill {
    display: inline-flex; align-items: center;
    background: var(--ap-surface-soft); border-radius: 999px;
    padding: 7px 16px; font-size: 0.8125rem; font-weight: 600; color: var(--ap-ink-secondary);
  }
  .hero-stats {
    display: flex; flex-wrap: wrap; gap: 18px 28px;
    margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--ap-border);
  }
  .hero-stat { display: flex; flex-direction: column; gap: 3px; font-size: 0.8125rem; }
  .hero-stat-label {
    font-size: 0.6875rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em;
    color: var(--ap-text-muted);
  }
  .hero-stat strong { color: var(--ap-ink); font-weight: 600; }

  .issue-cards-row {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-bottom: 16px;
  }
  .issue-card {
    background: var(--ap-surface); border: 1px solid var(--ap-border); border-radius: 14px; padding: 18px 20px;
  }
  .issue-card-icon {
    display: inline-flex; align-items: center; justify-content: center;
    width: 30px; height: 30px; border-radius: 50%; margin-bottom: 10px;
  }
  .icon-error { background: #D92D20; }
  .icon-warning { background: #C79000; }
  .icon-notice { background: #2563EB; }
  .icon-review { background: #92600A; }
  .issue-card-title { font-size: 1rem; font-weight: 700; color: var(--ap-ink); margin: 0 0 4px; }
  .issue-card-desc { font-size: 0.8125rem; color: var(--ap-text-muted); margin: 0; line-height: 1.45; }


  .filter-row {
    display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
    background: var(--ap-surface); border: 1px solid var(--ap-border); border-radius: 12px; padding: 12px 16px; margin-bottom: 16px;
  }
  .filter-row select {
    font-family: inherit; font-size: 0.8125rem; padding: 7px 10px; border-radius: 8px; border: 1px solid var(--ap-border); background: var(--ap-surface); color: var(--ap-ink-secondary);
  }
  .filter-summary { margin-left: auto; font-size: 0.8125rem; color: var(--ap-text-muted); }

  /* Each category is its own separate card — clear visual divide from the next,
     matching a standard scanner-report layout rather than one continuous flowing list. */
  .cat-card {
    background: var(--ap-surface); border: 1px solid var(--ap-border); border-radius: 16px;
    padding: 24px 26px; margin-bottom: 22px; box-shadow: 0 4px 20px rgba(4, 13, 41, 0.045);
  }
  .cat-hdr {
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
    padding-bottom: 16px; margin-bottom: 8px; border-bottom: 1px solid var(--ap-border);
  }
  .cat-name { font-size: 1rem; font-weight: 700; color: var(--ap-ink); }
  .cat-score { font-size: 0.8125rem; font-weight: 700; padding: 4px 10px; border-radius: 999px; text-transform: uppercase; letter-spacing: 0.03em; }
  .cat-score-good { background: #DCFCE7; color: #15803D; }
  .cat-score-mid { background: #FEFBEB; color: #92600A; }
  .cat-score-bad { background: #FEF2F1; color: #D92D20; }
  .cat-score-neutral { background: var(--ap-surface-soft); color: var(--ap-text-muted); }

  .level-group { margin-bottom: 8px; }
  .level-hdr { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--ap-text-muted); padding: 14px 2px 8px; }
  .level-group:first-child .level-hdr { padding-top: 0; }

  .check-row { background: var(--ap-surface); border: 1px solid var(--ap-border); border-radius: 10px; margin-bottom: 8px; overflow: visible; }
  .row-hdr {
    width: 100%; display: flex; align-items: center; gap: 12px; padding: 14px 16px;
    background: none; border: none; cursor: pointer; text-align: left; font-family: inherit;
  }
  .row-icon { flex-shrink: 0; display: flex; }
  .row-title { flex: 1; font-size: 1rem; font-weight: 500; color: var(--ap-ink); min-width: 0; }
  .row-badges { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
  .impact-badge {
    color: #fff; font-size: 0.6875rem; font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.03em; padding: 2px 7px; border-radius: 999px; flex-shrink: 0;
  }
  .row-count { flex-shrink: 0; font-size: 0.8125rem; font-weight: 600; padding: 3px 9px; border-radius: 999px; }
  .row-count-fail { color: #D92D20; background: #FEF2F1; }
  .row-count-incomplete { color: #92600A; background: #FEFBEB; }
  .row-count-pass { color: #15803D; background: #F0FDF4; }
  .row-count-na { color: var(--ap-text-muted); background: var(--ap-surface-soft); }
  .row-chevron { flex-shrink: 0; color: var(--ap-text-muted); transition: transform 0.15s; }
  .row-body { padding: 4px 16px 20px 42px; }

  /* Screen-reader-only utility — visually hidden but still announced/focusable. */
  .sr-only {
    position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
  }

  /* Visible, high-contrast focus ring on every interactive element — deliberately not
     left to the browser default, since this scanner's own "focus-outline-removed" rule
     exists precisely because that default is easy to lose track of. */
  button:focus-visible, select:focus-visible, a:focus-visible {
    outline: 2px solid var(--brand); outline-offset: 2px; border-radius: 4px;
  }

  /* Level badge + profile icons — informational labels, not controls (no tabindex; see
     levelBadgeHtml()/profileIconsHtml() above for why). Hover tooltip is a mouse-only
     bonus layered on top of the aria-label, not the only way to get the information.
     flex: 0 0 <size> (not just width/height) is what actually keeps these a fixed
     square — a flex item's default min-width:auto otherwise lets content (the "Df"
     text glyph in particular) grow the box past its set width regardless of what
     width/height say, which is why they rendered as mismatched sizes before. */
  .level-badge {
    display: inline-flex; align-items: center; justify-content: center;
    flex: 0 0 auto; height: 22px; min-width: 22px; padding: 0 5px; border-radius: 6px;
    border: 1px solid var(--ap-border); background: var(--ap-surface);
    font-size: 0.75rem; font-weight: 700; color: var(--ap-ink-secondary);
    box-sizing: border-box;
  }
  .profile-icon {
    display: inline-flex; align-items: center; justify-content: center;
    flex: 0 0 22px; width: 22px; height: 22px; border-radius: 6px;
    border: 1px solid var(--ap-border); background: var(--ap-surface); color: var(--ap-text-muted);
    box-sizing: border-box;
    /* No overflow:hidden here (deliberately removed) — this element is also the
       [data-tooltip] anchor, and its ::after tooltip bubble is absolutely positioned
       *outside* this box (bottom: calc(100% + 7px), above the icon). overflow:hidden
       on the same element that hosts an escaping absolutely-positioned pseudo-element
       clips that pseudo-element too, even though it's position: absolute — this is
       exactly what silently ate the profile-icon tooltip (level-badge never had this
       property and its tooltip always worked). The 14x14 icon SVGs are already sized
       well within this 22x22 box via icons.ts/profileIconSvg(), so nothing here
       actually needs clipping. */
  }
  .profile-df { font-size: 0.75rem; font-weight: 700; line-height: 1; }
  [data-tooltip] { position: relative; }
  [data-tooltip]:hover::after {
    content: attr(data-tooltip);
    position: absolute; bottom: calc(100% + 7px); left: 50%; transform: translateX(-50%);
    background: var(--ap-ink); color: #fff; font-size: 0.75rem; font-weight: 600;
    padding: 5px 9px; border-radius: 7px; white-space: nowrap; z-index: 20; pointer-events: none;
  }
  [data-tooltip]:hover::before {
    content: ''; position: absolute; bottom: calc(100% + 2px); left: 50%; transform: translateX(-50%);
    border: 5px solid transparent; border-top-color: var(--ap-ink); z-index: 20; pointer-events: none;
  }

  .wcag-citation { font-size: 0.75rem; font-weight: 600; color: var(--ap-text-muted); margin: 16px 0 0; }

  /* Two-column expanded detail: Requirement (left, neutral card with a violet accent
     bar — no surrounding border, just background + the accent, so it doesn't compete
     visually with the status box) / status + Impacted Profiles (right, tinted to match
     the row's own status color so pass/fail/n-a is legible without re-reading text). */
  .detail-grid { display: grid; grid-template-columns: 1.3fr 1fr; gap: 18px; margin-bottom: 16px; }
  /* Plain white on both sides, no tinted fill and no accent bar — color lives only in
     the title text and the badges/chips elsewhere in the row, not in big background
     washes that made every expanded row look like a wall of color. */
  .side-block { border-radius: 10px; padding: 16px 18px; background: var(--ap-surface); border: 1px solid var(--ap-border); }
  .side-block-requirement .side-block-title { color: var(--brand); }
  .side-block-status-fail .side-block-title { color: #B42318; }
  .side-block-status-incomplete .side-block-title { color: #92600A; }
  .side-block-status-pass .side-block-title { color: #15803D; }
  .side-block-status-not-applicable .side-block-title { color: var(--ap-ink-secondary); }
  .side-block-title { font-size: 1rem; font-weight: 700; margin: 0 0 6px; }
  /* Primary reading text — the actual explanation a visitor is here to read, so it
     gets the full 1rem baseline rather than the smaller size everything else in this
     box (labels, meta) uses. */
  .side-block-body { margin: 0; color: var(--ap-ink-secondary); line-height: 1.6; font-size: 1rem; }
  .side-block-empty { margin: 0; color: var(--ap-text-muted); font-size: 0.9375rem; font-style: italic; }
  .side-divider { border: none; border-top: 1px solid rgba(4, 13, 41, 0.08); margin: 14px 0; }
  .profile-block-title { font-weight: 700; margin: 0 0 10px; color: var(--ap-ink); }
  /* Badges, not full-width rows — compact, wrap to fill the available width instead of
     stacking one per line and eating vertical space. */
  .profile-list { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
  .profile-list li {
    display: inline-flex; align-items: center; gap: 6px; font-size: 0.8125rem; font-weight: 600; color: var(--ap-ink-secondary);
    background: var(--ap-surface); border: 1px solid rgba(4, 13, 41, 0.08); border-radius: 999px; padding: 5px 12px 5px 8px;
  }
  .profile-list .profile-icon, .profile-list .profile-df { flex-shrink: 0; }
  .profile-list .profile-icon { flex-basis: 18px; width: 18px; height: 18px; border: none; background: none; }
  .learn-more { color: var(--brand); font-size: 0.8125rem; text-decoration: none; display: inline-block; margin-top: 6px; }
  .learn-more:hover { text-decoration: underline; }
  .reason-text { font-size: 1rem; color: var(--ap-ink-secondary); line-height: 1.6; margin: 0; }

  /* Inline code mentions inside prose (e.g. "the <meta http-equiv=...> tag" within a
     Requirement/Fix description) — same monospace treatment as the code blocks below,
     just inline instead of block-level. */
  .inline-code {
    font-family: 'SF Mono', ui-monospace, Menlo, Monaco, 'Cascadia Code', Consolas, monospace;
    font-size: 0.92em; font-style: normal; background: rgba(4, 13, 41, 0.06); color: var(--ap-ink);
    padding: 1px 5px; border-radius: 4px;
  }

  .affected-hdr { font-size: 0.8125rem; font-weight: 700; color: var(--ap-ink-secondary); margin: 0 0 10px; }
  .affected-list { margin: 0; padding-left: 20px; }
  .affected-list li { margin-bottom: 16px; font-size: 0.8125rem; }
  /* Code snippets: light theme (matches the rest of the page — a dark terminal-style
     block looked out of place here) with a real monospace stack and light syntax
     coloring, so they read as code at a glance instead of inheriting the body's
     sans-serif font. */
  .affected-code {
    background: var(--ap-surface-soft); border: 1px solid var(--ap-border); border-radius: 7px;
    padding: 9px 12px; overflow-x: auto; margin-bottom: 6px;
  }
  .affected-code code {
    font-family: 'SF Mono', ui-monospace, Menlo, Monaco, 'Cascadia Code', Consolas, monospace;
    font-size: 0.75rem; color: var(--ap-ink-secondary); white-space: pre;
  }
  .code-tag { color: #1D4ED8; font-weight: 600; }
  .code-attr { color: #92600A; }
  .code-val { color: #15803D; }
  .affected-selector { font-size: 0.75rem; color: var(--ap-text-muted); margin-bottom: 6px; font-family: ui-monospace, Menlo, Monaco, Consolas, monospace; }
  .affected-fix { font-size: 0.9375rem; color: var(--ap-ink-secondary); font-style: italic; line-height: 1.5; }
  .affected-fix em { font-style: normal; font-weight: 700; color: var(--ap-text-muted); }
  .show-all-btn {
    background: none; border: 1px solid var(--ap-border); border-radius: 8px; padding: 7px 14px;
    font-family: inherit; font-size: 0.8125rem; font-weight: 600; color: var(--brand); cursor: pointer; margin: 6px 0 10px;
  }

  .disclaimer {
    font-size: 0.8125rem; line-height: 1.6; color: var(--ap-text-muted); margin-top: 20px;
    padding: 14px 16px; background: var(--ap-surface); border: 1px solid var(--ap-border); border-radius: 12px;
  }
  .disclaimer a { color: var(--brand); }
  footer { margin-top: 20px; padding: 16px 0; text-align: center; font-size: 0.8125rem; color: var(--ap-text-muted); }

  @media (max-width: 640px) {
    .detail-grid { grid-template-columns: 1fr; }
  }

  @media (prefers-reduced-motion: reduce) {
    .row-chevron { transition: none !important; }
    .loader-thumb-shimmer, .loader-thumb-badge, .loader-steps, .loader-step { animation: none !important; }
  }

  @media print {
    .print-btn, .close-btn, .topbar, .filter-row, .show-all-btn { display: none; }
    body { background: #fff; }
    .row-body, .affected-list-rest { display: block !important; }
    .check-row, .cat-card { break-inside: avoid; }
  }
`;function Si(e){const t=new WeakMap;function i(r){t.has(r)||t.set(r,r.muted),r.muted=!0}function n(r){r instanceof HTMLMediaElement&&i(r),r.querySelectorAll("audio, video").forEach(i)}n(e);const a=new MutationObserver(r=>{for(const s of r)for(const o of s.addedNodes)o instanceof Element&&n(o)});return a.observe(e,{childList:!0,subtree:!0}),{destroy(){a.disconnect(),e.querySelectorAll("audio, video").forEach(r=>{const s=t.get(r);s!==void 0&&(r.muted=s)})}}}const pa=[["q","w","e","r","t","y","u","i","o","p"],["a","s","d","f","g","h","j","k","l"],["z","x","c","v","b","n","m"]],Li=["1","2","3","4","5","6","7","8","9","0"];function ua(e){return e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||!!(e!=null&&e.isContentEditable)}function Ei(e){let t=ua(document.activeElement)?document.activeElement:null,i=!1,n=!1;const a=[];function r(v){return i||n?v.toUpperCase():v}function s(){for(const{btn:v,char:w}of a)v.textContent=r(w)}function o(v){if(t){if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement){const w=t,B=w.selectionStart??w.value.length,N=w.selectionEnd??w.value.length;w.value=w.value.slice(0,B)+v+w.value.slice(N),w.selectionStart=w.selectionEnd=B+v.length,w.dispatchEvent(new Event("input",{bubbles:!0}))}else document.execCommand("insertText",!1,v);t.focus()}}function d(){if(t){if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement){const v=t,w=v.selectionStart??v.value.length,B=v.selectionEnd??v.value.length,N=w===B?Math.max(0,w-1):w;v.value=v.value.slice(0,N)+v.value.slice(B),v.selectionStart=v.selectionEnd=N,v.dispatchEvent(new Event("input",{bubbles:!0}))}else document.execCommand("delete");t.focus()}}function l(){if(!t)return;if(t instanceof HTMLTextAreaElement){o(`
`);return}const v={key:"Enter",code:"Enter",bubbles:!0,cancelable:!0};t.dispatchEvent(new KeyboardEvent("keydown",v)),t.dispatchEvent(new KeyboardEvent("keyup",v))}function p(v){o(r(v)),n&&(n=!1,O.classList.remove("act"),s())}const g=document.createElement("div");g.className="a11y-vkb";const f=document.createElement("div");f.className="a11y-vkb-hdr";const b=document.createElement("span");b.textContent="Virtual Keyboard";const y=document.createElement("span");y.className="a11y-vkb-hint";const A=document.createElement("button");A.type="button",A.className="a11y-vkb-close",A.setAttribute("aria-label","Close virtual keyboard"),A.textContent="×",A.addEventListener("pointerdown",v=>v.preventDefault()),A.addEventListener("click",e),f.append(b,y,A),g.appendChild(f);function R(){g.classList.toggle("a11y-vkb--no-target",!t),y.textContent=t?"":"Click a text field to type into"}function M(v){const w=v.target;g.contains(w)||(t=ua(w)?w:t,R())}document.addEventListener("focusin",M,!0);function T(v,w,B=""){const N=document.createElement("button");return N.type="button",N.className=B?`a11y-vkb-key ${B}`:"a11y-vkb-key",N.textContent=v,N.addEventListener("pointerdown",te=>te.preventDefault()),N.addEventListener("click",w),N}function P(v){const w=T(r(v),()=>p(v));return a.push({btn:w,char:v}),w}const j=document.createElement("div");j.className="a11y-vkb-row";for(const v of Li)j.appendChild(T(v,()=>o(v)));j.appendChild(T("⌫",d,"a11y-vkb-key--back")),g.appendChild(j);for(const v of pa){const w=document.createElement("div");w.className="a11y-vkb-row";for(const B of v)w.appendChild(P(B));v===pa[1]&&w.appendChild(T("Enter",l,"a11y-vkb-key--enter")),g.appendChild(w)}const O=T("⇧",()=>{n=!n,O.classList.toggle("act",n),s()},"a11y-vkb-key--shift"),W=T("Caps",()=>{i=!i,W.classList.toggle("act",i),s()},"a11y-vkb-key--caps"),U=document.createElement("div");return U.className="a11y-vkb-row",U.append(O,W,T(",",()=>o(",")),T("Space",()=>o(" "),"a11y-vkb-key--space"),T(".",()=>o(".")),T("?",()=>o("?")),T("!",()=>o("!"))),g.appendChild(U),R(),document.documentElement.appendChild(g),{destroy(){document.removeEventListener("focusin",M,!0),g.remove()}}}function Ri(e){const t=zi(e)??{r:255,g:255,b:255};return Ni(t)<.5?{bgColor:"#0b0b0f",textColor:"#f5f5f7"}:{bgColor:"#ffffff",textColor:"#111111"}}function zi(e){for(let t=e;t;t=t.parentElement){const i=Ti(getComputedStyle(t).backgroundColor);if(i&&i.a!==0)return i}return null}function Ti(e){const t=e.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);return t?{r:Number(t[1]),g:Number(t[2]),b:Number(t[3]),a:t[4]===void 0?1:Number(t[4])}:null}function Ni({r:e,g:t,b:i}){const[n,a,r]=[e,t,i].map(s=>{const o=s/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)});return .2126*n+.7152*a+.0722*r}const Mi="CTRL+U",Fi="https://accesspath-6ur.pages.dev",qi=["vision","content","motion","reading","navigation"],Bi=["profiles","quick","controls","actions"];function F(e,t){e.button.classList.toggle("act",t),e.button.setAttribute("aria-pressed",String(t))}function q(e,t,i,n,a){const r=document.createElement("button");r.type="button",r.className="a11y-card",r.setAttribute("aria-pressed","false"),r.setAttribute("aria-label",i),n&&(r.dataset.tip=n);const s=document.createElement("span");s.className="a11y-card-icon",s.appendChild(e),r.appendChild(s);const o=document.createElement("span");return o.className="a11y-card-label",o.textContent=t,r.appendChild(o),r.addEventListener("click",a),{button:r}}function ce(e){const t=document.createElement("div");return t.className="a11y-cards",t.append(...e.map(i=>i.button)),t}const ha={accessibility:Ot,motion:we,contrast:xe,spacing:$e,motor:Vt,badge:Gt,logo:Ut};function Pi(e,t){const i=document.createElement("button");i.type="button",i.className="a11y-card",i.setAttribute("aria-label",e.ariaLabel??e.label);const n=document.createElement("span");n.className="a11y-card-icon",n.appendChild(e.icon?ha[e.icon]():Je()),i.appendChild(n);const a=document.createElement("span");return a.className="a11y-card-label",a.textContent=e.label,i.appendChild(a),i.addEventListener("click",()=>{t.dispatchEvent(new CustomEvent("accesspath:action",{detail:{id:e.id},bubbles:!0}))}),i}function Oi(e,t,i,n,a){const r=cn[e],s=document.createElement("button");s.type="button",s.className="a11y-profile-card",s.setAttribute("aria-pressed","false"),s.setAttribute("aria-label",i),s.dataset.tip=n,s.style.setProperty("--profile-accent",r.accent),s.style.setProperty("--profile-soft",r.soft);const o=document.createElement("span");o.className="a11y-profile-dot",o.setAttribute("aria-hidden","true");const d=document.createElement("span");d.className="a11y-profile-icon",d.appendChild(e==="dyslexia"?ba():Vn(e)??document.createElement("span"));const l=document.createElement("span");return l.className="a11y-profile-label",l.textContent=t,s.append(o,d,l),s.addEventListener("click",a),{button:s}}function Di(e){const t=document.createElement("div");return t.className="a11y-profile-grid",t.append(...e),t}let Be=0;function Ii(e,t,i){let n=t[0].value;const a=document.createElement("div");a.className="a11y-profile-card-wrap",a.appendChild(e.button);const r=Me();r.classList.add("a11y-profile-card-dd-chevron");const s=document.createElement("span");s.className="a11y-profile-card-dd-indicator",s.setAttribute("aria-hidden","true"),s.appendChild(r),e.button.appendChild(s),e.button.setAttribute("aria-haspopup","listbox"),e.button.setAttribute("aria-expanded","false");const o=document.createElement("div"),d=`accesspath-dd-${++Be}`;o.id=d,o.className="a11y-custom-select-menu a11y-profile-card-dd-menu",o.hidden=!0,o.setAttribute("role","listbox"),e.button.setAttribute("aria-controls",d);function l(y){y.composedPath().includes(a)||f()}function p(y){y.key==="Escape"&&(y.stopPropagation(),f())}function g(){o.hidden=!1,a.classList.add("open"),e.button.setAttribute("aria-expanded","true"),document.addEventListener("click",l,!0),document.addEventListener("keydown",p,!0)}function f(){o.hidden=!0,a.classList.remove("open"),e.button.setAttribute("aria-expanded","false"),document.removeEventListener("click",l,!0),document.removeEventListener("keydown",p,!0)}function b(){o.innerHTML="";for(const y of t){const A=document.createElement("button");A.type="button",A.className="a11y-custom-select-option",A.setAttribute("role","option");const R=y.value===n;A.classList.toggle("act",R),A.setAttribute("aria-selected",String(R));const M=document.createElement("span");M.textContent=y.label,A.appendChild(M),R&&A.appendChild(Wt()),A.addEventListener("click",T=>{T.stopPropagation(),n=y.value,i(y.value),f(),b()}),o.appendChild(A)}}return e.button.addEventListener("click",()=>{o.hidden?g():f()}),b(),a.append(o),{el:a,setValue(y){y!==n&&(n=y,b())}}}function ga(e,t,i,n){const a=document.createElement("div");a.className="a11y-qrow";const r=document.createElement("span");r.className="a11y-qrow-main";const s=document.createElement("span");s.className="a11y-qrow-icon",s.appendChild(e);const o=document.createElement("span");o.className="a11y-qrow-label",o.textContent=t,r.append(s,o);const d=document.createElement("button");d.type="button",d.className="a11y-switch",d.setAttribute("role","switch"),d.setAttribute("aria-checked","false"),d.setAttribute("aria-label",i);const l=document.createElement("span");return l.className="a11y-switch-thumb",d.appendChild(l),d.addEventListener("click",n),a.append(r,d),{row:a,toggle:{button:d}}}function ma(e,t){e.button.classList.toggle("act",t),e.button.setAttribute("aria-checked",String(t))}function nt(e){const t=Number(e.min),i=Number(e.max);return(Number(e.value)-t)/(i-t)*100}function X(e,t,i,n,a=0,r=100){const s=document.createElement("div");s.className=e?"a11y-qrow":"a11y-row";const o=document.createElement("span");if(o.className="a11y-qrow-main",e){const f=document.createElement("span");f.className="a11y-qrow-icon",f.appendChild(e),o.appendChild(f)}const d=document.createElement("span");d.className=e?"a11y-qrow-label":"a11y-lbl",d.textContent=t,o.appendChild(d);const l=document.createElement("input");l.type="range",l.className="a11y-range",l.min=String(a),l.max=String(r),l.step="1",l.value=String(Math.max(a,Math.min(r,0))),l.setAttribute("aria-label",i),l.style.setProperty("--val",String(nt(l)));const p=document.createElement("span");p.className="a11y-qrow-value",p.setAttribute("aria-hidden","true"),p.textContent=`${l.value}%`;const g=document.createElement("span");return g.className="a11y-qrow-controls",g.append(l,p),l.addEventListener("input",()=>{l.style.setProperty("--val",String(nt(l))),p.textContent=`${l.value}%`,n(Number(l.value))}),s.append(o,g),{row:s,input:l}}function Z(e,t){var i;const n=(i=e.parentElement)==null?void 0:i.querySelector(".a11y-qrow-value");n&&(n.textContent=`${t}%`),Number(e.value)!==t&&(e.value=String(t),e.style.setProperty("--val",String(nt(e))))}function it(e,t,i,n){const a=document.createElement("div");a.className=e?"a11y-qrow":"a11y-row";const r=document.createElement("span");if(r.className="a11y-qrow-main",e){const l=document.createElement("span");l.className="a11y-qrow-icon",l.appendChild(e),r.appendChild(l)}const s=document.createElement("span");s.className=e?"a11y-qrow-label":"a11y-lbl",s.textContent=t,r.appendChild(s);const o=document.createElement("div");o.className="a11y-seg";const d=new Map;for(const l of i){const p=document.createElement("button");p.type="button",p.className="a11y-seg-btn",p.textContent=l.label,l.ariaLabel&&(p.setAttribute("aria-label",l.ariaLabel),p.title=l.ariaLabel),p.addEventListener("click",()=>n(l.value)),d.set(l.value,p),o.appendChild(p)}return a.append(e?r:s,o),{row:a,buttons:d}}function ot(e,t,i,n){const a=document.createElement("div");a.className=e?"a11y-qrow":"a11y-row";const r=document.createElement("span");if(r.className="a11y-qrow-main",e){const p=document.createElement("span");p.className="a11y-qrow-icon",p.appendChild(e),r.appendChild(p)}const s=document.createElement("span");s.className=e?"a11y-qrow-label":"a11y-lbl",s.textContent=t,r.appendChild(s);const o=document.createElement("span");o.className="a11y-qrow-controls";const d=document.createElement("input");d.type="color",d.className="a11y-color-input",d.value="#ffffff",d.setAttribute("aria-label",t),d.addEventListener("input",()=>n(d.value));const l=document.createElement("button");return l.type="button",l.className="a11y-top-action",l.textContent=i,l.setAttribute("aria-label",`${i} — ${t}`),l.addEventListener("click",()=>n(null)),o.append(d,l),a.append(r,o),{row:a,input:d}}function Pe(e,t,i,n){const a=document.createElement("div");a.className="a11y-top-section";const r=document.createElement("div");r.className="a11y-top-hdr";const s=document.createElement("span");s.className="a11y-top-title",s.textContent=e;const o=document.createElement("span");if(o.className="a11y-info-icon",o.dataset.tip=t,o.setAttribute("aria-label",t),o.setAttribute("tabindex","0"),o.setAttribute("role","button"),o.appendChild(Je()),s.appendChild(o),r.appendChild(s),n){const d=document.createElement("button");d.type="button",d.className="a11y-top-action",d.textContent=n.label,d.addEventListener("click",n.onClick),r.appendChild(d)}return a.append(r,...i),a}function fa(e,t,i=!1){e.setAttribute("aria-expanded",String(i)),t.style.maxHeight=i?"none":"0px";function n(a){e.setAttribute("aria-expanded",String(a)),a?(t.style.maxHeight=`${t.scrollHeight}px`,t.addEventListener("transitionend",()=>{e.getAttribute("aria-expanded")==="true"&&(t.style.maxHeight="none")},{once:!0})):(t.style.maxHeight=`${t.scrollHeight}px`,t.offsetHeight,t.style.maxHeight="0px")}return e.addEventListener("click",()=>n(e.getAttribute("aria-expanded")!=="true")),{setExpanded:n}}function de(e,t,i,n,a=!1){const r=document.createElement("div");r.className="a11y-category";const s=`accesspath-category-${++Be}`,o=`${s}-title`,d=`${s}-desc`,l=document.createElement("button");l.type="button",l.className="a11y-category-hdr",l.setAttribute("aria-expanded",String(a)),l.setAttribute("aria-controls",s),l.setAttribute("aria-labelledby",o),l.setAttribute("aria-describedby",d);const p=document.createElement("span");p.className="a11y-category-icon-box",p.appendChild(e);const g=document.createElement("span");g.className="a11y-category-text";const f=document.createElement("span");f.className="a11y-category-title",f.id=o,f.textContent=t;const b=document.createElement("span");b.className="a11y-category-desc",b.id=d,b.textContent=i,g.append(f,b);const y=document.createElement("span");y.className="a11y-category-chevron",y.setAttribute("aria-hidden","true"),y.appendChild(Me()),l.append(p,g,y);const A=document.createElement("div");A.className="a11y-category-body-inner",A.append(...n);const R=document.createElement("div");return R.id=s,R.className="a11y-category-body",R.appendChild(A),fa(l,R,a),r.append(l,R),r}function Hi(e){var t,i,n;const{state:a}=e,r=e.profiles??Object.keys(se);e.side&&a.seedSideIfUnset(e.side);const s=e.container??document.documentElement,o=Nt(e.locale,e.labels),d=document.createElement("div");d.className="accesspath-panel",e.brandColor&&Xt(d,e.brandColor);const l=document.createElement("div");l.className="a11y-bd",l.addEventListener("click",()=>a.close());const p=document.createElement("div");p.className=a.side==="left"?"a11y-pnl a11y-pnl--left":"a11y-pnl",p.setAttribute("role","dialog"),p.setAttribute("aria-modal","true"),p.setAttribute("aria-label",o.header.dialogAria),p.addEventListener("click",c=>c.stopPropagation());const g=document.createElement("div");g.id=`accesspath-status-${++Be}`,g.className="a11y-sr-only",g.setAttribute("role","status"),g.setAttribute("aria-live","polite"),p.appendChild(g);let f;function b(c){g.textContent="",clearTimeout(f),f=setTimeout(()=>{g.textContent=c},60)}(gi(a.storageKey)??e.isDarkTheme??!1)&&p.classList.add("dark");const y=document.createElement("div");y.className="a11y-hdr";const A=document.createElement("span");A.className="a11y-hdr-title",A.textContent=o.header.title;const R=document.createElement("span");R.className="a11y-hdr-shortcut",R.textContent=o.header.shortcutSuffix(Mi),A.appendChild(R);const M=document.createElement("button");M.type="button",M.className="a11y-theme-btn";function T(){const c=p.classList.contains("dark");M.innerHTML="",M.appendChild(c?ei():ti()),M.setAttribute("aria-label",c?o.header.themeToggle.toLight:o.header.themeToggle.toDark)}M.addEventListener("click",()=>{const c=!p.classList.contains("dark");p.classList.toggle("dark",c),hi(a.storageKey,c),T()}),T();const P=document.createElement("button");P.type="button",P.className="a11y-side-btn";function j(){P.innerHTML="",P.appendChild(_n(a.side)),P.setAttribute("aria-label",a.side==="left"?o.header.sideToggle.toRight:o.header.sideToggle.toLeft)}P.addEventListener("click",()=>a.setSide(a.side==="left"?"right":"left")),j();const O=document.createElement("button");O.type="button",O.className="a11y-close-btn",O.setAttribute("aria-label",o.header.closeAria),O.appendChild(Dt()),O.addEventListener("click",()=>a.close());const W=document.createElement("div");W.className="a11y-hdr-actions",W.append(P,M,O),y.append(A,W);const U=document.createElement("div");U.className="a11y-body";const v=new Map,w=[];let B=null;for(const c of r){const u=Oi(c,o.profiles.names[c],o.profiles.applyAria(o.profiles.names[c]),o.profiles.descriptions[c],c==="colorblind"?()=>{}:()=>{a.applyProfile(c);const x=o.profiles.names[c];b(a.activeProfiles.includes(c)?o.announce.profileOn(x):o.announce.profileOff(x))});if(v.set(c,u),c==="colorblind"){const x=Ii(u,[{value:"none",label:o.vision.colorBlindSim.none},{value:"protanopia",label:o.vision.colorBlindSim.protanopia},{value:"deuteranopia",label:o.vision.colorBlindSim.deuteranopia},{value:"tritanopia",label:o.vision.colorBlindSim.tritanopia},{value:"achromatopsia",label:o.vision.colorBlindSim.achromatopsia}],L=>a.setColorBlindSim(L));B=x,w.push(x.el)}else w.push(u.button)}const N=Pe(o.profiles.title,o.profiles.hint,[Di(w)],{label:o.profiles.reset,onClick:()=>nn()}),te=X(It(),o.quick.textSize.label,o.quick.textSize.aria,c=>a.setFontSizeLevel(c)),C=X(xe(),o.quick.contrast.label,o.quick.contrast.aria,c=>a.setContrastLevel(c)),E=X($e(),o.quick.spacing.label,o.quick.spacing.aria,c=>a.setSpacingLevel(c)),z=X(Un(),o.quick.lineHeight.label,o.quick.lineHeight.aria,c=>a.setLineHeightLevel(c)),I=X(Ht(),o.quick.saturation.label,o.quick.saturation.aria,c=>a.setSaturationLevel(c),-100,100),pe=ga(we(),o.quick.pauseAnimations.label,o.quick.pauseAnimations.aria,()=>a.toggle("reduceMotion")),Oe=Pe(o.quick.title,o.quick.hint,[te.row,C.row,E.row,z.row,I.row,pe.row]),De=q(Gn(),o.vision.invertColors.label,o.vision.invertColors.aria,o.vision.invertColors.hint,()=>a.toggle("invertColors")),ue=q(Ht(),o.vision.monochrome.label,o.vision.monochrome.aria,o.vision.monochrome.hint,()=>a.toggle("monochrome")),Ae=it(xe(),o.vision.contrastMode.label,[{value:"default",label:o.vision.contrastMode.default},{value:"light",label:o.vision.contrastMode.light},{value:"dark",label:o.vision.contrastMode.dark},{value:"high",label:o.vision.contrastMode.high},{value:"smart",label:o.vision.contrastMode.smart}],c=>{if(a.setContrastMode(c),c==="smart"){const{bgColor:u,textColor:x}=Ri(s);a.setBgColor(u),a.setTextColor(x)}}),Ie=de(xe(),o.vision.title,o.vision.desc,[ce([De,ue]),Ae.row]),La=X(null,o.quick.textSize.label,o.quick.textSize.aria,c=>a.setFontSizeLevel(c)),Ea=q(ba(),o.content.dyslexia.label,o.content.dyslexia.aria,o.content.dyslexia.hint,()=>a.toggle("dyslexia")),Ra=q(Qn(),o.content.tooltips.label,o.content.tooltips.aria,o.content.tooltips.hint,()=>a.toggle("showTooltips")),za=ot(Xe(),o.content.bgColor.label,o.content.colorDefault,c=>a.setBgColor(c)),Ta=ot(Xe(),o.content.textColor.label,o.content.colorDefault,c=>a.setTextColor(c)),Na=ot(Xe(),o.content.titleColor.label,o.content.colorDefault,c=>a.setTitleColor(c)),ro=de(It(),o.content.title,o.content.desc,[La.row,ce([Ea,Ra]),za.row,Ta.row,Na.row]),Ma=q(we(),o.motion.pauseAnimations.label,o.motion.pauseAnimations.aria,o.motion.pauseAnimations.hint,()=>a.toggle("reduceMotion")),Fa=q(ni(),o.motion.muteSounds.label,o.motion.muteSounds.aria,o.motion.muteSounds.hint,()=>a.toggle("muteSounds"));let ae=null;function so(){const c=a.prefs.muteSounds;c&&!ae?ae=Si(s):!c&&ae&&(ae.destroy(),ae=null)}const lo=de(we(),o.motion.title,o.motion.desc,[ce([Ma,Fa])]);let Y=!1;const $=document.createElement("p");$.className="a11y-inline-hint a11y-inline-hint--warn",$.hidden=!0,$.appendChild(Ne());const qa=document.createElement("span");$.appendChild(qa);let Ba=!1;(i=(t=navigator.brave)==null?void 0:t.isBrave)==null||i.call(t).then(c=>{Ba=c}).catch(()=>{});function Pa(){qa.textContent=(En()?Ba?o.reading.speechBrave:o.reading.speechBlocked:o.reading.speechNoVoice)||o.reading.speechBlocked,$.hidden=!1}const He=q(Ne(),o.reading.readAloud.label,o.reading.readAloud.aria,D()?o.reading.readAloud.hintSupported:o.reading.readAloud.hintUnsupported,()=>{var c;if(Y)qt(),Y=!1,ke();else{$.hidden=!0;const u=(c=window.getSelection())==null?void 0:c.toString().trim(),x=s.querySelector("main")??s,L=u&&u.length>0?u:ci(x);Y=!0,ke(),zn(L,{rateLevel:a.prefs.voiceRateLevel,pitchLevel:a.prefs.voicePitchLevel,voiceURI:a.prefs.voiceURI},()=>{Y=!1,ke()},()=>{Y=!1,ke(),Pa()})}});D()||(He.button.disabled=!0);function ke(){const c=He.button.querySelector(".a11y-card-label");c&&(c.textContent=Y?o.reading.readAloud.stopLabel:o.reading.readAloud.label),F(He,Y)}let rt=!1;const st=q(Ne(),o.reading.voiceOver.label,o.reading.voiceOver.aria,D()?o.reading.voiceOver.hint:o.reading.readAloud.hintUnsupported,()=>{$.hidden=!0,a.prefs.voiceOver||(rt=!0),a.toggle("voiceOver")});D()||(st.button.disabled=!0);let ne=null;function co(){const c=a.prefs.voiceOver;c&&!ne?(rt&&D()&&window.setTimeout(()=>{a.prefs.voiceOver&&!window.speechSynthesis.speaking&&!window.speechSynthesis.pending&&Pa()},1800),rt=!1,ne=pi(s,{play:o.reading.voiceOver.play,pause:o.reading.voiceOver.pause,restart:o.reading.voiceOver.restart,stop:o.reading.voiceOver.stop,nav:o.reading.voiceOver.nav,roleLink:o.reading.voiceOver.roleLink,roleButton:o.reading.voiceOver.roleButton,roleField:o.reading.voiceOver.roleField},()=>a.toggle("voiceOver"),()=>({rateLevel:a.prefs.voiceRateLevel,pitchLevel:a.prefs.voicePitchLevel,voiceURI:a.prefs.voiceURI}))):!c&&ne&&(ne.destroy(),ne=null)}const lt=X(null,o.reading.voiceOver.rate.label,o.reading.voiceOver.rate.aria,c=>a.setVoiceRateLevel(c)),ct=X(null,o.reading.voiceOver.pitch.label,o.reading.voiceOver.pitch.aria,c=>a.setVoicePitchLevel(c)),dt=document.createElement("div");dt.className="a11y-row";const pt=document.createElement("span");pt.className="a11y-lbl",pt.textContent=o.reading.voiceOver.voice.label;const V=document.createElement("select");V.className="a11y-voice-select",V.setAttribute("aria-label",o.reading.voiceOver.voice.aria),V.addEventListener("change",()=>a.setVoiceURI(V.value||null)),dt.append(pt,V);function ut(){const c=a.prefs.voiceURI??"";V.replaceChildren();const u=document.createElement("option");u.value="",u.textContent=o.reading.voiceOver.voice.default,V.appendChild(u);for(const x of di()){const L=document.createElement("option");L.value=x.voiceURI,L.textContent=`${x.name} (${x.lang})`,V.appendChild(L)}V.value=c}ut(),D()?window.speechSynthesis.addEventListener("voiceschanged",ut):(lt.input.disabled=!0,ct.input.disabled=!0,V.disabled=!0);const Oa=q(Xn(),o.reading.highlightLinks.label,o.reading.highlightLinks.aria,o.reading.highlightLinks.hint,()=>a.toggle("highlightLinks")),Da=q(Zn(),o.reading.hideImages.label,o.reading.hideImages.aria,o.reading.hideImages.hint,()=>a.toggle("hideImages")),Ia=q(Yn(),o.reading.bigCursor.label,o.reading.bigCursor.aria,o.reading.bigCursor.hint,()=>a.toggle("bigCursor")),Ha=q(ji(),o.reading.highlightTitles.label,o.reading.highlightTitles.aria,o.reading.highlightTitles.hint,()=>a.toggle("highlightTitles")),ja=q(ai(),o.reading.highlightHover.label,o.reading.highlightHover.aria,o.reading.highlightHover.hint,()=>a.toggle("highlightHover")),Wa=q(Ke(),o.reading.highlightFocus.label,o.reading.highlightFocus.aria,o.reading.highlightFocus.hint,()=>a.toggle("highlightFocus")),Va=it(null,o.reading.cursorColor.label,[{value:"black",label:o.reading.cursorColor.black},{value:"white",label:o.reading.cursorColor.white}],c=>a.setCursorColor(c)),Ga=it(null,o.reading.textAlign.label,[{value:"default",label:o.reading.textAlign.default},{value:"left",label:o.reading.textAlign.left},{value:"center",label:o.reading.textAlign.center},{value:"right",label:o.reading.textAlign.right}],c=>a.setTextAlign(c)),Ua=q(jt(),o.reading.dictionary.label,o.reading.dictionary.aria,o.reading.dictionary.hint,()=>a.toggle("dictionaryEnabled")),he=document.createElement("p");he.className="a11y-inline-hint",he.hidden=!0,he.appendChild(jt());const $a=document.createElement("span");$a.textContent=o.reading.dictionary.activeHint,he.appendChild($a);const Ka={lookingUp:o.reading.dictionary.lookingUp,noDefinition:o.reading.dictionary.noDefinition,timedOut:o.reading.dictionary.timedOut};let Ce=!1;function ht(){var c,u;const x=(c=window.getSelection())==null?void 0:c.toString().trim();if(!x||/\s/.test(x))return;const L=(u=window.getSelection())!=null&&u.rangeCount?window.getSelection().getRangeAt(0):null,H=L==null?void 0:L.getBoundingClientRect();H&&(Fn(d,x,H,Ka),Mn(x).then(G=>qn(x,G,Ka)))}function po(){const c=a.prefs.dictionaryEnabled;he.hidden=!c,c&&!Ce?(s.addEventListener("dblclick",ht),Ce=!0):!c&&Ce&&(s.removeEventListener("dblclick",ht),Ce=!1,ye())}let Q=null;function Ja(){Q==null||Q.destroy(),Q=null,Za()}const Xa=ga(ii(),o.reading.virtualKeyboard.label,o.reading.virtualKeyboard.aria,()=>{Q?Ja():(Q=Ei(Ja),Za())});function Za(){ma(Xa.toggle,Q!==null)}const uo=de(Ne(),o.reading.title,o.reading.desc,[ce([He,st,Ua,Oa,Ha,ja,Wa,Da,Ia]),$,he,lt.row,ct.row,dt,Va.row,Ga.row,Xa.row]),Se=document.createElement("div");Se.className="a11y-heading-list";function ho(){Se.innerHTML="";const c=Tn(s);if(c.length===0){const u=document.createElement("p");u.className="a11y-heading-empty",u.textContent=o.navigation.noHeadings,Se.appendChild(u);return}for(const u of c){const x=document.createElement("button");x.type="button",x.className=`a11y-heading-item a11y-heading-h${u.level}`,x.title=o.navigation.jumpToHeading(u.text);const L=document.createElement("span");L.className="a11y-heading-level",L.textContent=`H${u.level}`,L.setAttribute("aria-hidden","true"),x.appendChild(L);const H=document.createElement("span");H.className="a11y-heading-text",H.textContent=u.text,x.appendChild(H);const G=document.createElement("span");G.className="a11y-heading-chevron",G.appendChild(Me()),x.appendChild(G),x.addEventListener("click",()=>{u.el.hasAttribute("tabindex")||u.el.setAttribute("tabindex","-1"),u.el.scrollIntoView({behavior:"smooth",block:"start"}),u.el.focus({preventScroll:!0})}),Se.appendChild(x)}}ho();const Ya=q(Ke(),o.navigation.readingGuide.label,o.navigation.readingGuide.aria,o.navigation.readingGuide.hint,()=>a.toggle("readingGuide"));let ie=null;function go(){const c=a.prefs.readingGuide;c&&!ie?ie=In():!c&&ie&&(ie.destroy(),ie=null)}const mo=de(Ke(),o.navigation.title,o.navigation.desc,[ce([Ya]),Se]);let gt=a.prefs.showTooltips;function fo(){const c=a.prefs.showTooltips;c&&!gt&&On(s),!c&&gt&&Dn(s),gt=c}const mt=document.createElement("div");mt.className="a11y-top-hdr a11y-top-hdr--plain";const ft=document.createElement("span");ft.className="a11y-top-title",ft.textContent=o.allControlsTitle,mt.appendChild(ft);const bo={vision:Ie,content:ro,motion:lo,reading:uo,navigation:mo},bt=document.createElement("div");bt.className="a11y-categories",bt.append(...(e.controlCategories??qi).map(c=>bo[c]));const vt=document.createElement("div");vt.className="a11y-top-section",vt.append(mt,bt);const Qa=(n=e.actions)!=null&&n.length?Pe(o.actions.title,o.actions.hint,[ce(e.actions.map(c=>({button:Pi(c,s)})))]):null,ge=document.createElement("div");ge.className="a11y-audit-results";let K={kind:"idle"};function yt(){if(ge.innerHTML="",K.kind==="idle"||K.kind==="scanning"||K.kind==="error"){const L=document.createElement("p");L.className="a11y-audit-empty",L.textContent=K.kind==="scanning"?o.audit.scanning:K.kind==="error"?o.audit.scanFailed:o.audit.idleHint,ge.appendChild(L);return}const{result:c}=K,u=document.createElement("p");u.className="a11y-audit-summary",u.textContent=o.audit.summary(c.failCount,c.passCount,c.notApplicableCount),ge.appendChild(u);const x=document.createElement("p");x.className="a11y-audit-checked",x.textContent=o.audit.checkedCount(c.checkedElementCount),ge.appendChild(x)}yt();async function vo(){K={kind:"scanning"},yt();try{K={kind:"done",result:await yi(s,{pageTitle:document.title||location.hostname,pageUrl:location.href,brandColor:e.brandColor})}}catch{K={kind:"error"}}yt()}const yo=Pe(o.audit.title,o.audit.hint,[ge],{label:o.audit.scanButton,onClick:()=>void vo()});function xo(c){const u=document.createElement("div");c.render(u);const x=c.icon?ha[c.icon]():Je(),L=de(x,c.title,c.description??"",[u],!0),H=document.createElement("div");return H.className="a11y-categories",H.appendChild(L),H}const oe=new Map;oe.set("profiles",N),oe.set("quick",Oe),oe.set("controls",vt),Qa&&oe.set("actions",Qa),oe.set("audit",yo);for(const c of e.customSections??[])oe.set(c.id,xo(c));const wo=(e.sections??Bi).map(c=>oe.get(c)).filter(c=>!!c),je=document.createElement("div");je.className="a11y-chips";function Ao(){const c=a.prefs,u=[];return c.fontSizeLevel>0&&u.push({label:o.activeBand.textSize(c.fontSizeLevel),clear:()=>a.setFontSizeLevel(0)}),c.contrastLevel>0&&u.push({label:o.activeBand.contrast(c.contrastLevel),clear:()=>a.setContrastLevel(0)}),c.invertColors&&u.push({label:o.activeBand.invertColors,clear:()=>a.toggle("invertColors")}),c.saturationLevel!==0&&u.push({label:o.activeBand.saturation(c.saturationLevel),clear:()=>a.setSaturationLevel(0)}),c.spacingLevel>0&&u.push({label:o.activeBand.spacing(c.spacingLevel),clear:()=>a.setSpacingLevel(0)}),c.lineHeightLevel>0&&u.push({label:o.activeBand.lineHeight(c.lineHeightLevel),clear:()=>a.setLineHeightLevel(0)}),c.dyslexia&&u.push({label:o.activeBand.dyslexia,clear:()=>a.toggle("dyslexia")}),c.reduceMotion&&u.push({label:o.activeBand.pauseAnimations,clear:()=>a.toggle("reduceMotion")}),c.highlightLinks&&u.push({label:o.activeBand.highlightLinks,clear:()=>a.toggle("highlightLinks")}),c.hideImages&&u.push({label:o.activeBand.hideImages,clear:()=>a.toggle("hideImages")}),c.bigCursor&&u.push({label:o.activeBand.bigCursor,clear:()=>a.toggle("bigCursor")}),c.textAlign!=="default"&&u.push({label:o.activeBand.textAlign(c.textAlign),clear:()=>a.setTextAlign("default")}),c.dictionaryEnabled&&u.push({label:o.activeBand.dictionary,clear:()=>a.toggle("dictionaryEnabled")}),c.showTooltips&&u.push({label:o.activeBand.tooltips,clear:()=>a.toggle("showTooltips")}),c.readingGuide&&u.push({label:o.activeBand.readingGuide,clear:()=>a.toggle("readingGuide")}),c.highlightTitles&&u.push({label:o.activeBand.highlightTitles,clear:()=>a.toggle("highlightTitles")}),c.highlightHover&&u.push({label:o.activeBand.highlightHover,clear:()=>a.toggle("highlightHover")}),c.highlightFocus&&u.push({label:o.activeBand.highlightFocus,clear:()=>a.toggle("highlightFocus")}),c.monochrome&&u.push({label:o.activeBand.monochrome,clear:()=>a.toggle("monochrome")}),c.muteSounds&&u.push({label:o.activeBand.muteSounds,clear:()=>a.toggle("muteSounds")}),c.voiceOver&&u.push({label:o.activeBand.voiceOver,clear:()=>a.toggle("voiceOver")}),c.colorBlindSim!=="none"&&u.push({label:o.activeBand.colorBlindSim(c.colorBlindSim),clear:()=>a.setColorBlindSim("none")}),c.bgColor&&u.push({label:o.activeBand.bgColor,clear:()=>a.setBgColor(null)}),c.textColor&&u.push({label:o.activeBand.textColor,clear:()=>a.setTextColor(null)}),c.titleColor&&u.push({label:o.activeBand.titleColor,clear:()=>a.setTitleColor(null)}),c.contrastMode!=="default"&&u.push({label:o.activeBand.contrastMode(c.contrastMode),clear:()=>a.setContrastMode("default")}),u}U.append(...wo);const xt=document.createElement("div");xt.className="a11y-ftr";const wt=document.createElement("div");wt.className="a11y-ftr-status";const Le=document.createElement("span");Le.className="a11y-ftr-status-info",Le.appendChild(Wt());const _a=document.createElement("span");_a.textContent=o.footer.synced,Le.appendChild(_a);const en=`accesspath-active-chips-${++Be}`,_=document.createElement("button");_.type="button",_.className="a11y-ftr-status-toggle",_.hidden=!0,_.setAttribute("aria-controls",en);const We=document.createElement("span");We.className="a11y-ftr-status-toggle-chevron",We.setAttribute("aria-hidden","true"),We.appendChild(Me());const tn=document.createElement("span");_.append(We,tn);const me=document.createElement("button");me.type="button",me.className="a11y-ftr-reset-btn",me.appendChild(jn());const At=document.createElement("span");At.textContent=o.footer.reset,me.appendChild(At),me.addEventListener("click",()=>nn()),wt.append(Le,_,me);const Ee=document.createElement("div");Ee.id=en,Ee.className="a11y-ftr-chips-wrap",Ee.appendChild(je);const ko=fa(_,Ee,!1);function Co(){const c=Ao(),u=c.length;Le.hidden=u>0,_.hidden=u===0,tn.textContent=o.activeBand.count(u),At.textContent=u>0?o.activeBand.clearAll:o.footer.reset,u===0&&ko.setExpanded(!1),je.innerHTML="";for(const x of c){const L=document.createElement("span");L.className="a11y-chip";const H=document.createElement("span");H.textContent=x.label;const G=document.createElement("button");G.type="button",G.className="a11y-chip-remove",G.setAttribute("aria-label",o.activeBand.removeAria(x.label)),G.textContent="✕",G.addEventListener("click",x.clear),L.append(H,G),je.appendChild(L)}}const fe=document.createElement("a");fe.className="a11y-ftr-brand",fe.href=Fi,fe.target="_blank",fe.rel="noopener noreferrer";const Re=document.createElement("img");Re.className="a11y-ftr-brand-mark",Re.src=Ue,Re.alt="",Re.setAttribute("aria-hidden","true");const an=document.createElement("span");an.textContent=o.footer.poweredBy,fe.append(Re,an);const ee=e.reportUrl?document.createElement("a"):null;ee&&(ee.className="a11y-ftr-link",ee.href=e.reportUrl,ee.target="_blank",ee.rel="noopener noreferrer",ee.textContent=o.footer.reportProblem),xt.append(wt,Ee,...ee?[ee]:[],fe),p.append(y,U,xt),d.append(l,p),Pn(d).attachAll();function nn(){qt(),Y=!1,ke(),a.reset(),b(o.announce.reset)}function kt(c,u){for(const[x,L]of c.buttons)L.classList.toggle("act",x===u)}const on=xn(p,{onEscape:()=>a.close()});function rn(c){!c.ctrlKey||c.metaKey||c.altKey||c.key.toLowerCase()!=="u"||(c.preventDefault(),a.isOpen?a.close():a.open())}document.addEventListener("keydown",rn);function sn(){p.classList.toggle("open",a.isOpen),p.classList.toggle("a11y-pnl--left",a.side==="left"),l.classList.toggle("show",a.isOpen),a.isOpen||($.hidden=!0),j(),Z(te.input,a.prefs.fontSizeLevel),Z(La.input,a.prefs.fontSizeLevel),Z(I.input,a.prefs.saturationLevel),Z(C.input,a.prefs.contrastLevel),Z(E.input,a.prefs.spacingLevel),Z(z.input,a.prefs.lineHeightLevel),ma(pe.toggle,a.prefs.reduceMotion),F(De,a.prefs.invertColors),F(Ea,a.prefs.dyslexia),F(Ma,a.prefs.reduceMotion),F(Oa,a.prefs.highlightLinks),F(Da,a.prefs.hideImages),F(Ia,a.prefs.bigCursor),kt(Va,a.prefs.cursorColor),kt(Ga,a.prefs.textAlign),F(Ua,a.prefs.dictionaryEnabled),F(st,a.prefs.voiceOver),Z(lt.input,a.prefs.voiceRateLevel),Z(ct.input,a.prefs.voicePitchLevel),V.value!==(a.prefs.voiceURI??"")&&(V.value=a.prefs.voiceURI??""),F(Ra,a.prefs.showTooltips),F(Ya,a.prefs.readingGuide),F(ue,a.prefs.monochrome),F(Ha,a.prefs.highlightTitles),F(ja,a.prefs.highlightHover),F(Wa,a.prefs.highlightFocus),F(Fa,a.prefs.muteSounds),B==null||B.setValue(a.prefs.colorBlindSim),kt(Ae,a.prefs.contrastMode),za.input.value=a.prefs.bgColor??"#ffffff",Ta.input.value=a.prefs.textColor??"#111111",Na.input.value=a.prefs.titleColor??"#111111",po(),co(),fo(),go(),so(),Co();for(const[c,u]of v)F(u,c==="colorblind"?a.prefs.colorBlindSim!=="none":a.activeProfiles.includes(c));a.isOpen?on.activate():on.deactivate()}const So=a.subscribe(sn);return sn(),{root:d,open:()=>a.open(),close:()=>a.close(),setDarkTheme:c=>{p.classList.toggle("dark",c),T()},destroy:()=>{So(),document.removeEventListener("keydown",rn),Ce&&s.removeEventListener("dblclick",ht),ye(),ie==null||ie.destroy(),ne==null||ne.destroy(),D()&&window.speechSynthesis.removeEventListener("voiceschanged",ut),ae==null||ae.destroy(),Q==null||Q.destroy()}}}function ji(){const e=document.createElement("span");return e.className="a11y-df-icon",e.setAttribute("aria-hidden","true"),e.textContent="H",e}function ba(){const e=document.createElement("span");return e.className="a11y-df-icon",e.setAttribute("aria-hidden","true"),e.textContent="Df",e}const va="-trigger-pos";function ya(e,t){localStorage.setItem(e+va,JSON.stringify(t))}function Wi(e){try{const t=localStorage.getItem(e+va);if(!t)return null;const i=JSON.parse(t);return typeof(i==null?void 0:i.x)=="number"&&typeof(i==null?void 0:i.y)=="number"?i:null}catch{return null}}const Vi={"bottom-right":"bottom:20px;right:20px;","bottom-left":"bottom:20px;left:20px;","top-right":"top:20px;right:20px;","top-left":"top:20px;left:20px;"},Gi={accessibility:Ot,motion:we,contrast:xe,spacing:$e,motor:Vt,badge:Gt,logo:Ut},Ui={circle:"","rounded-square":"accesspath-trigger--rounded-square",pill:"accesspath-trigger--pill"};function $i(e){Ve()||(e.classList.add("accesspath-trigger--pulse"),e.addEventListener("animationend",()=>e.classList.remove("accesspath-trigger--pulse"),{once:!0}))}function Ki(e){const t=document.createElement("button");t.type="button",t.className=["accesspath-trigger",Ui[e.shape??"circle"],e.draggable?"accesspath-trigger--draggable":""].filter(Boolean).join(" "),t.setAttribute("aria-label",e.ariaLabel??Nt(e.locale).triggerAria);const i=e.icon instanceof SVGElement?e.icon:Gi[e.icon??"accessibility"]();t.appendChild(i),t.addEventListener("click",e.onClick),$i(t);const n=e.draggable&&e.storageKey?Wi(e.storageKey):null,a=e.absolute?"position:absolute;":"position:fixed;";return t.setAttribute("style",n?`${a}left:${n.x}px;top:${n.y}px;`:`${a}${Vi[e.position??"bottom-right"]}`),e.draggable&&Zi(t,e.storageKey),e.brandColor&&Xt(t,e.brandColor),n&&requestAnimationFrame(()=>{wa(t)&&e.draggable&&e.storageKey&&ya(e.storageKey,{x:parseFloat(t.style.left),y:parseFloat(t.style.top)})}),e.draggable&&!e.absolute&&window.addEventListener("resize",()=>wa(t)),t}function xa(e){const t=e.offsetParent,i=t?t.clientWidth:window.innerWidth,n=t?t.clientHeight:window.innerHeight;return{maxX:Math.max(i-e.offsetWidth,0),maxY:Math.max(n-e.offsetHeight,0)}}function wa(e){const t=parseFloat(e.style.left),i=parseFloat(e.style.top);if(Number.isNaN(t)||Number.isNaN(i))return!1;const{maxX:n,maxY:a}=xa(e),r=Math.min(Math.max(t,0),n),s=Math.min(Math.max(i,0),a);return r===t&&s===i?!1:(e.style.left=`${r}px`,e.style.top=`${s}px`,!0)}function Ji(e){const t=e.getBoundingClientRect(),i=e.offsetParent,n=i?i.getBoundingClientRect():{left:0,top:0};return{x:t.left-n.left,y:t.top-n.top}}const Xi=6;function Zi(e,t){let i=!1,n=!1,a=0,r=0,s=0,o=0;e.addEventListener("pointerdown",l=>{l.button===0&&(i=!0,n=!1,a=l.clientX,r=l.clientY,{x:s,y:o}=Ji(e),e.setPointerCapture(l.pointerId))}),e.addEventListener("pointermove",l=>{if(!i)return;l.preventDefault();const p=l.clientX-a,g=l.clientY-r;if(!n&&Math.hypot(p,g)<Xi)return;n=!0;const{maxX:f,maxY:b}=xa(e),y=Math.min(Math.max(s+p,0),f),A=Math.min(Math.max(o+g,0),b);e.style.left=`${y}px`,e.style.top=`${A}px`,e.style.right="auto",e.style.bottom="auto"});const d=l=>{if(!i)return;i=!1;try{e.releasePointerCapture(l.pointerId)}catch{}if(!n)return;t&&ya(t,{x:parseFloat(e.style.left),y:parseFloat(e.style.top)});const p=g=>{g.stopPropagation(),g.preventDefault()};e.addEventListener("click",p,{capture:!0,once:!0}),setTimeout(()=>e.removeEventListener("click",p,{capture:!0}),300)};e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d)}const Yi=`/* Panel chrome — shared visual styles for the accesspath panel across every wrapper
   (embed, react, angular). The wrapper element created by createPanel() carries the
   class \`.accesspath-panel\` — this stands in for Angular's old \`:host()\` selector.

   Layout: a viewport-edge-anchored sliding drawer (position: fixed, full height),
   not a bottom sheet — no positioned ancestor is required for the backdrop/drawer to
   size correctly, unlike the panel's previous bottom-sheet incarnation.

   Palette follows docs/brand.md — AccessPath Violet #4928F3 as the sole brand accent
   (~7% of the interface by design), warm neutrals for everything else, and the six
   profile accent colors used only on their own profile card. */

/* Floating trigger button — created by createTriggerButton(), unscoped since it lives
   outside .accesspath-panel wherever the caller appends it. */
.accesspath-trigger {
    width: 56px; height: 56px;
    border-radius: 50%;
    border: none;
    background: var(--ap-brand, #4928F3);
    color: #fff;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    /* --ap-brand-border / --ap-brand-soft, not a literal rgba(73, 40, 243, ...) — a
       custom brandColor (createPanel/createTriggerButton, brand-color.ts) recolors
       --ap-brand itself but previously left this glow hardcoded to default Violet,
       so a custom-colored trigger still glowed violet. */
    box-shadow: 0 8px 24px var(--ap-brand-border, rgba(73, 40, 243, 0.25)), 0 0 0 8px var(--ap-brand-soft, rgba(73, 40, 243, 0.08));
    z-index: 2147483000;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
}
/* fill: #fff (not currentColor) — explicit so the icon stays white regardless of
   this specific element's own computed color, matching how .accesspath-trigger's
   background is a solid --ap-brand fill, not a light surface. Safe against the
   motion/contrast/spacing trigger icon choices too: each of their own shapes now
   carries its own explicit fill (icons.ts), so this only ever sets the fallback on
   the un-attributed root <svg> itself, not anything that depends on inheriting
   fill:none for line art. */
.accesspath-trigger svg { width: 26px; height: 26px; fill: #fff; }
/* accessPathLogoIcon() (icons.ts) is the one icon backed by a raster <image>, not a
   currentColor path — fill:#fff above can't recolor it the way it recolors every
   other icon here. Its source PNG is solid brand violet on transparent, which
   disappears against this button's own violet background, so it needs an explicit
   filter to render as the white mark brand.md specifies for the trigger. Scoped to
   this selector only — other .accessPathLogoIcon() consumers (e.g. the panel's own
   action-button icons) sit on light surfaces and want the true violet, not white. */
.accesspath-trigger svg image { filter: brightness(0) invert(1); }
.accesspath-trigger:hover { transform: scale(1.06); box-shadow: 0 10px 28px var(--ap-brand-border, rgba(73, 40, 243, 0.3)), 0 0 0 8px var(--ap-brand-soft, rgba(73, 40, 243, 0.1)); }
.accesspath-trigger:active { transform: scale(0.98); }
.accesspath-trigger:focus-visible { outline: 2px solid var(--ap-brand, #4928F3); outline-offset: 3px; }
.accesspath-trigger--rounded-square { border-radius: 16px; }
/* touch-action: none — without it, a touchmove on the button is free to be interpreted
   as a page-pan gesture by the browser's compositor before any JS (pointermove/
   preventDefault) gets a say, so a drag on a phone/tablet scrolls the page instead of
   (or as well as) moving the button. This opts the button itself out of native touch
   scrolling/zooming so pointer events alone drive the drag, matching desktop. */
.accesspath-trigger--draggable { cursor: grab; touch-action: none; }
.accesspath-trigger--draggable:active { cursor: grabbing; }
.accesspath-trigger--pill { width: auto; padding: 0 20px; border-radius: 999px; }

/* One-shot first-paint pulse — class is added by createTriggerButton() only when
   prefers-reduced-motion doesn't ask otherwise, and removed after this single run. */
@keyframes accesspath-trigger-pulse {
    0%   { transform: scale(1); }
    50%  { transform: scale(1.08); }
    100% { transform: scale(1); }
}
.accesspath-trigger--pulse { animation: accesspath-trigger-pulse 0.6s ease; }

/* Root font stack. The drawer (.a11y-pnl) sets this too, but the tooltip bubble and
   the dictionary popover are appended directly to .accesspath-panel (they must not be
   descendants of .a11y-pnl, which clips overflow and is transformed) — without this
   they'd inherit whatever serif default the Shadow DOM root has. */
.accesspath-panel {
    font-family: Geist, Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

/* Backdrop — kept nearly transparent on purpose: the point of opening the drawer is to
   see the host page's own content change live as prefs are toggled, not to obscure it.
   It still exists (rather than being removed) so click-outside-to-close keeps working. */
.accesspath-panel .a11y-bd {
    position: fixed; inset: 0;
    background: rgba(4, 13, 41, 0);
    pointer-events: none;
    transition: background 0.25s;
    /* Must outrank .accesspath-trigger (2147483000) — the trigger's own huge z-index is
       tuned to float above arbitrary host-page content, but with a bottom-right trigger
       and a right-anchored drawer the two occupy the same corner, so the backdrop/drawer
       need to explicitly win the stacking order or the trigger visibly pokes through the
       open drawer (an actual bug, not just a theoretical one). */
    z-index: 2147483001;
}
.accesspath-panel .a11y-bd.show {
    background: rgba(4, 13, 41, 0.04);
    pointer-events: all;
}

/* Drawer shell — anchored to the right edge by default; .a11y-pnl--left flips it */
.accesspath-panel .a11y-pnl {
    position: fixed; top: 0; right: 0; bottom: 0;
    width: min(440px, 100vw);
    max-width: 100vw;
    display: flex;
    flex-direction: column;
    background: var(--ap-sf, #FFFFFF);
    box-shadow: -18px 0 50px rgba(4, 13, 41, 0.10);
    z-index: 2147483002; /* above .a11y-bd (2147483001) and .accesspath-trigger (2147483000) */
    transform: translateX(100%);
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    overflow: hidden;
    font-family: Geist, Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}
.accesspath-panel .a11y-pnl--left {
    right: auto; left: 0;
    box-shadow: 18px 0 50px rgba(4, 13, 41, 0.10);
    transform: translateX(-100%);
}
.accesspath-panel .a11y-pnl.open { transform: translateX(0); }

/* Dark theme — redefines the --ap-* surface/text/border tokens on the drawer root, so
   every descendant rule below (all written as var(--ap-sf, ...), var(--ap-tx, ...) etc.)
   picks the dark value automatically via normal CSS custom-property inheritance, with
   no need to hand-write a .dark variant of each individual rule. --ap-brand/--ap-brand-2
   deliberately aren't overridden here — the brand color is a user choice (brandColor),
   not something that should flip with light/dark. --strong-bd is the one non-ap-*
   token this panel reads (hover borders, scrollbar thumb) — it needs the same
   treatment or it stays pinned to its light-mode fallback (#D8D7E2, a near-white gray)
   and reads as washed-out/invisible against the dark surface. */
.accesspath-panel .a11y-pnl.dark {
    --ap-sf: #1a1a2e;
    --ap-sf2: #242440;
    --ap-tx: #f5f5fa;
    --ap-tm: #c7c9db;
    --ap-mu: #9296b3;
    --strong-bd: #4a4a70;
    --ap-bd: #34345a;
    --ap-brand-soft: rgba(73, 40, 243, 0.18);
    /* --ap-brand itself deliberately stays untouched (see note above) — it's still
       needed at full saturation everywhere it's a *background* under white text
       (header gradient, active toggles/segments, trigger button): lightening it
       would drop those below 3:1. --ap-brand-text exists only for the opposite case
       — --ap-brand used as *text/icon color directly on a surface* (Reset link,
       card icons, chevrons, chips, footer mark) — at full saturation those measured
       ~2.3:1 against the dark surface (audited with real contrast math, not
       eyeballed), so every such site below reads var(--ap-brand-text, var(--ap-brand,
       ...)) instead of var(--ap-brand, ...) directly. Undefined in light mode, so the
       fallback chain resolves straight through to --ap-brand there, unchanged. */
    --ap-brand-text: #9d8cf7;
}

@media (max-width: 480px) {
    .accesspath-panel .a11y-pnl { width: 100vw; }
}

/* Header — a single brand-gradient band: title + shortcut hint left, close X right. */
.accesspath-panel .a11y-hdr {
    flex-shrink: 0;
    display: flex; align-items: center; justify-content: space-between;
    gap: 10px;
    padding: 14px 16px;
    background: linear-gradient(90deg, var(--ap-brand, #4928F3), var(--ap-brand-2, #4636DF));
}
.accesspath-panel .a11y-hdr-title {
    font-size: 14.5px; font-weight: 700;
    color: #fff;
    letter-spacing: -0.005em;
}
.accesspath-panel .a11y-hdr-shortcut {
    font-weight: 600;
    opacity: 0.75;
}
.accesspath-panel .a11y-hdr-actions { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
.accesspath-panel .a11y-side-btn,
.accesspath-panel .a11y-theme-btn,
.accesspath-panel .a11y-close-btn {
    width: 26px; height: 26px;
    border-radius: 50%; border: none;
    background: rgba(255, 255, 255, 0.16);
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    color: #fff;
    transition: background 0.15s;
    flex-shrink: 0;
}
.accesspath-panel .a11y-side-btn svg,
.accesspath-panel .a11y-theme-btn svg,
.accesspath-panel .a11y-close-btn svg { width: 15px; height: 15px; }
.accesspath-panel .a11y-side-btn:hover,
.accesspath-panel .a11y-theme-btn:hover,
.accesspath-panel .a11y-close-btn:hover { background: rgba(255, 255, 255, 0.28); }

/* Body — scrolls between the fixed header and footer */
.accesspath-panel .a11y-body {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 16px 18px 20px;
    display: flex; flex-direction: column; gap: 22px;
    scrollbar-width: thin;
    scrollbar-color: var(--strong-bd, #D8D7E2) transparent;
}
.accesspath-panel .a11y-body::-webkit-scrollbar { width: 6px; }
.accesspath-panel .a11y-body::-webkit-scrollbar-track { background: transparent; }
.accesspath-panel .a11y-body::-webkit-scrollbar-thumb {
    background: var(--strong-bd, #D8D7E2);
    border-radius: 999px;
}
.accesspath-panel .a11y-body::-webkit-scrollbar-thumb:hover { background: var(--ap-mu, #6F7580); }

/* Top-level sections (Profiles, Quick Adjustments, All Controls) — always expanded */
.accesspath-panel .a11y-top-section {
    display: flex; flex-direction: column; gap: 12px;
}
.accesspath-panel .a11y-top-hdr {
    display: flex; align-items: center; justify-content: space-between;
    gap: 10px;
}
.accesspath-panel .a11y-top-title {
    display: inline-flex; align-items: center; gap: 5px;
    font-size: 11px; font-weight: 700;
    color: var(--ap-mu, #6F7580);
    text-transform: uppercase;
    letter-spacing: 0.08em;
}
.accesspath-panel .a11y-info-icon {
    display: inline-flex; align-items: center;
    color: var(--ap-mu, #6F7580);
    cursor: help;
    border-radius: 50%;
    transition: color 0.15s;
}
.accesspath-panel .a11y-info-icon:hover,
.accesspath-panel .a11y-info-icon:focus-visible { color: var(--ap-brand, #4928F3); }
.accesspath-panel .a11y-info-icon:focus-visible { outline: 2px solid var(--ap-brand, #4928F3); outline-offset: 2px; }
.accesspath-panel .a11y-info-icon svg { width: 13px; height: 13px; }
.accesspath-panel .a11y-top-action {
    background: none; border: none; cursor: pointer;
    font-family: inherit; font-size: 12.5px; font-weight: 600;
    color: var(--ap-brand-text, var(--ap-brand, #4928F3));
    padding: 2px;
    transition: opacity 0.15s;
}
.accesspath-panel .a11y-top-action:hover { opacity: 0.7; }

/* Profile card grid — 3 columns, icon in a profile-colored circle, label below */
.accesspath-panel .a11y-profile-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
}
@media (max-width: 480px) {
    .accesspath-panel .a11y-profile-grid { grid-template-columns: repeat(2, 1fr); }
}
.accesspath-panel .a11y-profile-card {
    position: relative;
    display: flex; flex-direction: column; align-items: center; gap: 10px;
    padding: 18px 8px 14px;
    border-radius: 18px;
    border: 1.5px solid var(--ap-bd, #E8E7ED);
    background: var(--ap-sf, #fff);
    cursor: pointer;
    font-family: inherit;
    transition: border-color 0.15s, background 0.15s, box-shadow 0.15s;
}
.accesspath-panel .a11y-profile-card:hover {
    border-color: var(--strong-bd, #D8D7E2);
    box-shadow: 0 4px 20px rgba(4, 13, 41, 0.045);
}
.accesspath-panel .a11y-profile-dot {
    position: absolute;
    top: 10px; left: 10px;
    width: 7px; height: 7px;
    border-radius: 50%;
    background: var(--ap-brand, #4928F3);
    opacity: 0;
    transition: opacity 0.15s;
}
.accesspath-panel .a11y-profile-icon {
    width: 52px; height: 52px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    background: var(--profile-soft, #F0EDFF);
    color: var(--profile-accent, #4928F3);
}
.accesspath-panel .a11y-profile-icon svg { width: 23px; height: 23px; }
.accesspath-panel .a11y-profile-icon .a11y-df-icon { color: var(--profile-accent, #4928F3); font-size: 17px; }
.accesspath-panel .a11y-profile-label {
    font-size: 12.5px; font-weight: 700;
    color: var(--ap-tx, #040D29);
    text-align: center;
    line-height: 1.25;
}
.accesspath-panel .a11y-profile-card.act {
    border-color: var(--ap-brand, #4928F3);
    background: var(--ap-brand-soft, #F0EDFF);
    box-shadow: 0 2px 12px rgba(73, 40, 243, 0.12);
}
.accesspath-panel .a11y-profile-card.act .a11y-profile-dot { opacity: 1; }

/* Color Blind card doubles as the toggle for its own dropdown menu (see
   attachDropdownToCard() in panel-dom.ts) — the corner chevron is decorative only
   (aria-hidden, no listener of its own), positioned relative to the card itself
   since it's a child of the card <button>, not a sibling in a separate wrapping
   element. An earlier design gave the chevron its own interactive trigger button
   (needing its own wrapping <div>, since a <button> can't contain another
   interactive <button>) — that wrapper stretched to the full grid-column width via
   the grid, but the card <button> inside it didn't reliably follow (a <button>'s
   width:auto shrinks to content even with display:flex/block overridden, unlike a
   plain <div>), so the corner trigger floated off to the side of the visibly-
   narrower card. \`display:flex; flex-direction:column\` on the wrap is kept below for
   the same reason — flex's stretch default is what actually makes the card fill the
   wrap's full grid-stretched width, sidestepping that mismatch. */
.accesspath-panel .a11y-profile-card-wrap {
    position: relative;
    display: flex;
    flex-direction: column;
}
.accesspath-panel .a11y-profile-card-dd-indicator {
    position: absolute;
    top: 10px; right: 10px;
    width: 16px; height: 16px;
    display: flex; align-items: center; justify-content: center;
    color: var(--profile-accent, var(--ap-tm, #3C4255));
    pointer-events: none;
}
.accesspath-panel .a11y-profile-card-dd-chevron { width: 11px; height: 11px; transform: rotate(90deg); transition: transform 0.15s; }
.accesspath-panel .a11y-profile-card-wrap.open .a11y-profile-card-dd-chevron { transform: rotate(-90deg); }
/* Left-aligned to the wrap (not right-anchored or centered like the base
   .a11y-custom-select-menu) — centering clipped past the panel's left edge on
   narrow/mobile widths when the card sits in the grid's left column, since the
   popover (min-width 180px) is wider than a single grid column. Left-alignment
   keeps it growing rightward, safely inside the drawer at every width tested. */
.accesspath-panel .a11y-profile-card-dd-menu { left: 0; right: auto; top: calc(100% + 6px); }

/* Quick-adjustment rows — icon, label, control (segmented or switch) */
.accesspath-panel .a11y-qrow {
    display: flex; align-items: center; justify-content: space-between;
    gap: 10px;
    min-height: 32px;
}
.accesspath-panel .a11y-qrow-main {
    display: flex; align-items: center; gap: 10px;
    min-width: 0;
}
.accesspath-panel .a11y-qrow-icon {
    display: flex; align-items: center; justify-content: center;
    color: var(--ap-tm, #3C4255);
    flex-shrink: 0;
}
.accesspath-panel .a11y-qrow-icon svg { width: 17px; height: 17px; }
.accesspath-panel .a11y-qrow-label {
    font-size: 13.5px; font-weight: 500;
    color: var(--ap-tx, #040D29);
}

/* Switch — used for Quick Adjustments' on/off controls */
.accesspath-panel .a11y-switch {
    width: 40px; height: 24px;
    border-radius: 999px;
    border: none;
    background: var(--strong-bd, #D8D7E2);
    cursor: pointer;
    padding: 3px;
    display: flex; align-items: center;
    flex-shrink: 0;
    transition: background 0.15s;
}
.accesspath-panel .a11y-switch-thumb {
    width: 18px; height: 18px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 3px rgba(4, 13, 41, 0.25);
    transition: transform 0.15s;
}
.accesspath-panel .a11y-switch.act { background: var(--ap-brand, #4928F3); }
.accesspath-panel .a11y-switch.act .a11y-switch-thumb { transform: translateX(16px); }

/* Wraps the range input + its numeric readout as one flex item, so
   .a11y-qrow's own justify-content: space-between still resolves to exactly
   two groups (label on the left, slider+value on the right) rather than
   spreading three items across the full row width. */
.accesspath-panel .a11y-qrow-controls {
    display: flex; align-items: center; gap: 10px;
    flex-shrink: 0;
}
.accesspath-panel .a11y-qrow-value {
    min-width: 34px;
    text-align: right;
    font-size: 12px; font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--ap-tm, #3C4255);
}

/* Range slider — real draggable/keyboard-operable native <input type="range">, used for
   Contrast/Spacing/Line Height (continuous 0-100 values, unlike Motion's plain switch).
   --val is kept in sync with .value by rangeRow()'s 'input' listener and render()'s
   setRangeValue(), since Firefox fills the track natively (::-moz-range-progress) but
   WebKit/Blink don't, so the fill has to be painted manually via a background gradient
   driven by --val. */
.accesspath-panel .a11y-range {
    -webkit-appearance: none;
    appearance: none;
    width: 128px; height: 20px;
    background: transparent;
    cursor: pointer;
    flex-shrink: 0;
}
.accesspath-panel .a11y-range::-webkit-slider-runnable-track {
    height: 3px;
    border-radius: 2px;
    background: linear-gradient(
        to right,
        var(--ap-brand, #4928F3) calc(var(--val, 0) * 1%),
        var(--strong-bd, #D8D7E2) calc(var(--val, 0) * 1%)
    );
}
.accesspath-panel .a11y-range::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 16px; height: 16px;
    margin-top: -6.5px;
    border-radius: 50%;
    border: none;
    background: #fff;
    box-shadow: 0 1px 4px rgba(4, 13, 41, 0.3);
    cursor: pointer;
}
.accesspath-panel .a11y-range::-moz-range-track {
    height: 3px;
    border-radius: 2px;
    background: var(--strong-bd, #D8D7E2);
}
.accesspath-panel .a11y-range::-moz-range-progress {
    height: 3px;
    border-radius: 2px;
    background: var(--ap-brand, #4928F3);
}
.accesspath-panel .a11y-range::-moz-range-thumb {
    width: 16px; height: 16px;
    border-radius: 50%;
    border: none;
    background: #fff;
    box-shadow: 0 1px 4px rgba(4, 13, 41, 0.3);
    cursor: pointer;
}
.accesspath-panel .a11y-range:focus-visible { outline: 2px solid var(--ap-brand-border, rgba(73, 40, 243, 0.3)); outline-offset: 3px; }

/* Card grid — used inside All Controls categories, 3 columns desktop, 2 narrow */
.accesspath-panel .a11y-cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
}
@media (max-width: 480px) {
    .accesspath-panel .a11y-cards { grid-template-columns: repeat(2, 1fr); }
}
.accesspath-panel .a11y-card {
    display: flex; flex-direction: column; align-items: center; gap: 8px;
    padding: 14px 6px 12px;
    border-radius: 14px;
    border: 1.5px solid var(--ap-bd, #E8E7ED);
    background: var(--ap-sf2, #F4F1F9);
    cursor: pointer;
    font-size: 11px; font-weight: 600;
    color: var(--ap-tm, #3C4255);
    font-family: inherit; text-align: center;
    line-height: 1.2;
    transition: border-color 0.15s, background 0.15s, color 0.15s, box-shadow 0.15s;
}
.accesspath-panel .a11y-card:hover {
    border-color: var(--strong-bd, #D8D7E2);
    box-shadow: 0 4px 20px rgba(4, 13, 41, 0.045);
}
.accesspath-panel .a11y-card-icon {
    width: 34px; height: 34px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    background: var(--ap-brand-soft, #F0EDFF);
    transition: background 0.15s;
}
.accesspath-panel .a11y-card-icon svg {
    width: 18px; height: 18px;
    color: var(--ap-brand-text, var(--ap-brand, #4928F3));
}
.accesspath-panel .a11y-df-icon {
    font-family: 'OpenDyslexic', sans-serif;
    font-size: 14px;
    font-weight: 700;
    color: inherit;
    line-height: 1;
}
.accesspath-panel .a11y-card-icon .a11y-df-icon { color: var(--ap-brand-text, var(--ap-brand, #4928F3)); }
.accesspath-panel .a11y-card.act .a11y-card-icon { background: var(--ap-brand, #4928F3); }
.accesspath-panel .a11y-card.act .a11y-card-icon svg,
.accesspath-panel .a11y-card.act .a11y-card-icon .a11y-df-icon { color: #fff; }
.accesspath-panel .a11y-card.act {
    border-color: var(--ap-brand, #4928F3);
    background: var(--ap-brand-soft, #F0EDFF);
    color: var(--ap-brand-text, var(--ap-brand, #4928F3));
    box-shadow: 0 2px 10px rgba(73, 40, 243, 0.14);
}
.accesspath-panel .a11y-card-label { display: block; }
.accesspath-panel .a11y-card:disabled { opacity: 0.45; cursor: not-allowed; }

/* Plain row (used for segmented-control rows without an icon, inside categories) */
.accesspath-panel .a11y-row {
    display: flex; align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 30px;
}
.accesspath-panel .a11y-lbl {
    font-size: 13px; font-weight: 500;
    color: var(--ap-tx, #040D29);
}

/* Voice Over voice picker — native <select>, styled to match the panel chrome */
.accesspath-panel .a11y-voice-select {
    flex-shrink: 0;
    max-width: 60%;
    padding: 5px 9px;
    border: 1.5px solid var(--ap-bd, #E8E7ED);
    border-radius: 8px;
    background: var(--ap-sf, #fff);
    color: var(--ap-tx, #040D29);
    font-family: inherit;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
}
.accesspath-panel .a11y-voice-select:focus-visible {
    outline: 2px solid var(--ap-brand-border, rgba(73, 40, 243, 0.3));
    outline-offset: 2px;
}
.accesspath-panel .a11y-voice-select:disabled { opacity: 0.5; cursor: not-allowed; }

/* Segmented control */
.accesspath-panel .a11y-seg {
    display: flex;
    border: 1.5px solid var(--ap-bd, #E8E7ED);
    border-radius: 8px;
    overflow: hidden;
    flex-shrink: 0;
}
.accesspath-panel .a11y-seg-btn {
    padding: 5px 11px;
    background: transparent; border: none;
    cursor: pointer; font-family: inherit;
    font-weight: 700; color: var(--ap-tm, #3C4255);
    font-size: 12px;
    transition: background 0.15s, color 0.15s;
}
.accesspath-panel .a11y-seg-btn:hover:not(.act) { background: rgba(4, 13, 41, 0.04); }
.accesspath-panel .a11y-seg-btn.act { background: var(--ap-brand, #4928F3); color: #fff; }

/* Custom dropdown popover — used where a segmented row's options would overflow the
   drawer width (e.g. the 5-way color-blindness simulation picker, whose labels are
   long). A native <select>'s own menu is rendered by the OS/browser and can't be
   restyled to match the rest of the panel, hence this instead. */
.accesspath-panel .a11y-custom-select-menu {
    position: absolute;
    top: calc(100% + 6px);
    right: 0;
    z-index: 5;
    min-width: 180px;
    max-width: min(240px, calc(100vw - 40px));
    padding: 6px;
    background: var(--ap-sf, #fff);
    border: 1px solid var(--ap-bd, rgba(0,0,0,0.12));
    border-radius: 10px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.18);
    display: none;
    flex-direction: column;
    gap: 2px;
}
/* :not([hidden]), not a bare "display: flex" above — the JS toggles the \`hidden\`
   attribute to open/close this (see openMenu()/closeMenu() in panel-dom.ts), but a
   class selector has HIGHER specificity than the browser's own bare-attribute
   \`[hidden] { display: none }\` rule, so a plain "display: flex" on this class would
   permanently win that fight and show the menu regardless of the \`hidden\` attribute.
   Matching :not([hidden]) instead means this rule simply doesn't apply while hidden
   is present, leaving the browser's own [hidden] rule to actually take effect. This
   was a real bug here — the dropdown never actually hid. */
.accesspath-panel .a11y-custom-select-menu:not([hidden]) { display: flex; }
.accesspath-panel .a11y-custom-select-option {
    display: flex; align-items: center; justify-content: space-between; gap: 8px;
    width: 100%;
    padding: 7px 9px;
    border: none;
    border-radius: 6px;
    background: transparent;
    color: var(--ap-tx, #040D29);
    font-family: inherit;
    font-size: 13px;
    text-align: left;
    cursor: pointer;
}
.accesspath-panel .a11y-custom-select-option:hover:not(.act) { background: rgba(4, 13, 41, 0.05); }
.accesspath-panel .a11y-custom-select-option.act { background: var(--ap-brand-soft, #F0EDFF); color: var(--ap-brand, #4928F3); font-weight: 600; }
.accesspath-panel .a11y-custom-select-option svg { width: 15px; height: 15px; flex-shrink: 0; }

/* Native <input type="color"> — used for the Background/Text/Title color overrides. */
.accesspath-panel .a11y-color-input {
    width: 32px; height: 26px;
    padding: 0;
    border: 1.5px solid var(--ap-bd, #E8E7ED);
    border-radius: 6px;
    cursor: pointer;
    background: none;
    flex-shrink: 0;
}
.accesspath-panel .a11y-color-input::-webkit-color-swatch-wrapper { padding: 2px; }
.accesspath-panel .a11y-color-input::-webkit-color-swatch { border: none; border-radius: 4px; }

/* All Controls — expandable category rows, no card borders, just hairline dividers */
.accesspath-panel .a11y-categories {
    display: flex; flex-direction: column;
}
.accesspath-panel .a11y-category {
    border-bottom: 1px solid var(--ap-bd, #E8E7ED);
}
.accesspath-panel .a11y-category:last-child { border-bottom: none; }
.accesspath-panel .a11y-category-hdr {
    width: 100%;
    display: flex; align-items: center; gap: 14px;
    background: none; border: none; cursor: pointer;
    padding: 16px 4px;
    font-family: inherit;
    text-align: left;
}
.accesspath-panel .a11y-category-hdr:hover .a11y-category-title { color: var(--ap-brand-text, var(--ap-brand, #4928F3)); }
.accesspath-panel .a11y-category-hdr:not([aria-expanded="true"]):hover .a11y-category-chevron { transform: translateX(2px); }
.accesspath-panel .a11y-category-icon-box {
    width: 38px; height: 38px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    background: var(--ap-sf2, #F4F1F9);
    flex-shrink: 0;
}
.accesspath-panel .a11y-category-icon-box svg { width: 18px; height: 18px; color: var(--ap-tm, #3C4255); }
.accesspath-panel .a11y-category-text {
    display: flex; flex-direction: column; gap: 3px;
    min-width: 0; flex: 1;
}
.accesspath-panel .a11y-category-title {
    font-size: 14.5px; font-weight: 700;
    color: var(--ap-tx, #040D29);
}
.accesspath-panel .a11y-category-desc {
    font-size: 12px;
    line-height: 1.4;
    color: var(--ap-mu, #6F7580);
}
.accesspath-panel .a11y-category-chevron {
    display: flex; align-items: center; justify-content: center;
    color: var(--ap-brand-text, var(--ap-brand, #4928F3));
    flex-shrink: 0;
    transition: transform 0.2s ease;
}
.accesspath-panel .a11y-category-chevron svg { width: 15px; height: 15px; }
.accesspath-panel .a11y-category-hdr[aria-expanded="true"] .a11y-category-chevron { transform: rotate(90deg); }
.accesspath-panel .a11y-category-body {
    overflow: hidden;
    transition: max-height 0.25s ease;
}
.accesspath-panel .a11y-category-body-inner {
    display: flex; flex-direction: column; gap: 10px;
    padding: 2px 4px 18px;
}

/* Page Structure Navigator — read-only heading jump list. Card-row treatment
   (level badge + truncated label + jump chevron) matches the rest of the
   panel's control language instead of the plain bordered text rows this
   used to be — those had no visual hierarchy beyond a bare margin-left per
   level and no clear "this is clickable" affordance. */
.accesspath-panel .a11y-heading-list {
    display: flex; flex-direction: column; gap: 5px;
    max-height: 260px;
    overflow-y: auto;
}
.accesspath-panel .a11y-heading-item {
    display: flex; align-items: center; gap: 8px;
    width: 100%;
    text-align: left;
    background: var(--ap-sf2, #F4F1F9);
    border: 1.5px solid var(--ap-bd, #E8E7ED);
    border-radius: 10px;
    padding: 8px 10px;
    font-family: inherit;
    font-size: 12.5px;
    color: var(--ap-tx, #040D29);
    cursor: pointer;
    transition: border-color 0.15s, background 0.15s, box-shadow 0.15s, transform 0.15s;
}
.accesspath-panel .a11y-heading-item:hover {
    border-color: var(--ap-brand, #4928F3);
    background: var(--ap-brand-soft, #F0EDFF);
    box-shadow: 0 4px 16px rgba(4, 13, 41, 0.06);
}
.accesspath-panel .a11y-heading-item:active { transform: scale(0.98); }
.accesspath-panel .a11y-heading-item:hover .a11y-heading-chevron { opacity: 1; transform: translateX(2px); }
.accesspath-panel .a11y-heading-level {
    flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
    min-width: 22px; height: 18px;
    padding: 0 4px;
    border-radius: 5px;
    background: var(--ap-brand-soft, #F0EDFF);
    color: var(--ap-brand-text, var(--ap-brand, #4928F3));
    font-size: 10px; font-weight: 700;
}
.accesspath-panel .a11y-heading-text {
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.accesspath-panel .a11y-heading-chevron {
    flex-shrink: 0;
    display: flex;
    color: var(--ap-brand, #4928F3);
    opacity: 0.5;
    transition: opacity 0.15s, transform 0.15s;
}
.accesspath-panel .a11y-heading-chevron svg { width: 13px; height: 13px; }
.accesspath-panel .a11y-heading-h2 .a11y-heading-text { padding-left: 10px; }
.accesspath-panel .a11y-heading-h3 .a11y-heading-text { padding-left: 20px; }
.accesspath-panel .a11y-heading-h4 .a11y-heading-text { padding-left: 30px; }
.accesspath-panel .a11y-heading-h5 .a11y-heading-text { padding-left: 40px; }
.accesspath-panel .a11y-heading-h6 .a11y-heading-text { padding-left: 50px; }
.accesspath-panel .a11y-heading-empty {
    font-size: 12.5px;
    color: var(--ap-mu, #6F7580);
    margin: 0;
}
@media (prefers-reduced-motion: reduce) {
    .accesspath-panel .a11y-heading-item,
    .accesspath-panel .a11y-heading-item:active,
    .accesspath-panel .a11y-heading-chevron {
        transition: none !important;
        transform: none !important;
    }
}

/* Accessibility Checker (audit section) — compact summary only. Clicking "Scan Page"
   immediately opens a full-viewport in-page overlay (report-page.ts owns its own
   styling) which shows a live progress loader while this window drives the scan —
   the drawer itself never renders the check-by-check breakdown, it has no room to do
   that justice. */
.accesspath-panel .a11y-audit-results {
    display: flex; flex-direction: column; gap: 10px;
}
.accesspath-panel .a11y-audit-empty {
    font-size: 12.5px;
    color: var(--ap-mu, #6F7580);
    margin: 0;
}
.accesspath-panel .a11y-audit-summary {
    font-size: 12.5px; font-weight: 600;
    color: var(--ap-tx, #040D29);
    margin: 0;
}
.accesspath-panel .a11y-audit-checked {
    font-size: 12px;
    color: var(--ap-mu, #6F7580);
    margin: 0;
}

/* Active adjustments — lives in the footer now (a11y-ftr-status-toggle /
   a11y-ftr-chips-wrap below), not as its own card in the scrollable body. */
.accesspath-panel .a11y-chips {
    display: flex; flex-wrap: wrap; gap: 6px;
}
.accesspath-panel .a11y-chip {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 5px 6px 5px 10px;
    border-radius: 999px;
    background: var(--ap-sf, #fff);
    border: 1px solid var(--ap-brand-border, rgba(73, 40, 243, 0.25));
    font-size: 11.5px; font-weight: 600;
    color: var(--ap-brand-text, var(--ap-brand, #4928F3));
}
.accesspath-panel .a11y-chip-remove {
    width: 15px; height: 15px;
    border-radius: 50%; border: none;
    background: var(--ap-brand-soft, #F0EDFF);
    color: var(--ap-brand-text, var(--ap-brand, #4928F3));
    font-size: 8px;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    line-height: 1;
}
.accesspath-panel .a11y-chip-remove:hover { background: var(--strong-bd, #D8D7E2); }

/* Footer — fixed to bottom. One status line (synced indicator + a real Reset button,
   not a look-alike row) plus a small brand credit underneath. */
.accesspath-panel .a11y-ftr {
    flex-shrink: 0;
    padding: 14px 18px 16px;
    border-top: 1px solid var(--ap-bd, #E8E7ED);
    background: var(--ap-sf, #fff);
}

.accesspath-panel .a11y-ftr-status {
    display: flex; align-items: center; justify-content: space-between;
    gap: 10px;
}
.accesspath-panel .a11y-ftr-status-info {
    display: flex; align-items: center; gap: 7px;
    min-width: 0;
    font-size: 12.5px; font-weight: 500;
    color: var(--ap-mu, #6F7580);
}
.accesspath-panel .a11y-ftr-status-info svg { width: 15px; height: 15px; flex-shrink: 0; }
.accesspath-panel .a11y-ftr-status-info[hidden] { display: none; }

/* Replaces a11y-ftr-status-info once at least one pref is non-default — a toggle for
   the chip list below (a11y-ftr-chips-wrap), collapsed by default. Uses the exact
   collapse mechanism attachCollapse() gives every other collapsible region, so it
   animates identically to the "All Controls" categories. */
.accesspath-panel .a11y-ftr-status-toggle {
    display: flex; align-items: center; gap: 6px;
    min-width: 0;
    padding: 0; border: none; background: none;
    font-family: inherit; font-size: 12.5px; font-weight: 600;
    color: var(--ap-tx, #040D29);
    cursor: pointer;
}
.accesspath-panel .a11y-ftr-status-toggle[hidden] { display: none; }
.accesspath-panel .a11y-ftr-status-toggle-chevron {
    display: flex; flex-shrink: 0;
    color: var(--ap-mu, #6F7580);
    transition: transform 0.2s ease;
}
.accesspath-panel .a11y-ftr-status-toggle-chevron svg { width: 13px; height: 13px; }
.accesspath-panel .a11y-ftr-status-toggle[aria-expanded="true"] .a11y-ftr-status-toggle-chevron { transform: rotate(90deg); }

/* Collapsible chip list — same max-height transition as a11y-category-body. Zero
   height (and no padding) when empty/collapsed so it never leaves a gap. */
.accesspath-panel .a11y-ftr-chips-wrap {
    max-height: 0px;
    overflow: hidden;
    transition: max-height 0.25s ease;
}
.accesspath-panel .a11y-ftr-chips-wrap .a11y-chips { padding-top: 12px; }

.accesspath-panel .a11y-ftr-reset-btn {
    display: flex; align-items: center; gap: 5px;
    flex-shrink: 0;
    padding: 6px 11px;
    border-radius: 999px;
    border: 1px solid var(--ap-bd, #E8E7ED);
    background: none;
    font-family: inherit; font-size: 12.5px; font-weight: 600;
    color: var(--ap-tm, #3C4255);
    cursor: pointer;
    transition: border-color 0.15s, color 0.15s;
}
.accesspath-panel .a11y-ftr-reset-btn svg { width: 13px; height: 13px; }
.accesspath-panel .a11y-ftr-reset-btn:hover {
    border-color: var(--danger, #D14343);
    color: var(--danger, #D14343);
}

.accesspath-panel .a11y-ftr-brand {
    display: flex; align-items: center; justify-content: center; gap: 5px;
    margin-top: 8px;
    font-size: 10.5px; font-weight: 600;
    letter-spacing: 0.01em;
    color: var(--ap-mu, #6F7580);
    text-decoration: none;
    transition: color 0.15s;
}
.accesspath-panel .a11y-ftr-brand:hover,
.accesspath-panel .a11y-ftr-brand:focus-visible { color: var(--ap-brand-text, var(--ap-brand, #4928F3)); }
.accesspath-panel .a11y-ftr-brand-mark {
    width: 14px; height: 14px;
    object-fit: contain;
    flex-shrink: 0;
}

.accesspath-panel .a11y-ftr-link {
    display: block;
    width: 100%;
    margin-top: 10px;
    padding: 0;
    border: none;
    background: none;
    font-family: inherit; font-size: 12px; font-weight: 600;
    text-align: center;
    color: var(--ap-brand, #4928F3);
    cursor: pointer;
    transition: opacity 0.15s;
    text-decoration: none;
}
.accesspath-panel .a11y-ftr-link:hover { opacity: 0.75; }

/* Hint tooltip — one shared bubble (hint-tooltip.ts) shown on hover / focus / tap for
   every [data-tip] element. position: fixed still anchors to the viewport from inside
   the embed's Shadow DOM. */
.accesspath-panel .a11y-tip {
    position: fixed;
    z-index: 2147483004;
    max-width: 220px;
    padding: 7px 10px;
    border-radius: 8px;
    background: var(--ap-tx, #040D29);
    color: #fff;
    font-family: inherit;
    font-size: 12px; font-weight: 500; line-height: 1.35;
    text-transform: none; letter-spacing: normal;
    box-shadow: 0 6px 20px rgba(4, 13, 41, 0.28);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.12s ease;
}
.accesspath-panel .a11y-tip.show { opacity: 1; }
/* Visually-hidden hint copy carried inside each trigger for assistive tech
   (aria-describedby points here). */
.accesspath-panel .a11y-tip-sr,
.accesspath-panel .a11y-sr-only {
    position: absolute;
    width: 1px; height: 1px;
    margin: -1px; padding: 0; border: 0;
    overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%);
    white-space: nowrap;
}

/* Inline "how it works" note under a control that's active (e.g. Dictionary on). */
/* \`.hidden\` is the show/hide mechanism (toggled from panel-dom.ts). Without this
   explicit override the base rule's \`display: flex\` (specificity 0,2,0) beats the
   UA \`[hidden] { display: none }\` (0,1,0) and the note shows permanently — the
   Read Aloud / Voice Over / Dictionary notes were all stuck visible. This
   selector is 0,3,0, so it wins. Same cascade trap the FAQ accordion hit. */
.accesspath-panel .a11y-inline-hint[hidden] { display: none; }
.accesspath-panel .a11y-inline-hint {
    display: flex; align-items: flex-start; gap: 8px;
    margin: 10px 0 2px;
    padding: 9px 11px;
    border-radius: 9px;
    background: var(--ap-brand-soft, #F0EDFF);
    color: var(--ap-brand-text, var(--ap-brand, #4928F3));
    font-size: 12px; line-height: 1.45; font-weight: 500;
}
.accesspath-panel .a11y-inline-hint svg { width: 15px; height: 15px; flex-shrink: 0; margin-top: 1px; }
/* Warning variant — e.g. "text-to-speech didn't start". Amber, not brand-violet. */
.accesspath-panel .a11y-inline-hint--warn {
    background: #FFF4E5;
    color: #8A5A00;
}
.accesspath-panel .a11y-inline-hint--warn svg { color: #B9770E; }

/* Dictionary lookup popover — created by dictionary.ts, appended to .accesspath-panel.
   Lives here (not a11y-effects.css) because that root is inside the embed's Shadow DOM,
   which outer page styles can't reach. */
.accesspath-panel .a11y-dict-popover {
    position: fixed;
    z-index: 2147483003;
    max-width: 260px;
    background: var(--ap-sf, #fff);
    color: var(--ap-tx, #111);
    border: 1px solid var(--ap-bd, rgba(0, 0, 0, 0.12));
    border-radius: 10px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
    padding: 10px 12px;
    font-family: inherit;
    font-size: 13px;
    line-height: 1.4;
}
.accesspath-panel .a11y-dict-word { font-weight: 700; margin-bottom: 4px; text-transform: capitalize; }
.accesspath-panel .a11y-dict-def { color: var(--ap-tm, #555); }

/* Note: the panel deliberately does NOT self-respond to the a11y-* effect classes.
   Toggling a preference only changes the host page's own content (via \`container\` in
   applyClasses()) — the drawer's own chrome always renders at its fixed brand style,
   regardless of what's toggled. \`panel.root\` is intentionally not passed to
   applyClasses() by any wrapper (embed/react/angular) for this reason. */
`,Qi=`/* =========================================
   Accessibility modifier classes
   Applied to whatever element you pass as the container to
   createPanel()/AccessPathState. Generic selectors below cover
   standard text/interactive elements — add your own app-specific
   selectors alongside them (see chip/card examples, commented).
   ========================================= */

/* Text Size — continuous intensity (0-100, Quick Adjustments slider), same
   formula/shape as Contrast below: 0 -> --a11y-s: 1 (no-op), 100 -> --a11y-s: 2
   (double size). */
.a11y-target { --a11y-s: 1; --a11y-fontsize-level: 0; --a11y-spacing-level: 0; --a11y-lh-level: 0; --a11y-contrast-level: 0; --a11y-saturation-level: 0; }
.a11y-target.a11y-fontsize { --a11y-s: calc(1 + var(--a11y-fontsize-level) / 100); }

/* Font scale — each element keeps its own base size × --a11y-s, true leaves
   only (:not(:has(*))). An earlier version of this rule also matched elements
   whose only children were "simple inline-formatting tags" (span/a/strong/
   etc.), to cover headings/paragraphs with a highlighted word or inline link.
   That heuristic couldn't reliably tell inline TEXT formatting apart from a
   <span> being used as an icon/badge substitute (e.g. a two-letter glyph
   chip) — the icon-substitute case got scaled as if it were prose, visibly
   exploding relative to sibling components built with an <svg> icon instead
   (which correctly stayed excluded). Reverted to strict leaf-only rather than
   keep patching component-specific exclusions for an unreliable heuristic;
   paragraphs/headings containing inline markup go back to not scaling via
   this rule (same limitation the original leaf-only design always had).
   h1-h6 are explicitly excluded here even though a childless heading also
   technically qualifies as a leaf — they're scaled from JS instead (see
   below), and letting this CSS rule ALSO touch them raced with that JS: the
   class below gets toggled on before syncHeadingScale() runs, so this rule
   would already be scaling the heading (using the wrong PARENT-relative \`em\`
   math) by the time the JS reads getComputedStyle() to cache the "original"
   size — poisoning the cache with an already-wrong value on first read. */
.a11y-target.a11y-fontsize :not(:has(*)):not(:is(h1, h2, h3, h4, h5, h6)) {
  font-size: calc(1em * var(--a11y-s)) !important;
  /* overflow-wrap: anywhere (not the narrower \`break-word\`) — a host's text
     container is very often sized by CSS Grid/Flexbox min-content, which
     ignores break-word's soft-wrap opportunities but does honor anywhere's.
     Without it, scaling text up on a fixed-width card/column pushes the
     whole track wider than its container instead of just wrapping. */
  overflow-wrap: anywhere;
}
/* h1-h6 are excluded from the leaf rule above (scaled from JS instead, see the
   comment below) but still need the same overflow-wrap safeguard — a heading
   scaled to 2x by syncHeadingScale() inside a narrow container overflows
   exactly like scaled body text does. */
.a11y-target.a11y-fontsize :is(h1, h2, h3, h4, h5, h6) {
  overflow-wrap: anywhere;
}
/* h1-h6 are scaled from JS instead of a CSS em-multiplier (see
   syncHeadingScale() in heading-scale.ts, invoked from apply-classes.ts).
   \`em\` in a font-size declaration always resolves against the PARENT's
   computed font-size, never "this element's own other specified size" — so
   no fixed multiplier here (2em, 1em, anything) can correctly preserve an
   arbitrary custom-sized heading (e.g. a clamp()-based hero title). JS reads
   and caches each heading's real original computed size once, then scales
   from that cached value — the only way to get this right for headings
   with page-specific custom sizing rather than a browser-default size. */

/* Example of app-specific selectors — copy this pattern for your own components:
.a11y-target.a11y-fontsize .chip-name  { font-size: calc(14px * var(--a11y-s)) !important; }
.a11y-target.a11y-fontsize .chip-price { font-size: calc(12px * var(--a11y-s)) !important; }
*/

/* Pause animations */
.a11y-target.a11y-no-motion *,
.a11y-target.a11y-no-motion *::before,
.a11y-target.a11y-no-motion *::after { animation: none !important; transition: none !important; }

/* Contrast — continuous intensity (0-100, Quick Adjustments slider), 0 -> filter no-op
   100% -> filter: contrast(200%). Combined into the single filter declaration below
   alongside saturate/grayscale/invert so they all stack instead of one clobbering the
   others (the \`filter\` property isn't additive across separate rules). */
.a11y-target.a11y-contrast { --a11y-contrast: calc(1 + var(--a11y-contrast-level) / 100); }

/* Text spacing — continuous intensity (0-100), 0 -> no-op, 100 -> 0.15em/0.3em. */
.a11y-target.a11y-spacing {
  letter-spacing: calc(var(--a11y-spacing-level) * 0.0015em);
  word-spacing: calc(var(--a11y-spacing-level) * 0.003em);
  overflow-wrap: anywhere;
}

/* Line height — continuous intensity (0-100), 0 -> 1.5 (readable default), 100 -> 2.3. */
.a11y-target.a11y-lh { line-height: calc(1.5 + (var(--a11y-lh-level) / 100) * 0.8) !important; }
.a11y-target.a11y-lh * { line-height: inherit; }

/* Dyslexia friendly — OpenDyslexic (SIL OFL-1.1, free incl. commercial use; import
   the face in your global styles, e.g.
   @import url('https://cdn.jsdelivr.net/npm/@fontsource/opendyslexic/index.css');).
   Its heavy-weighted bottoms are the whole point (meant to stop letters flipping/
   swapping when read), so the effect is visible on font-family alone — the spacing
   and line-height bumps here just push it further, matching the wide-tracking
   guidance OpenDyslexic itself recommends. */
.a11y-target.a11y-dyslexia,
.a11y-target.a11y-dyslexia * {
  font-family: 'OpenDyslexic', sans-serif !important;
  letter-spacing: 0.02em;
  word-spacing: 0.14em;
  line-height: 1.7 !important;
  overflow-wrap: anywhere;
}

/* Saturation, Invert & Contrast — one CSS variable filter system (stackable), gated
   behind :is() so \`filter\` is only ever declared when at least one is active. Any
   \`filter\` value (even a visual no-op like \`contrast(1)\`) creates a new containing
   block for position:fixed descendants — leaving it permanently declared would risk
   breaking position:fixed content a host page keeps inside its own [container], even
   while no accessibility effect is toggled on. Combined into one declaration since the
   \`filter\` property isn't additive across separate rules — the last one wins outright,
   dropping whatever an earlier rule set.

   Saturation is continuous and centered on zero (-100 to 100, Quick Adjustments
   slider): 0 -> saturate(100%), i.e. unchanged/normal; -100 -> saturate(0%), fully
   desaturated/grayscale (no separate grayscale() function needed); 100 ->
   saturate(200%), a strong boost. */
.a11y-target {
  --a11y-saturate: 1;
  --a11y-invert: 0;
  --a11y-contrast: 1;
  /* Monochrome and the color-blindness simulation (below) fold into this same
     declaration too, for the identical non-additive-filter reason. */
  --a11y-grayscale: 0;
  --a11y-cb-filter: saturate(1); /* no-op filter *function* — "none" can't be mixed
                                     into a filter list alongside other functions. */
}
.a11y-target.a11y-saturation { --a11y-saturate: calc(100% + var(--a11y-saturation-level) * 1%); }
.a11y-target.a11y-invert     { --a11y-invert: 1; }
.a11y-target.a11y-monochrome { --a11y-grayscale: 1; }
.a11y-target:is(.a11y-saturation, .a11y-invert, .a11y-contrast, .a11y-monochrome, .a11y-cb-sim) {
  filter: saturate(var(--a11y-saturate)) invert(var(--a11y-invert)) contrast(var(--a11y-contrast))
    grayscale(var(--a11y-grayscale)) var(--a11y-cb-filter);
}

/* Highlight links */
.a11y-target.a11y-highlight-links a {
  outline: 2px solid #ffd400 !important;
  outline-offset: 1px;
  background: rgba(255, 212, 0, 0.18) !important;
  text-decoration: underline !important;
}

/* Highlight titles/headings */
.a11y-target.a11y-highlight-titles :is(h1, h2, h3, h4, h5, h6, [role="heading"]) {
  outline: 2px solid #ffd400 !important;
  outline-offset: 1px;
  background: rgba(255, 212, 0, 0.12) !important;
}

/* Highlight hover/focus — pure CSS pseudo-classes, no JS side effects needed. */
.a11y-target.a11y-highlight-hover *:hover {
  outline: 2px dashed #6d8fe8 !important;
  outline-offset: 1px;
}
.a11y-target.a11y-highlight-focus *:focus-visible {
  outline: 3px solid #6d8fe8 !important;
  outline-offset: 2px;
}

/* Background / Text / Title color overrides — set via CSS custom properties from
   apply-classes.ts (a raw color value, not a class-per-value scheme, since any color
   is possible from the native <input type="color"> picker). Text-color scoping mirrors
   the leaf-only pattern used by font scale/text-align above; title-color is the
   heading-only complement so the two overrides never fight. */
.a11y-target { --a11y-bg-color: ; --a11y-text-color: ; --a11y-title-color: ; }
.a11y-target.a11y-bg-custom { background-color: var(--a11y-bg-color) !important; }
.a11y-target.a11y-text-custom :not(:has(*)):not(:is(h1, h2, h3, h4, h5, h6)) {
  color: var(--a11y-text-color) !important;
}
.a11y-target.a11y-title-custom :is(h1, h2, h3, h4, h5, h6) {
  color: var(--a11y-title-color) !important;
}

/* Hide images */
.a11y-target.a11y-hide-images img,
.a11y-target.a11y-hide-images picture,
.a11y-target.a11y-hide-images [style*="background-image"] { visibility: hidden !important; }

/* Big cursor — oversized SVG arrow, falls back to auto. The url()+hotspot fragment
   itself (--a11y-cursor-url) is generated in JS (cursor-color.ts, set from
   apply-classes.ts) rather than hardcoded here, since the fill color is a user
   choice (cursorColor: 'black' | 'white') and \`cursor\` can't reference a plain
   color via var() the way e.g. \`background\` can — only the whole url()+hotspot
   value is swappable this way. */
.a11y-target.a11y-big-cursor,
.a11y-target.a11y-big-cursor * {
  cursor: var(--a11y-cursor-url), auto !important;
}

/* Text align override — leaf elements only, same scoping as font scale */
.a11y-target.a11y-align-left   :not(:has(*)) { text-align: left !important; }
.a11y-target.a11y-align-center :not(:has(*)) { text-align: center !important; }
.a11y-target.a11y-align-right  :not(:has(*)) { text-align: right !important; }

/* The dictionary popover is created by dictionary.ts and appended to the panel's own
   root, so its styles live in panel.css (which the embed injects into the Shadow DOM
   where that root actually is) — not here. */

/* Reading Guide — host-page-level overlay, not scoped to .a11y-target since it dims the
   whole viewport regardless of which element the panel's other effects target.
   z-index sits in the same ladder as the rest of the panel's fixed-position pieces —
   trigger (2147483000) < backdrop (2147483001) < drawer (2147483002) — one below the
   trigger, so the panel stays fully usable while the guide is active. A plain 998 (the
   old value) sat under any host sticky header with a z-index >= 999, which is common
   enough on real sites that the guide would visibly render behind page chrome instead of
   dimming it. pointer-events: none throughout means it never blocks clicks meant for the
   page or the panel. */
.a11y-reading-guide-band {
  position: fixed;
  left: 0; right: 0;
  background: rgba(0, 0, 0, 0.55);
  pointer-events: none;
  z-index: 2147482999;
}
.a11y-reading-guide-band--top { top: 0; height: 0; }
.a11y-reading-guide-band--bottom { bottom: 0; top: 100vh; }
.a11y-reading-guide-band--smooth { transition: height 0.08s linear, top 0.08s linear; }

/* Virtual Keyboard — host-page-level overlay, mounted at document.documentElement (same
   reasoning as the panel root: must never be filtered by applyClasses, see CLAUDE.md).
   Sits just below the drawer (2147483002) so it stays usable while the panel is open.
   Sized as a fraction of the viewport (clamp()) rather than a fixed pixel width, so it
   reads as a real keyboard on a real screen instead of a tiny fixed-size box. */
.a11y-vkb {
  position: fixed;
  left: 50%;
  bottom: 12px;
  transform: translateX(-50%);
  z-index: 2147483001;
  width: clamp(300px, 44vw, 520px);
  max-width: calc(100vw - 24px);
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px;
  background: #1c1c22;
  border-radius: 12px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
  font-family: system-ui, sans-serif;
}
.a11y-vkb-hdr {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #d4d4dc;
  font-size: 12px;
  font-weight: 600;
  padding: 0 2px 2px;
}
.a11y-vkb-hint { flex: 1; color: #f0a04b; font-weight: 500; }
.a11y-vkb-close {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  border: none;
  border-radius: 50%;
  background: #33333c;
  color: #fff;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
}
.a11y-vkb-close:hover { background: #45454f; }
.a11y-vkb-row { display: flex; gap: 4px; justify-content: center; }
.a11y-vkb-key {
  flex: 1;
  min-width: 0;
  height: clamp(28px, 3.6vw, 36px);
  padding: 0 4px;
  border: none;
  border-radius: 6px;
  background: #33333c;
  color: #fff;
  font-size: clamp(12px, 1.3vw, 14px);
  cursor: pointer;
}
.a11y-vkb-key:hover { background: #45454f; }
.a11y-vkb-key.act { background: #6d8fe8; }
.a11y-vkb-key--space { flex: 4; }
.a11y-vkb-key--back { flex: 1.6; font-size: clamp(14px, 1.6vw, 16px); }
.a11y-vkb-key--enter { flex: 1.8; }
.a11y-vkb-key--shift { flex: 1.3; }
.a11y-vkb-key--caps { flex: 1.3; }

/* Accessibility Checker "Show on page" highlight — applied by highlightScanNode()
   (a11y-scanner.ts) directly to whichever host element a scan flagged, then removed
   after ~2s. Not scoped to .a11y-target: a scan can flag any element inside the scanned
   container regardless of whether the visitor has any other a11y-* effect switched on. */
.a11y-scan-highlight {
  outline: 3px solid #E8702A !important;
  outline-offset: 2px !important;
  border-radius: 2px;
}

/* Voice Over (A11yPrefs.voiceOver) — createVoiceOver() in voice-over.ts.
   .a11y-vo-reading marks the block currently being spoken; not scoped to .a11y-target
   since the reader works whether or not any other a11y-* effect is on.
   .a11y-voiceover-bar is the fixed play/pause/restart/stop control, mounted on <body>
   below the drawer (2147483002) so the panel stays usable. */
.a11y-vo-reading {
  background: rgba(232, 112, 42, 0.18) !important;
  box-shadow: 0 0 0 2px rgba(232, 112, 42, 0.55) !important;
  border-radius: 3px;
}
.a11y-voiceover-bar {
  position: fixed;
  left: 50%;
  bottom: 16px;
  transform: translateX(-50%);
  z-index: 2147483001;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 10px;
  background: #1c1c22;
  border-radius: 999px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
  font-family: Geist, Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}
.a11y-voiceover-btn {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  background: #33333c;
  color: #fff;
  cursor: pointer;
}
.a11y-voiceover-btn:hover { background: #45454f; }
.a11y-voiceover-btn svg { width: 18px; height: 18px; }
.a11y-voiceover-status {
  min-width: 46px;
  padding: 0 4px;
  text-align: center;
  color: #d4d4dc;
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
`,Aa="accesspath-effects-styles",_i=["bottom-right","bottom-left","top-right","top-left"],eo=["circle","rounded-square","pill"],to=["accessibility","motion","contrast","spacing","motor","badge","logo"],ao=["en","es","fr","de","pt"],no=document.currentScript;function io(e){const t=(e==null?void 0:e.dataset)??{},i=t.position,n=t.shape,a=t.icon,r=t.locale;return{profiles:t.profiles?t.profiles.split(",").map(s=>s.trim()).filter(Boolean):void 0,theme:t.theme==="dark"?"dark":"light",storageKey:t.storageKey||"accesspath-prefs",position:i&&_i.includes(i)?i:"bottom-right",shape:n&&eo.includes(n)?n:"circle",icon:a&&to.includes(a)?a:"accessibility",draggable:t.draggable==="true",target:t.target,brand:t.brand,actions:Ca(t.actions,Array.isArray),locale:r&&ao.includes(r)?r:void 0,labels:Ca(t.labels,s=>typeof s=="object"&&s!==null),sections:ka(t.sections),controlCategories:ka(t.controlCategories),hideTrigger:t.hideTrigger==="true",reportUrl:t.reportUrl}}function ka(e){return e?e.split(",").map(t=>t.trim()).filter(Boolean):void 0}function Ca(e,t){if(e)try{const i=JSON.parse(e);return t(i)?i:void 0}catch{return}}function oo(){if(document.getElementById(Aa))return;const e=document.createElement("style");e.id=Aa,e.textContent=Qi,document.head.appendChild(e)}function Sa(){const e=io(no),t=(e.target?document.querySelector(e.target):document.body)??document.body;oo();const i=document.createElement("div");i.id="accesspath-embed-host",document.documentElement.appendChild(i);const n=i.attachShadow({mode:"open"}),a=document.createElement("style");a.textContent=Yi,n.appendChild(a);const r=un(e.storageKey),s=Hi({state:r,isDarkTheme:e.theme==="dark",profiles:e.profiles,container:t,brandColor:e.brand,actions:e.actions,locale:e.locale,labels:e.labels,sections:e.sections,controlCategories:e.controlCategories,reportUrl:e.reportUrl});if(e.hideTrigger)n.appendChild(s.root);else{const d=Ki({onClick:()=>r.open(),position:e.position,shape:e.shape,icon:e.icon,draggable:e.draggable,storageKey:e.storageKey,brandColor:e.brand,locale:e.locale});n.append(s.root,d)}window.AccessPath={open:()=>r.open(),close:()=>r.close(),toggle:()=>r.isOpen?r.close():r.open()};const o=()=>{vn([t],r.prefs,r.activeProfiles)};r.subscribe(o),o()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Sa):Sa()})();
