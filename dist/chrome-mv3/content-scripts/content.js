var content=(function(){"use strict";function no(e){return e}const Pe={chat:{focusQuickPrompt:"Insert",toggleSidebar:"Delete",toggleHistoryMode:"End",scrollUp:"PageUp",scrollDown:"PageDown",historyUp:"ArrowUp",historyDown:"ArrowDown",historyOpen:"Enter",historyExit:"Escape"},search:{moveUp:"ArrowUp",moveDown:"ArrowDown",openResult:"Enter",scrollUp:"PageUp",scrollDown:"PageDown"}};let B=null;function Et(){return new Promise(e=>{chrome.storage.sync.get(["shortcuts"],t=>{t.shortcuts?(B=t.shortcuts,St(B)):B=JSON.parse(JSON.stringify(Pe)),e(B)})})}function St(e){const t=e.chat;t.navigateToSearch&&!t.focusQuickPrompt&&(t.focusQuickPrompt=t.navigateToSearch,delete t.navigateToSearch,chrome.storage.sync.set({shortcuts:e}))}function qe(){return B||Pe}function m(e,t){const n=qe(),o=t.split(".");let i=n;for(const a of o)if(i=i[a],!i)return!1;if(typeof i=="object"){const a=i.meta?e.metaKey:!e.metaKey,r=i.ctrl?e.ctrlKey:!e.ctrlKey,s=i.shift?e.shiftKey:!e.shiftKey;return e.code===i.key&&a&&r&&s}return e.code===i&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey}const At=500,Ct=300,Me=10,Le=40,Be=100;let b=null,f=-1,v=[],ce=null;function W(){return b!==null&&b.style.display==="block"&&v.length>0}function S(e){e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation()}function V(e){e==="next"?f=f<0?0:(f+1)%v.length:f=f<0||f<=0?v.length-1:f-1,Ne()}async function Re(e){if(!e||e.trim().length===0)return[];try{const t=encodeURIComponent(e.trim());return(await(await fetch(`https://www.google.co.jp/complete/search?output=firefox&hl=ja&ie=utf-8&oe=utf-8&q=${t}`)).json())[1]||[]}catch{return[]}}function kt(){if(b)return b;const e=document.createElement("div");return e.className="gemini-autocomplete-list",e.style.cssText=`
    position: fixed;
    background: white;
    border: 1px solid #ddd;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    overflow-y: auto;
    z-index: 10000;
    display: none;
    min-width: 300px;
  `,document.body.appendChild(e),b=e,e}function Tt(e,t,n){const o=e.getBoundingClientRect();t.style.left=`${o.left}px`,t.style.width=`${o.width}px`,t.style.display="block";const i=window.innerHeight-o.bottom-Me,a=o.top-Me,r=Math.floor(i/Le),s=Math.floor(a/Le);r<n.length&&s>r?(t.style.bottom=`${window.innerHeight-o.top}px`,t.style.top="auto",t.style.maxHeight=`${Math.max(a,Be)}px`):(t.style.top=`${o.bottom}px`,t.style.bottom="auto",t.style.maxHeight=`${Math.max(i,Be)}px`)}function _e(e,t){if(!t||t.length===0){w();return}const n=kt();n.innerHTML="",v=t,f=-1,t.forEach((o,i)=>{const a=document.createElement("div");a.className="gemini-autocomplete-item",a.textContent=o,a.style.cssText=`
      padding: 10px 16px;
      cursor: pointer;
      font-size: 14px;
      border-bottom: 1px solid #f0f0f0;
    `,a.addEventListener("mouseenter",()=>{f=i,Ne()}),a.addEventListener("click",()=>{le(e,o)}),n.appendChild(a)}),Tt(e,n,t)}function w(){b&&(b.style.display="none"),v=[],f=-1}function Ne(){if(!b)return;b.querySelectorAll(".gemini-autocomplete-item").forEach((t,n)=>{t.style.backgroundColor=n===f?"#e8f0fe":"transparent"})}function le(e,t){if(e.contentEditable==="true"){for(;e.firstChild;)e.removeChild(e.firstChild);const n=document.createElement("p");n.textContent=t,e.appendChild(n),e.focus();const o=document.createRange(),i=window.getSelection();o.selectNodeContents(e),o.collapse(!1),i?.removeAllRanges(),i?.addRange(o),e.dispatchEvent(new Event("input",{bubbles:!0}))}else e.value=t,e.focus(),e.setSelectionRange(t.length,t.length),e.dispatchEvent(new Event("input",{bubbles:!0}));w()}function de(){const e=document.querySelector('div[contenteditable="true"][role="textbox"]');if(!e){setTimeout(de,At);return}e.addEventListener("keydown",async t=>{if(!(!t.isTrusted||t.isComposing)){if(t.metaKey&&t.code==="Space"){S(t);const o=(e.textContent||"").trim();if(o.length===0){w();return}const i=await Re(o);_e(e,i);return}if(W())if(t.key==="Tab"||t.key==="ArrowDown")S(t),V("next");else if(t.key==="ArrowUp")S(t),V("prev");else if(t.key==="Enter"){S(t);const n=f>=0?f:0;le(e,v[n])}else t.key==="Escape"&&(t.preventDefault(),w())}},!0),document.addEventListener("click",t=>{b&&!b.contains(t.target)&&t.target!==e&&w()})}function He(){if(!window.location.pathname.startsWith("/search"))return;let e=0;const t=10,n=setInterval(()=>{e++;const o=document.querySelector('input[data-test-id="search-input"]')||document.querySelector('input[type="text"][placeholder*="検索"]')||document.querySelector('input[type="text"]');o?(clearInterval(n),o.addEventListener("input",i=>{if(!i.isTrusted)return;if(ce&&clearTimeout(ce),(o.value||"").trim().length===0){w();return}ce=setTimeout(async()=>{const s=(o.value||"").trim();if(s.length===0){w();return}const c=await Re(s);_e(o,c)},Ct)}),o.addEventListener("keydown",i=>{!i.isTrusted||i.isComposing||W()&&(i.key==="Tab"||i.key==="ArrowDown"?(S(i),V("next")):i.key==="ArrowUp"?(S(i),V("prev")):i.key==="Enter"?f>=0&&(S(i),le(o,v[f])):i.key==="Escape"&&(i.preventDefault(),w()))},!0),document.addEventListener("click",i=>{b&&!b.contains(i.target)&&i.target!==o&&w()})):e>=t&&clearInterval(n)},500)}const ue=1500;let q=null,R=0;const It=5e3;function Dt(){const e=Date.now();if(q&&e-R<It)return q;const t=document.querySelector("infinite-scroller.chat-history");if(t&&t.scrollHeight>t.clientHeight)return q=t,R=e,t;if(document.documentElement.scrollHeight>document.documentElement.clientHeight)return q=document.documentElement,R=e,document.documentElement;const n=["infinite-scroller",'main[class*="main"]',".conversation-container",'[class*="chat-history"]','[class*="messages"]',"main",'[class*="scroll"]','div[class*="conversation"]'];for(const o of n){const i=document.querySelector(o);if(i&&i.scrollHeight>i.clientHeight)return q=i,R=e,i}return q=document.documentElement,R=e,document.documentElement}function Oe(e){const t=Dt(),n=window.innerHeight*.1,o=e==="up"?-n:n;t===document.documentElement||t===document.body?window.scrollBy({top:o,behavior:"auto"}):t.scrollBy({top:o,behavior:"auto"})}function _(){const e=document.querySelector('div[contenteditable="true"][role="textbox"]')||document.querySelector('[contenteditable="true"]');if(e&&(e.focus(),e.contentEditable==="true")){const t=document.createRange(),n=window.getSelection();t.selectNodeContents(e),t.collapse(!1),n?.removeAllRanges(),n?.addRange(t)}}const pe="gemini-improve-ui-clipboard-handled-search",$e="gemini-improve-ui-clipboard-fallback";function Pt(e){if(e===null)return!1;const t=e.trim().toLowerCase();return t===""||t==="1"||t==="true"}function Ue(){const e=new URL(window.location.href);if(!e.searchParams.has("clipboard"))return;e.searchParams.delete("clipboard");const t=e.searchParams.toString(),n=`${e.pathname}${t?`?${t}`:""}${e.hash}`;history.replaceState(null,"",n)}function ze(e,t){const n=e.replace(/\s+$/u,""),o=t;return n?o?`${n}

${o}`:n:o}function G(e,t){for(;e.firstChild;)e.removeChild(e.firstChild);const n=document.createElement("p");t.length===0?n.appendChild(document.createElement("br")):n.textContent=t,e.appendChild(n),e.focus();const o=document.createRange(),i=window.getSelection();o.selectNodeContents(e),o.collapse(!1),i?.removeAllRanges(),i?.addRange(o),e.dispatchEvent(new Event("input",{bubbles:!0}))}function me(e){e&&setTimeout(()=>{const t=document.querySelector('button[aria-label*="送信"]')||document.querySelector('button[aria-label*="Send"]')||document.querySelector("button.send-button")||Array.from(document.querySelectorAll("button")).find(n=>n.getAttribute("aria-label")?.includes("送信")||n.getAttribute("aria-label")?.includes("Send"));t&&!t.disabled&&t.click()},500)}function he(){document.getElementById($e)?.remove()}function qt(e){he();const t=document.createElement("div");t.id=$e,t.setAttribute("role","region"),t.setAttribute("aria-label","Clipboard paste helper"),t.style.cssText=["position:fixed","bottom:24px","right:24px","z-index:2147483646","display:flex","align-items:center","gap:8px","padding:10px 12px","border-radius:8px","background:rgba(32,33,36,0.95)","color:#e8eaed","font:13px/1.4 system-ui,sans-serif","box-shadow:0 2px 12px rgba(0,0,0,0.35)"].join(";");const n=document.createElement("span");n.textContent="Clipboard could not be read automatically.";const o=document.createElement("button");o.type="button",o.textContent="Paste from clipboard",o.style.cssText=["cursor:pointer","border:none","border-radius:6px","padding:6px 12px","background:#8ab4f8","color:#202124","font:inherit","font-weight:600"].join(";"),o.addEventListener("click",()=>{(async()=>{let i;try{i=await navigator.clipboard.readText()}catch{return}const a=e.getTextarea();if(!a)return;const r=ze(e.instruction,i);G(a,r),he(),Ue(),sessionStorage.setItem(pe,e.initialSearch),me(e.shouldSend)})()}),t.append(n,o),document.body.appendChild(t)}function Mt(){let e=0;const t=10,n=setInterval(()=>{e++;const o=document.querySelector('div[contenteditable="true"][role="textbox"]');if(o){for(clearInterval(n);o.firstChild;)o.removeChild(o.firstChild);const i=document.createElement("p");i.appendChild(document.createElement("br")),o.appendChild(i),o.focus(),o.dispatchEvent(new Event("input",{bubbles:!0}))}else e>=t&&clearInterval(n)},200)}function Lt(){const e=window.location.search,t=new URLSearchParams(e),n=window.location.pathname,o=n==="/app"||n==="/app/",i=o?t.get("q"):null,a=t.get("qt"),r=i||a||"",s=o&&Pt(t.get("clipboard"));if(s&&sessionStorage.getItem(pe)===e||!r&&!s)return;const c=t.get("send"),l=c===null||c==="true"||c==="1";let d=0;const p=20,u=setInterval(()=>{d++;const h=document.querySelector('div[contenteditable="true"][role="textbox"]');if(h){if(clearInterval(u),s){(async()=>{let D;try{D=await navigator.clipboard.readText()}catch{r.length>0&&G(h,r),qt({instruction:r,shouldSend:l,initialSearch:e,getTextarea:()=>document.querySelector('div[contenteditable="true"][role="textbox"]')});return}const P=ze(r,D);G(h,P),he(),Ue(),sessionStorage.setItem(pe,e),me(l)})();return}G(h,r),me(l)}else d>=p&&clearInterval(u)},200)}function Bt(e){const t=Y();return t.length===0?!1:(e==="up"?t[t.length-1].focus():t[0].focus(),!0)}function Rt(e){const t=Y(),n=t.findIndex(o=>o===document.activeElement);return n===-1?!1:e==="up"?(n>0&&(t[n-1].focus(),window.rememberActionButtonPosition?.(n-1)),!0):(n<t.length-1&&(t[n+1].focus(),window.rememberActionButtonPosition?.(n+1)),!0)}function Y(){return Array.from(document.querySelectorAll('button.deep-dive-button-inline, button[data-action="deep-dive"]')).filter(t=>!(t.closest('[data-test-id*="user"]')||t.closest('[data-test-id*="prompt"]')||t.closest('[class*="user"]')))}const Ke=['button[aria-label="サイドバーを閉じる"]','button[aria-label="Close sidebar"]'],_t=['[data-test-id="side-nav-sparkle-button"]','[data-test-id="side-nav-toggle"]','[data-test-id="side-nav-menu-button"]','button[aria-label="サイドバーを開く"]','button[aria-label="Open sidebar"]','button[aria-label*="Main menu"]','button[aria-label*="メインメニュー"]'];function fe(e){for(const t of e){const n=document.querySelector(t);if(n&&n.offsetParent!==null)return n}return null}function Nt(){return fe(Ke)||fe(_t)}function Ht(){if(fe(Ke))return!0;const e=document.querySelector("bard-sidenav");if(e)return e.getBoundingClientRect().width>100;const t=document.querySelector("mat-sidenav, mat-drawer");return t?t.classList.contains("mat-drawer-opened"):!1}function je(){const e=Nt();e&&e.click()}function Ot(){setTimeout(()=>{Lt()},1e3),setTimeout(()=>{de()},ue),new MutationObserver(()=>{document.querySelector('[aria-busy="true"]')&&window.rememberActionButtonPosition?.(-1)}).observe(document.body,{attributes:!0,attributeFilter:["aria-busy"],subtree:!0})}let A=0,N=!1;const $t=['gem-nav-list-item[data-test-id="conversation"] > a[href^="/app/"]','.conversation-items-container .conversation[data-test-id="conversation"]','bard-sidenav .conversation[data-test-id="conversation"]'],Ut=350;function Q(){for(const e of $t){const t=Array.from(document.querySelectorAll(e)).filter(n=>n.getBoundingClientRect().height>0);if(t.length>0)return t}return[]}function be(e){const t=Q();if(t.length===0)return;A=Math.max(0,Math.min(e,t.length-1)),t.forEach(o=>{o.style.outline="",o.style.outlineOffset=""});const n=t[A];n&&(n.style.outline="2px solid #1a73e8",n.style.outlineOffset="-2px",n.scrollIntoView({block:"nearest",behavior:"auto"}))}function zt(){be(A-1)}function Kt(){be(A+1)}function jt(){const e=Q();e.length===0||!e[A]||(e[A].click(),N=!1,e.forEach(t=>{t.style.outline="",t.style.outlineOffset=""}),Mt())}function X(){N=!1,Q().forEach(t=>{t.style.outline="",t.style.outlineOffset=""})}function ge(){N&&be(A)}function ye(){if(N=!0,document.activeElement&&document.activeElement.blur(),Q().length>0){ge();return}if(!Ht()){je(),window.setTimeout(ge,Ut);return}ge()}function H(){return N}const J="gemini-improve-ui-map-visible";function Ft(e){return`
    #gemini-map-panel {
      position: fixed;
      right: 16px;
      top: 60px;
      bottom: 16px;
      width: 240px;
      background: rgba(248, 249, 250, 0.95);
      border: 1px solid rgba(0, 0, 0, 0.1);
      border-radius: 12px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
      overflow-y: auto;
      z-index: 100;
      padding: 6px 4px;
      font-family: inherit;
      backdrop-filter: blur(8px);
    }
    .dark-theme #gemini-map-panel {
      background: rgba(32, 33, 36, 0.95);
      border-color: rgba(255, 255, 255, 0.12);
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.4);
    }
    #gemini-map-panel .map-header {
      display: none;
    }
    #gemini-map-panel ul {
      list-style: none;
      margin: 0;
      padding: 0;
    }
    #gemini-map-panel li button {
      display: block;
      width: 100%;
      text-align: left;
      background: none;
      border: none;
      border-left: 2px solid transparent;
      border-radius: 0 6px 6px 0;
      padding: 5px 10px 5px 8px;
      margin: 1px 0;
      cursor: pointer;
      font-size: 15px;
      line-height: 1.35;
      color: inherit;
      font-family: inherit;
      word-break: break-word;
      opacity: 0.5;
      transition: background 0.15s, opacity 0.15s, border-color 0.15s;
    }
    #gemini-map-panel li button:hover {
      background: rgba(128, 128, 128, 0.12);
      opacity: 0.85;
    }
    #gemini-map-panel li button.map-item-current {
      opacity: 1;
      background: rgba(26, 115, 232, 0.08);
      border-left-color: #1a73e8;
    }
    #gemini-map-panel li button .map-turn-index {
      display: inline-block;
      min-width: 18px;
      font-size: 10px;
      opacity: 0.5;
      margin-right: 3px;
    }
    body.${J} mat-drawer-content,
    body.${J} bard-sidenav-content {
      padding-right: ${e}px !important;
      box-sizing: border-box !important;
    }
  `}let O=!1,we=!1,x=-1;const M="gemini-map-panel",Fe="gemini-map-styles-v3",Wt=240+16;function Vt(){if(document.getElementById(Fe))return;for(const t of["gemini-map-styles","gemini-map-styles-v2"])document.getElementById(t)?.remove();const e=document.createElement("style");e.id=Fe,e.textContent=Ft(Wt),document.head.appendChild(e)}function Gt(e){let n=e.querySelector('h1, h2, h3, [role="heading"]')?.textContent?.trim()||e.textContent?.trim()||"";return n=n.replace(/^あなたのプロンプト\s*/,""),n=n.replace(/^>\s*/,""),n.substring(0,60)||"(空)"}function xe(){return Array.from(document.querySelectorAll("infinite-scroller.chat-history > .conversation-container"))}function We(){const e=document.createElement("div");e.id=M;const t=document.createElement("div");t.className="map-header",t.textContent="このチャットの流れ",e.appendChild(t);const n=xe();if(n.length===0){const i=document.createElement("div");return i.style.cssText="padding: 10px; opacity: 0.45; font-size: 12px;",i.textContent="チャットがまだありません",e.appendChild(i),e}const o=document.createElement("ul");return n.forEach((i,a)=>{const r=i.querySelector("user-query");if(!r)return;const s=Gt(r),c=document.createElement("li"),l=document.createElement("button"),d=document.createElement("span");d.className="map-turn-index",d.textContent=`${a+1}.`,l.appendChild(d),l.appendChild(document.createTextNode(s)),l.addEventListener("click",()=>{i.scrollIntoView({behavior:"smooth",block:"start"})}),c.appendChild(l),o.appendChild(c)}),e.appendChild(o),e}function $(){const e=document.getElementById(M);return e?Array.from(e.querySelectorAll("li button")):[]}let C=null;const E=new Set;function Ve(){C&&C.disconnect(),E.clear();const e=xe();e.length!==0&&(C=new IntersectionObserver(t=>{t.forEach(i=>{const a=e.indexOf(i.target);a!==-1&&(i.isIntersecting?E.add(a):E.delete(a))});const n=$();if(n.forEach((i,a)=>{i.classList.toggle("map-item-current",E.has(a))}),document.getElementById(M)){const i=n.find((a,r)=>E.has(r));i&&i.scrollIntoView({block:"nearest",behavior:"smooth"})}},{threshold:.15}),e.forEach(t=>C.observe(t)))}function Ge(){C&&(C.disconnect(),C=null),E.clear()}let k=null;function Yt(){k&&k.disconnect();const e=document.querySelector("infinite-scroller.chat-history");if(!e)return;let t=null;k=new MutationObserver(()=>{O&&(t&&clearTimeout(t),t=setTimeout(()=>Xt(),300))}),k.observe(e,{childList:!0,subtree:!1})}function Qt(){k&&(k.disconnect(),k=null)}function Xt(){if(!O)return;const e=document.getElementById(M),t=e?e.scrollTop:0;e&&e.remove(),Ge();const n=We();document.body.appendChild(n),n.scrollTop=t,Ve()}function Ye(){return O}function ve(){return we}function Ee(e){const t=$();if(t.length===0)return;x=Math.max(0,Math.min(e,t.length-1)),t.forEach(o=>{o.style.outline="",o.style.outlineOffset=""});const n=t[x];n&&(n.style.outline="2px solid #1a73e8",n.style.outlineOffset="-2px",n.scrollIntoView({block:"nearest",behavior:"auto"}))}function Qe(){if($().length===0)return!1;we=!0;const t=E.size>0?Math.min(...E):0;return Ee(t),!0}function Jt(){return x<0?null:xe()[x]??null}function Z(){we=!1,x=-1,$().forEach(t=>{t.style.outline="",t.style.outlineOffset=""})}function Zt(){Ee(x-1)}function en(){Ee(x+1)}function tn(){const e=$();e[x]&&(e[x].click(),Z())}function Xe(){Vt();const e=document.getElementById(M);e&&e.remove();const t=We();document.body.appendChild(t),O=!0,document.body.classList.add(J),Ve(),Yt()}function nn(){Z(),Qt(),Ge(),document.body.classList.remove(J);const e=document.getElementById(M);e&&e.remove(),O=!1}let T=0;function U(){return window.location.pathname.startsWith("/search")}function Se(){let e=Array.from(document.querySelectorAll('search-snippet[tabindex="0"]'));return e.length===0&&(e=Array.from(document.querySelectorAll("search-snippet"))),e.length===0&&(e=Array.from(document.querySelectorAll('div.conversation-container[role="option"]'))),e.length===0&&(e=Array.from(document.querySelectorAll('[role="option"].conversation-container'))),e}function Ae(e){const t=Se();if(t.length===0)return;T=Math.max(0,Math.min(e,t.length-1)),t.forEach(o=>{o.style.outline="",o.style.outlineOffset=""});const n=t[T];n&&(n.style.outline="2px solid #1a73e8",n.style.outlineOffset="-2px",n.scrollIntoView({block:"nearest",behavior:"auto"}))}function on(){Ae(T-1);const e=document.querySelector('input[data-test-id="search-input"]');e&&e.focus()}function rn(){Ae(T+1);const e=document.querySelector('input[data-test-id="search-input"]');e&&e.focus()}function an(){const e=Se();if(e.length===0||!e[T])return;const t=e[T],n=t.querySelector("div[jslog]");if(n){n.click(),["mousedown","mouseup","click"].forEach(i=>{n.dispatchEvent(new MouseEvent(i,{view:window,bubbles:!0,cancelable:!0}))}),setTimeout(()=>{t.click()},100);return}const o=t.querySelector("a[href]");if(o){o.click();return}t.click(),["mousedown","mouseup","click"].forEach(i=>{t.dispatchEvent(new MouseEvent(i,{view:window,bubbles:!0,cancelable:!0}))})}function sn(){if(!U())return;let e=0;const t=10,n=setInterval(()=>{e++,Se().length>0?(T=0,Ae(0),clearInterval(n)):e>=t&&clearInterval(n)},500)}function cn(){history.pushState(null,"","/search?hl=ja"),window.dispatchEvent(new PopStateEvent("popstate",{state:null}))}function ln(){U()?history.back():(X(),cn())}const Je="gemini-export-note-button";let y=null;function Ze(){return new Promise((e,t)=>{const n=indexedDB.open("gemini-export",1);n.onupgradeneeded=o=>{o.target.result.createObjectStore("handles")},n.onsuccess=o=>e(o.target.result),n.onerror=()=>t(n.error)})}async function dn(){try{const e=await Ze();return new Promise(t=>{const o=e.transaction("handles","readonly").objectStore("handles").get("save_dir");o.onsuccess=()=>t(o.result||null),o.onerror=()=>t(null)})}catch{return null}}async function et(e){try{const t=await Ze();await new Promise((n,o)=>{const i=t.transaction("handles","readwrite");i.objectStore("handles").put(e,"save_dir"),i.oncomplete=()=>n(),i.onerror=()=>o(i.error)})}catch{}}async function un(){if(y&&await y.queryPermission({mode:"readwrite"})==="granted")return y;const e=await dn();if(e&&(await e.queryPermission({mode:"readwrite"})==="granted"||await e.requestPermission({mode:"readwrite"})==="granted"))return y=e,y;const t=await window.showDirectoryPicker({mode:"readwrite"});return await et(t),y=t,y}function pn(e){const t=new Set(["button","svg","path","mat-icon"]);function n(i){if(i.nodeType===Node.TEXT_NODE)return i.textContent||"";if(i.nodeType!==Node.ELEMENT_NODE)return"";const a=i,r=a.tagName.toLowerCase();if(t.has(r))return"";const s=()=>Array.from(a.childNodes).map(n).join(""),c=r.match(/^h([1-6])$/);if(c){const l="#".repeat(Number(c[1])),d=s().trim();return`
${l} ${d}

`}switch(r){case"p":return s()+`

`;case"br":return`
`;case"hr":return`
---

`;case"ul":case"ol":return s()+`
`;case"li":return`- ${s().replace(/\n+$/,"")}
`;case"b":case"strong":return`**${s()}**`;case"i":case"em":return`*${s()}*`;case"code":return`\`${s()}\``;case"pre":return`\`\`\`
${s()}
\`\`\`

`;case"table":return o(a)+`

`;case"thead":case"tbody":case"tr":case"td":case"th":return"";default:return s()}}function o(i){const a=Array.from(i.querySelectorAll("tr"));if(a.length===0)return"";const r=p=>Array.from(p.querySelectorAll("td, th")).map(u=>Array.from(u.childNodes).map(n).join("").replace(/\n+/g," ").trim()),[s,...c]=a,l=r(s),d=l.map(()=>"---");return[`| ${l.join(" | ")} |`,`| ${d.join(" | ")} |`,...c.map(p=>`| ${r(p).join(" | ")} |`)].join(`
`)}return Array.from(e.childNodes).map(n).join("").replace(/\n{3,}/g,`

`).trim()}const mn=[/^[+＋]$/,/^Google スプレッドシートにエクスポート$/,/^Google Sheets にエクスポート$/,/^Export to Sheets$/];function hn(e){return e.split(`
`).filter(t=>!mn.some(n=>n.test(t.trim()))).join(`
`).replace(/\n{3,}/g,`

`).trim()}async function fn(){const e=document.querySelector("infinite-scroller.chat-history");if(!e)return;z("メッセージを読み込み中...");let t=0;for(let n=0;n<30;n++){e.scrollTop=0,await new Promise(i=>setTimeout(i,400));const o=document.querySelectorAll("user-query").length;if(o===t)break;t=o}e.scrollTop=e.scrollHeight}function bn(){const e=Array.from(document.querySelectorAll("user-query")),t=Array.from(document.querySelectorAll("model-response")),n=[],o=Math.min(e.length,t.length);for(let i=0;i<o;i++){const a=Array.from(e[i].querySelectorAll(".query-text-line")).map(l=>l.innerText.trim()).filter(Boolean).join(`
`),r=t[i].querySelector("message-content .markdown"),s=r?pn(r).trim():void 0,c=s?hn(s):"";(a||c)&&n.push({user:a||"",model:c||""})}return n}function Ce(){return location.pathname.split("/").pop()||"unknown"}function ee(e){return'"'+e.replace(/\\/g,"\\\\").replace(/"/g,'\\"')+'"'}function tt(e,t){return e.split(`
`).map(n=>n===""?"":t+n).join(`
`)}function gn(e){const t=new Date,n=u=>String(u).padStart(2,"0"),i=`${`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}`}T${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`,a=i.replace(/[-:T]/g,""),r=document.querySelector('[data-test-id="conversation-title"]')?.innerText?.trim(),s=(e[0]?.user||"").split(`
`).map(u=>u.trim()).filter(Boolean),c=s.find(u=>!/^https?:\/\//i.test(u))||s[0]||"Gemini chat",l=(r||c).slice(0,60),d=Ce(),p=[`id: ${ee(d)}`,`title: ${ee("Gemini: "+l)}`,`date: ${ee(i)}`,`source: ${ee(location.href)}`,"tags:","  - gemini","  - fleeting","chats:"];for(const u of e)p.push("  - q: |"),p.push(tt(u.user,"      ")),p.push("    a: |"),p.push(tt(u.model,"      "));return{markdown:p.join(`
`),id:a,title:l}}async function nt(e=!1){await fn();const t=bn();if(t.length===0){z("保存できる会話が見つかりません","error");return}let n;try{if(e){const c=await window.showDirectoryPicker({mode:"readwrite"});await et(c),y=c,n=c,z(`保存先を変更: ${c.name}`)}else n=await un()}catch{return}const{markdown:o,title:i}=gn(t),a=Ce(),s=`gemini-${i.replace(/[\\/:*?"<>|]/g,"").replace(/\s+/g,"-").slice(0,40)}-${a}.yaml`;try{const d=await(await(await n.getDirectoryHandle("inbox",{create:!0})).getFileHandle(s,{create:!0})).createWritable();await d.write(o),await d.close(),z(`保存しました: inbox/${s}`)}catch{z("保存に失敗しました","error")}}function z(e,t="success"){const n=document.getElementById("gemini-export-notification");n&&n.remove();const o=document.createElement("div");o.id="gemini-export-notification",o.style.cssText=`
    position: fixed;
    bottom: 24px;
    right: 24px;
    background: ${t==="error"?"#c62828":"#1b5e20"};
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    z-index: 10000;
    font-family: system-ui, sans-serif;
    font-size: 13px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  `,o.textContent=e,document.body.appendChild(o),setTimeout(()=>o.remove(),3e3)}function yn(){if(document.getElementById(Je)||!(document.querySelector("input-area-v2")||document.querySelector("input-container")))return;const t=document.createElement("button");t.id=Je,t.title=`Save as Zettelkasten note
Shift+クリックで保存先を変更`,t.textContent="💾 Save note",t.style.cssText=`
    position: fixed;
    bottom: 100px;
    right: 24px;
    background: #1a73e8;
    color: white;
    border: none;
    border-radius: 20px;
    padding: 8px 16px;
    font-size: 13px;
    font-family: system-ui, sans-serif;
    cursor: pointer;
    z-index: 9999;
    box-shadow: 0 2px 8px rgba(0,0,0,0.25);
    transition: background 0.2s;
  `,t.addEventListener("mouseenter",()=>{t.style.background="#1557b0"}),t.addEventListener("mouseleave",()=>{t.style.background="#1a73e8"}),t.addEventListener("click",n=>nt(n.shiftKey)),document.body.appendChild(t)}function ot(){Ce()!=="app"&&yn()}const it="gemini-improve-ui-input-toolbar";function wn(){const e=document.getElementById(it);if(e)return e;const t=document.querySelector(".input-area .text-input-field, input-area-v2 .text-input-field");if(!t?.parentElement)return null;const n=document.createElement("div");return n.id=it,n.className="gemini-improve-ui-input-toolbar",t.parentElement.insertBefore(n,t),n}function rt(e,t){const n=wn();if(!n)return!1;const o=t?.afterElementId;if(o){const i=document.getElementById(o);if(i?.parentElement===n)return n.insertBefore(e,i.nextSibling),!0}return n.appendChild(e),!0}const K="gemini-quick-prompt-selector",xn="-- クイック --",at=["ここまでの内容をまとめて","続きを教えて","もっと詳しく教えて","具体例を挙げて"];let te=[...at];function vn(){return new Promise(e=>{chrome.storage.sync.get(["quickPrompts"],t=>{t.quickPrompts&&t.quickPrompts.length>0&&(te=t.quickPrompts),e(te)})})}function ke(){return document.querySelector('div[contenteditable="true"][role="textbox"]')||document.querySelector('[contenteditable="true"]')}function En(){return document.querySelector('button[aria-label*="送信"], button[aria-label*="Send"]')||document.querySelector("button.send-button")||Array.from(document.querySelectorAll("button")).find(e=>e.getAttribute("aria-label")?.includes("送信")||e.getAttribute("aria-label")?.includes("Send"))||null}function Sn(e){const t=ke();if(!t)return;for(;t.firstChild;)t.removeChild(t.firstChild);const n=document.createElement("p");n.textContent=e,t.appendChild(n),t.focus();const o=document.createRange(),i=window.getSelection();o.selectNodeContents(t),o.collapse(!1),i?.removeAllRanges(),i?.addRange(o),t.dispatchEvent(new Event("input",{bubbles:!0})),setTimeout(()=>{const a=En();a&&!a.disabled&&a.click()},200)}function st(){const e=document.getElementById(K);e&&e.remove();const t=document.createElement("div");t.id=K,t.className="gemini-deep-dive-mode-selector";const n=document.createElement("select");n.title="クイックプロンプト",n.setAttribute("aria-label","クイックプロンプト");const o=document.createElement("option");if(o.value="",o.textContent=xn,o.disabled=!0,o.selected=!0,n.appendChild(o),te.forEach(r=>{const s=document.createElement("option");s.value=r,s.textContent=r.length>20?r.substring(0,18)+"…":r,s.title=r,n.appendChild(s)}),n.addEventListener("change",()=>{const r=n.value;r&&(Sn(r),n.selectedIndex=0)}),t.appendChild(n),rt(t,{afterElementId:"gemini-deep-dive-mode-selector"}))return;const a=ke()?.closest(".text-input-field");a&&a.appendChild(t)}function An(){const t=document.getElementById(K)?.querySelector("select");t&&(t.focus(),t.showPicker?.())}function Cn(){return document.activeElement?.closest(`#${K}`)!==null}function ct(){vn().then(()=>{let e=0;const t=setInterval(()=>{e++,ke()?(clearInterval(t),setTimeout(()=>st(),500)):e>=15&&clearInterval(t)},500)}),chrome.storage.onChanged.addListener((e,t)=>{t==="sync"&&e.quickPrompts&&(te=e.quickPrompts.newValue||[...at],document.getElementById(K)&&st())})}let ne=-1;function kn(e){ne=e}function Tn(e){if(W()&&(e.key==="ArrowUp"||e.key==="ArrowDown"||e.key==="Enter"||e.key==="Tab"||e.key==="Escape"))return!1;if(m(e,"search.moveUp"))return e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),on(),!0;if(m(e,"search.moveDown"))return e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),rn(),!0;if(m(e,"search.openResult"))return e.isComposing?!1:(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),an(),!0);if(m(e,"search.scrollUp"))return e.preventDefault(),window.scrollBy({top:-window.innerHeight*.8,behavior:"auto"}),!0;if(m(e,"search.scrollDown"))return e.preventDefault(),window.scrollBy({top:window.innerHeight*.8,behavior:"auto"}),!0;const t=qe();return!!Object.values(t.chat).includes(e.code)}function In(e){const t=e.target.matches('input, textarea, [contenteditable="true"]');if(W()&&(e.key==="ArrowUp"||e.key==="ArrowDown"||e.key==="Enter"||e.key==="Tab"||e.key==="Escape"))return!1;if(e.code==="Home"&&!e.metaKey&&!e.ctrlKey)return e.preventDefault(),nt(e.shiftKey),!0;if(e.ctrlKey&&e.shiftKey&&e.code==="KeyD")return e.preventDefault(),window.domAnalyzer?.copyToClipboard(),!0;if(m(e,"chat.focusQuickPrompt")){const n=document.activeElement;if(!(n&&(n.classList?.contains("deep-dive-button-inline")||n.getAttribute("data-action")==="deep-dive")))return e.preventDefault(),Cn()?_():An(),!0}if(m(e,"chat.toggleSidebar"))return e.preventDefault(),je(),!0;if(m(e,"chat.toggleHistoryMode")){e.preventDefault();const n=Y(),o=n.length>0;if(ve())Z(),ye();else if(H())X(),_();else if(t)if(o){let i=ne;(i<0||i>=n.length)&&(i=n.length-1),n[i].focus()}else Ye()&&Qe()||ye();else{const i=document.activeElement;if(i&&(i.classList?.contains("deep-dive-button-inline")||i.getAttribute("data-action")==="deep-dive")){const r=n.findIndex(s=>s===i);r!==-1&&(ne=r),Ye()&&Qe()||ye()}else _()}return!0}if(ve()&&m(e,"chat.historyExit"))return e.preventDefault(),Z(),_(),!0;if(H()&&m(e,"chat.historyExit"))return e.preventDefault(),X(),!0;if(ve()){if(m(e,"chat.historyUp"))return e.preventDefault(),Zt(),!0;if(m(e,"chat.historyDown"))return e.preventDefault(),en(),!0;if(m(e,"chat.historyOpen")){e.preventDefault();const n=Jt();if(tn(),n){const o=Y(),i=o.find(a=>n.contains(a));if(i!==void 0)return ne=o.indexOf(i),i.focus(),!0}return _(),!0}}if(m(e,"chat.scrollUp"))return e.preventDefault(),Oe("up"),!0;if(m(e,"chat.scrollDown"))return e.preventDefault(),Oe("down"),!0;if(H()){if(m(e,"chat.historyUp"))return e.preventDefault(),zt(),!0;if(m(e,"chat.historyDown"))return e.preventDefault(),Kt(),!0;if(m(e,"chat.historyOpen"))return e.preventDefault(),jt(),!0}if(!H()&&t&&(m(e,"chat.historyUp")||m(e,"chat.historyDown"))){const n=document.querySelector('div[contenteditable="true"][role="textbox"]');if(n&&n.textContent?.trim()===""){e.preventDefault();const o=m(e,"chat.historyUp")?"up":"down";return Bt(o),!0}}if(!H()&&!t){const n=document.activeElement;if(n&&(n.classList?.contains("deep-dive-button-inline")||n.getAttribute("data-action")==="deep-dive")){if(m(e,"chat.historyUp")||m(e,"chat.historyDown")){e.preventDefault();const i=m(e,"chat.historyUp")?"up":"down";return Rt(i),!0}if(e.key==="ArrowRight"||e.key==="ArrowLeft")return!1;if(m(e,"chat.historyOpen"))return e.preventDefault(),n.click(),!0}}return!1}const lt="__geminiKeyboardHandlerVersion";function Dn(){const e=Date.now().toString();document[lt]=e,Et().then(()=>{document.addEventListener("keydown",t=>{if(document[lt]===e){if((t.metaKey||t.ctrlKey)&&t.code==="End"){t.preventDefault(),t.stopPropagation(),t.stopImmediatePropagation(),ln();return}if(U()){Tn(t);return}In(t)}},!0)})}function Pn(e,t){const n=new Set(Array.from(t)),o=Array.from(e.children),i=[];let a=[],r=!1;const s=c=>{a.length>0&&!c&&i.push({anchor:a[0],elements:[...a]}),a=[]};for(const c of o){const l=c.tagName,d=l==="P";n.has(c)||l==="H1"||l==="H2"||l==="H3"||l==="H4"||l==="H5"||l==="H6"?(s(r),r=!0):l==="HR"?(s(r),r=!1):d?a.push(c):(s(r),r=!1)}return s(r),i}function dt(e){return e.closest(".table-block-component")??e.closest("table-block")??e.closest(".table-block")}function Te(e){return e.classList.contains("table-block-component")||e.tagName==="TABLE-BLOCK"?!0:e.classList.contains("table-block")&&e.querySelector(":scope > .table-footer")!==null}function qn(e){let t=(e.textContent?.trim()??"")+`

`,n=e.nextElementSibling;for(;n&&!n.matches("h1, h2, h3, h4, h5, h6, hr");){if(Te(n)){n=n.nextElementSibling;continue}t+=(n.textContent?.trim()??"")+`

`,n=n.nextElementSibling}return t.trim()}function ut(e){let t="";return e.querySelectorAll("tr").forEach((o,i)=>{const a=o.querySelectorAll("td, th"),r=Array.from(a).map(s=>s.textContent?.trim()??"");t+="| "+r.join(" | ")+` |
`,i===0&&(t+="| "+r.map(()=>"---").join(" | ")+` |
`)}),t.trim()}function Mn(e,t){const n=t.querySelectorAll("td, th");return"| "+Array.from(n).map(i=>i.textContent?.trim()??"").join(" | ")+" |"}function Ln(e){return e.textContent?.trim()??""}const oe=[{id:"default",prompt:"これについて詳しく"}],I=Math.random().toString(36).substr(2,9);function Bn(e){requestAnimationFrame(()=>{requestAnimationFrame(()=>{e.focus();const t=document.createRange(),n=window.getSelection();t.selectNodeContents(e),t.collapse(!1),n?.removeAllRanges(),n?.addRange(t),e.dispatchEvent(new Event("input",{bubbles:!0}))})})}function pt(e,t){const n=document.querySelector('div[contenteditable="true"][role="textbox"]');if(n){for(;n.firstChild;)n.removeChild(n.firstChild);e.split(`
`).forEach(o=>{const i=document.createElement("p");o.trim()===""?i.appendChild(document.createElement("br")):i.textContent=o,n.appendChild(i)}),Bn(n),t&&setTimeout(()=>{const o=document.querySelector('button[aria-label*="送信"], button[aria-label*="Send"]');o&&!o.disabled&&o.click()},100)}}function Rn(e,t){const i=e.getContent().split(`
`).map(a=>`> ${a}`).join(`
`)+`

`+(t.prompt||"これについて詳しく");pt(i,!0),chrome.storage.sync.get(["deepDiveRecentModes"],a=>{const r=(a.deepDiveRecentModes||[]).filter(s=>s!==t.id);r.unshift(t.id),chrome.storage.sync.set({deepDiveRecentModes:r.slice(0,20)})})}async function ie(e,t=!1){if(!document.querySelector('div[contenteditable="true"][role="textbox"]'))return;const o=e.getContent().split(`
`).map(r=>`> ${r}`).join(`
`);let i,a=!1;if(t)i=o+`

`;else{const r=await new Promise(u=>{chrome.storage.sync.get(["deepDiveModes","currentDeepDiveModeId"],u)}),s=r.deepDiveModes&&r.deepDiveModes.length>0?r.deepDiveModes:oe;let d=new URLSearchParams(location.search).get("mode_id")||r.currentDeepDiveModeId||s[0]?.id;s.some(u=>u.id===d)||(d=s[0]?.id);const p=s.find(u=>u.id===d)||s[0]||oe[0];i=o+`

`+(p.prompt||"これについて詳しく"),a=!0}pt(i,a)}async function mt(e,t){L();const n=await new Promise(h=>{chrome.storage.sync.get(["deepDiveModes","currentDeepDiveModeId","deepDiveRecentModes"],h)}),o=n.deepDiveModes&&n.deepDiveModes.length>0?n.deepDiveModes:oe,i=n.deepDiveRecentModes||[],a=[...o].sort((h,D)=>{const P=i.indexOf(h.id),g=i.indexOf(D.id);return P===-1&&g===-1?0:P===-1?1:g===-1?-1:P-g}),r=document.createElement("div");r.className="deep-dive-template-popup",r.id="deep-dive-template-popup",r.setAttribute("role","menu");const s=(h,D,P)=>{const g=document.createElement("button");return g.className="deep-dive-template-item",g.setAttribute("role","menuitem"),g.textContent=h,D&&(g.title=D),g.addEventListener("mousedown",j=>{j.preventDefault(),j.stopPropagation()}),g.addEventListener("click",j=>{j.preventDefault(),j.stopPropagation(),L(),P()}),g};a.forEach(h=>{r.appendChild(s(h.id,h.prompt||"",()=>Rn(t,h)))}),document.body.appendChild(r);const c=e.getBoundingClientRect(),l=160;let d=c.left+window.scrollX;d+l>window.innerWidth-8&&(d=window.innerWidth-l-8),r.style.top=`${c.bottom+window.scrollY+4}px`,r.style.left=`${d}px`;const p=Array.from(r.querySelectorAll(".deep-dive-template-item"));let u=0;p[0]?.focus(),r.addEventListener("keydown",h=>{h.key==="Escape"||h.key==="ArrowLeft"?(h.preventDefault(),L(),e.focus()):h.key==="ArrowDown"?(h.preventDefault(),u=(u+1)%p.length,p[u].focus()):h.key==="ArrowUp"?(h.preventDefault(),u=(u-1+p.length)%p.length,p[u].focus()):h.key==="Tab"&&(h.preventDefault(),h.shiftKey?u=(u-1+p.length)%p.length:u=(u+1)%p.length,p[u].focus())}),setTimeout(()=>{document.addEventListener("click",L,{once:!0})},0)}function L(){document.getElementById("deep-dive-template-popup")?.remove()}function _n(e){const t=document.createElement("button");t.className="deep-dive-button-inline",t.setAttribute("aria-label","Deep dive into this content"),t.setAttribute("data-action","deep-dive"),t.setAttribute("data-initialized",I),t.title="Deep dive into this content",t._deepDiveTarget=e;const n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("width","16"),n.setAttribute("height","16"),n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("fill","currentColor");const o=document.createElementNS("http://www.w3.org/2000/svg","path");o.setAttribute("d","M19 15l-6 6-1.5-1.5L15 16H4V9h2v5h9l-3.5-3.5L13 9l6 6z"),n.appendChild(o),t.appendChild(n),t.addEventListener("click",a=>{a.preventDefault(),a.stopPropagation(),ie(e,!1)}),t.addEventListener("keydown",a=>{if(m(a,"chat.focusQuickPrompt")){if(!a.isTrusted||a.isComposing)return;a.preventDefault(),a.stopPropagation(),ie(e,!0);return}if(a.key==="ArrowRight"&&!a.altKey&&!a.ctrlKey&&!a.metaKey){const r=e.element.querySelector(".deep-dive-expand-button");r&&(a.preventDefault(),a.stopPropagation(),ht(e,r))}else a.key==="ArrowLeft"&&!a.altKey&&!a.ctrlKey&&!a.metaKey&&(a.preventDefault(),a.stopPropagation(),document.getElementById("deep-dive-template-popup")?(L(),t.focus()):mt(t,e))});let i=null;if((e.type==="section"||e.type==="list"||e.type==="table")&&(i=Nn(e)),e.type==="section")e.element.style.position="relative",e.element.style.display="flex",e.element.style.alignItems="center",e.element.style.gap="8px",e.element.appendChild(t),i&&e.element.appendChild(i);else if(e.type==="table"){const a=e.element.querySelector(".table-footer");if(a){const r=a.querySelector(".copy-button");r?(a.insertBefore(t,r),i&&a.insertBefore(i,r)):(a.appendChild(t),i&&a.appendChild(i))}}else e.type==="blockquote"?(e.element.style.position="relative",t.style.position="absolute",t.style.top="8px",t.style.right="8px",e.element.appendChild(t)):e.type==="orphan"?(e.element.style.position="relative",t.style.position="absolute",t.style.top="0",t.style.right="0",e.element.appendChild(t)):e.type==="list"&&(e.element.style.position="relative",t.style.position="absolute",t.style.top="0",t.style.right="0",e.element.appendChild(t),i&&(i.style.position="absolute",i.style.top="0",i.style.right="32px",e.element.appendChild(i)))}function Nn(e){const t=document.createElement("button");return t.className="deep-dive-expand-button",t.setAttribute("aria-label","Expand to select"),t.setAttribute("data-action","expand"),t.setAttribute("tabindex","-1"),t.title="Expand to select",t.textContent="+",t.style.fontSize="14px",t.style.fontWeight="bold",t.dataset.targetId=Math.random().toString(36).substr(2,9),e.expandButtonId=t.dataset.targetId,t.addEventListener("click",n=>{n.preventDefault(),n.stopPropagation(),ht(e,t)}),t}function ht(e,t){t.getAttribute("data-action")==="collapse"?(On(e),t.setAttribute("data-action","expand"),t.setAttribute("aria-label","Expand to select"),t.title="Expand to select",t.textContent="+"):(Hn(e),t.setAttribute("data-action","collapse"),t.setAttribute("aria-label","Collapse"),t.title="Collapse",t.textContent="-")}function Hn(e){if(e.type==="section"){let n=e.element.nextElementSibling;for(;n&&!n.matches("h1, h2, h3, h4, h5, h6, hr");){if(Te(n)){n=n.nextElementSibling;continue}n.tagName==="P"&&!n.querySelector(".deep-dive-child-button")&&re(n),(n.tagName==="UL"||n.tagName==="OL")&&n.hasAttribute("data-path-to-node")&&n.querySelectorAll(":scope > li").forEach(i=>{i.querySelector(".deep-dive-child-button")||re(i)}),n=n.nextElementSibling}}else if(e.type==="list")e.element.querySelectorAll(":scope > li").forEach(n=>{n.querySelector(".deep-dive-child-button")||re(n)});else if(e.type==="table"){const t=e.element.querySelector("table[data-path-to-node]");if(!t)return;t.querySelectorAll("tr").forEach(n=>{n.querySelector(".deep-dive-child-button")||re(n,()=>Mn(t,n))})}}function re(e,t=()=>e.textContent?.trim()??""){e.style.position="relative";const n=document.createElement("button");n.className="deep-dive-button-inline deep-dive-child-button",n.setAttribute("aria-label","Deep dive into this content"),n.setAttribute("data-action","deep-dive"),n.title="Deep dive into this content",n.style.position="absolute",n.style.top="0",n.style.right="0";const o=document.createElementNS("http://www.w3.org/2000/svg","svg");o.setAttribute("width","16"),o.setAttribute("height","16"),o.setAttribute("viewBox","0 0 24 24"),o.setAttribute("fill","currentColor");const i=document.createElementNS("http://www.w3.org/2000/svg","path");i.setAttribute("d","M19 15l-6 6-1.5-1.5L15 16H4V9h2v5h9l-3.5-3.5L13 9l6 6z"),o.appendChild(i),n.appendChild(o);const a={type:"child",element:e,getContent:t};n.addEventListener("click",r=>{r.preventDefault(),r.stopPropagation(),ie(a,!1)}),n.addEventListener("keydown",r=>{if(m(r,"chat.focusQuickPrompt")){if(!r.isTrusted||r.isComposing)return;r.preventDefault(),r.stopPropagation(),ie(a,!0);return}r.key==="ArrowLeft"&&!r.altKey&&!r.ctrlKey&&!r.metaKey&&(r.preventDefault(),r.stopPropagation(),document.getElementById("deep-dive-template-popup")?(L(),n.focus()):mt(n,a))}),e.appendChild(n)}function On(e){if(e.type==="section"){let n=e.element.nextElementSibling;for(;n&&!n.matches("h1, h2, h3, h4, h5, h6, hr");){if(Te(n)){n=n.nextElementSibling;continue}n.querySelectorAll(".deep-dive-child-button").forEach(o=>o.remove()),n=n.nextElementSibling}}else e.type==="list"?e.element.querySelectorAll(".deep-dive-child-button").forEach(t=>t.remove()):e.type==="table"&&e.element.querySelectorAll(".deep-dive-child-button").forEach(t=>t.remove())}function ft(){const e=document.querySelectorAll(".markdown-main-panel");e.length!==0&&e.forEach(t=>{const n=[],o=t.querySelectorAll("h1[data-path-to-node], h2[data-path-to-node], h3[data-path-to-node], h4[data-path-to-node], h5[data-path-to-node], h6[data-path-to-node]");o.length>0?(o.forEach(s=>{const c=s.querySelector(".deep-dive-button-inline");if(c){if(c.getAttribute("data-initialized")===I)return;s.querySelectorAll(".deep-dive-button-inline, .deep-dive-expand-button").forEach(l=>l.remove())}n.push({type:"section",element:s,getContent:()=>qn(s)})}),t.querySelectorAll("table[data-path-to-node]").forEach(s=>{const c=dt(s);if(c){const l=c.querySelector(".deep-dive-button-inline");if(l){if(l.getAttribute("data-initialized")===I)return;l.remove()}c.querySelectorAll(".deep-dive-expand-button, .deep-dive-child-button").forEach(d=>d.remove()),n.push({type:"table",element:c,getContent:()=>ut(s)})}}),Pn(t,o).forEach(s=>{const c=s.anchor.querySelector(".deep-dive-button-inline");if(c){if(c.getAttribute("data-initialized")===I)return;c.remove()}n.push({type:"orphan",element:s.anchor,getContent:()=>s.elements.map(l=>l.textContent?.trim()??"").filter(Boolean).join(`

`)})})):(t.querySelectorAll("table[data-path-to-node]").forEach(c=>{const l=dt(c);if(l){const d=l.querySelector(".deep-dive-button-inline");if(d){if(d.getAttribute("data-initialized")===I)return;d.remove()}l.querySelectorAll(".deep-dive-expand-button, .deep-dive-child-button").forEach(p=>p.remove()),n.push({type:"table",element:l,getContent:()=>ut(c)})}}),t.querySelectorAll("blockquote[data-path-to-node]").forEach(c=>{const l=c.querySelector(".deep-dive-button-inline");if(l){if(l.getAttribute("data-initialized")===I)return;l.remove()}n.push({type:"blockquote",element:c,getContent:()=>c.textContent?.trim()??""})}),t.querySelectorAll("ol[data-path-to-node], ul[data-path-to-node]").forEach(c=>{const l=c.querySelector(":scope > .deep-dive-button-inline");if(l){if(l.getAttribute("data-initialized")===I)return;c.querySelectorAll(".deep-dive-button-inline, .deep-dive-expand-button").forEach(u=>u.remove())}let d=c.parentElement,p=!1;for(;d&&d!==t;){if((d.tagName==="OL"||d.tagName==="UL")&&d.hasAttribute("data-path-to-node")){p=!0;break}d=d.parentElement}p||n.push({type:"list",element:c,getContent:()=>Ln(c)})})),n.forEach(a=>_n(a))})}function bt(){const e=document.getElementById("gemini-deep-dive-mode-selector");e&&e.remove(),chrome.storage.sync.get(["deepDiveModes","currentDeepDiveModeId"],t=>{const n=t.deepDiveModes&&t.deepDiveModes.length>0?t.deepDiveModes:oe,o=document.createElement("div");o.id="gemini-deep-dive-mode-selector",o.className="gemini-deep-dive-mode-selector";const i=document.createElement("select");i.id="gemini-deep-dive-mode",i.title="深掘りモード",i.setAttribute("aria-label","深掘りモード"),n.forEach(c=>{const l=document.createElement("option");l.value=c.id,l.textContent=c.id,i.appendChild(l)}),i.addEventListener("change",()=>{chrome.storage.sync.set({currentDeepDiveModeId:i.value})}),o.appendChild(i),rt(o)||document.body.appendChild(o);const r=new URLSearchParams(location.search).get("mode_id");let s=t.currentDeepDiveModeId;r&&n.some(c=>c.id===r)&&(s=r,chrome.storage.sync.set({currentDeepDiveModeId:r})),s&&n.some(c=>c.id===s)?i.value=s:n.length>0&&(i.value=n[0].id)})}const $n=`
    /* 表の幅は entrypoints/content の applyCustomStyles で会話カラムいっぱいに指定 */
    .markdown-main-panel .table-content {
      scroll-padding-inline: 32px;
    }
    .markdown-main-panel tr .deep-dive-child-button {
      scroll-margin-inline: 40px;
    }
    .deep-dive-button-inline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      padding: 0;
      border: none;
      border-radius: 14px;
      background: transparent;
      color: #5f6368;
      cursor: pointer;
      transition: all 0.2s;
      flex-shrink: 0;
    }
    .deep-dive-button-inline:hover {
      background: rgba(0, 0, 0, 0.05);
      color: #1a73e8;
    }
    .deep-dive-button-inline:focus {
      outline: 2px solid #1a73e8;
      outline-offset: 2px;
    }
    .deep-dive-button-inline svg {
      width: 16px;
      height: 16px;
    }
    .deep-dive-expand-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      padding: 0;
      border: none;
      border-radius: 14px;
      background: transparent;
      color: #5f6368;
      cursor: pointer;
      transition: all 0.2s;
      flex-shrink: 0;
      font-size: 14px;
      font-weight: bold;
    }
    .deep-dive-expand-button:hover {
      background: rgba(0, 0, 0, 0.05);
      color: #1a73e8;
    }
    .deep-dive-expand-button:focus {
      outline: 2px solid #1a73e8;
      outline-offset: 2px;
    }
    blockquote[data-path-to-node] {
      padding-top: 40px;
    }
    .gemini-improve-ui-input-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      width: 100%;
      max-width: min(var(--chat-max-width, 900px), 100%);
      box-sizing: border-box;
      padding: 0 4px 8px;
    }
    .gemini-deep-dive-mode-selector {
      display: inline-flex !important;
      align-items: center;
      flex-shrink: 0;
      white-space: nowrap;
    }
    body > .gemini-deep-dive-mode-selector {
      position: fixed;
      bottom: 100px;
      left: 320px;
      z-index: 9999;
    }
    .gemini-deep-dive-mode-selector select {
      padding: 4px 8px;
      border: 1px solid #dadce0;
      border-radius: 8px;
      background: #fff;
      font-size: 13px;
      color: #5f6368;
      cursor: pointer;
      min-width: 7rem;
      max-width: 12rem;
    }
    .gemini-deep-dive-mode-selector select:hover {
      border-color: #1a73e8;
      color: #1a73e8;
    }
    .deep-dive-template-popup {
      position: absolute;
      z-index: 99999;
      display: flex;
      flex-direction: column;
      min-width: 160px;
      padding: 4px 0;
      background: #fff;
      border: 1px solid #dadce0;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      outline: none;
    }
    .deep-dive-template-item {
      display: block;
      width: 100%;
      padding: 7px 14px;
      border: none;
      background: transparent;
      text-align: left;
      font-size: 13px;
      color: #3c4043;
      cursor: pointer;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .deep-dive-template-item:hover,
    .deep-dive-template-item:focus {
      background: #f1f3f4;
      color: #1a73e8;
      outline: none;
    }
  `;function Un(){const e="gemini-deep-dive-styles";if(document.getElementById(e))return;const t=document.createElement("style");t.id=e,t.textContent=$n,document.head.appendChild(t)}let Ie=null;function zn(){Un();const e=()=>{document.querySelector('button[aria-label*="ツール"], button[aria-label*="Tool"], button[aria-label*="ファイル"], button[aria-label*="追加"]')||document.querySelector('div[contenteditable="true"][role="textbox"]')?bt():setTimeout(e,500)};e(),chrome.storage.onChanged.addListener((n,o)=>{o==="sync"&&n.deepDiveModes&&location.href.includes("gemini.google.com")&&document.querySelector('button[aria-label*="ツール"], button[aria-label*="Tool"], div[contenteditable="true"][role="textbox"]')&&bt()}),new MutationObserver(n=>{let o=!1;for(const i of n){if(i.addedNodes.length>0){for(const a of i.addedNodes)if(a.nodeType===1){const r=a;if(r.matches?.("[data-path-to-node]")||r.querySelector?.("[data-path-to-node]")){o=!0;break}}}if(o)break}o&&(Ie&&clearTimeout(Ie),Ie=setTimeout(()=>ft(),500))}).observe(document.body,{childList:!0,subtree:!0}),setTimeout(()=>ft(),1e3)}class Kn{constructor(){this.elementSelectors={textarea:['[role="textbox"][contenteditable="true"]','[aria-label*="プロンプト"]',".ql-editor.textarea",'rich-textarea [contenteditable="true"]'],sidebar:['[role="navigation"]',"bard-sidenav",".side-nav-container","aside"],sidebarToggle:['button[aria-label="サイドバーを閉じる"]','button[aria-label="Close sidebar"]','[data-test-id="side-nav-sparkle-button"]','[data-test-id="side-nav-toggle"]','button[aria-label="サイドバーを開く"]','button[aria-label="Open sidebar"]','button[aria-label*="メインメニュー"]','button[aria-label*="Main menu"]','button[data-test-id="side-nav-menu-button"]'],chatHistory:['gem-nav-list-item[data-test-id="conversation"] > a[href^="/app/"]','.conversation[role="button"]','[data-test-id="conversation"]',".conversation-items-container .conversation"],newChatButton:['a[href="https://gemini.google.com/app"]','a[aria-label*="新規作成"]','[data-test-id="new-chat-button"]'],copyButtons:['button[aria-label*="コピー"]','button[aria-label*="Copy"]',".copy-button"],chatContainer:["chat-window","main.main",".conversation-container"]}}findElement(t){const n=this.elementSelectors[t]||[];for(const o of n)try{const i=document.querySelector(o);if(i)return{element:i,selector:o}}catch{}return{element:null,selector:null}}findAllElements(){const t={};for(const n in this.elementSelectors)t[n]=this.findElement(n);return t}capturePageStructure(){return{timestamp:Date.now(),url:window.location.href,title:document.title,elements:this.findAllElements(),interactiveElements:this.getInteractiveElements(),metadata:{viewport:{width:window.innerWidth,height:window.innerHeight},scrollPosition:{x:window.scrollX,y:window.scrollY}}}}getInteractiveElements(){const t=[];return document.querySelectorAll('button, a, input, textarea, [role="button"], [contenteditable="true"]').forEach((i,a)=>{if(a>=50)return;const r=i.getBoundingClientRect();r.width===0||r.height===0||t.push({index:a,type:i.tagName.toLowerCase(),role:i.getAttribute("role")||"",ariaLabel:i.getAttribute("aria-label")||"",text:i.textContent?.trim().substring(0,50)||"",description:i.getAttribute("description")||"",isVisible:r.width>0&&r.height>0,position:{x:Math.round(r.x),y:Math.round(r.y)}})}),t}exportForAI(){const t=this.capturePageStructure();let n=`## Gemini Chat Page Structure

`;n+=`**URL**: ${t.url}
`,n+=`**Title**: ${t.title}

`,n+=`### Main Elements

`;for(const[o,i]of Object.entries(t.elements))i.element?n+=`- **${o}**: \`${i.selector}\` ✓
`:n+=`- **${o}**: Not found ✗
`;return n+=`
### Interactive Elements (${t.interactiveElements.length})

`,t.interactiveElements.slice(0,10).forEach(o=>{o.text&&(n+=`- [${o.type}] ${o.text} (${o.ariaLabel||o.role})
`)}),n}async copyToClipboard(){const t=this.exportForAI();try{return await navigator.clipboard.writeText(t),this.showNotification("ページ構造をクリップボードにコピーしました"),!0}catch{return this.showNotification("コピーに失敗しました","error"),!1}}showNotification(t,n="success"){const o=document.createElement("div");o.style.cssText=`
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${n==="error"?"#f44336":"#4CAF50"};
      color: white;
      padding: 16px 24px;
      border-radius: 4px;
      z-index: 10000;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 14px;
      animation: slideIn 0.3s ease-out;
    `,o.textContent=t;const i=document.createElement("style");i.textContent=`
      @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
    `,document.head.appendChild(i),document.body.appendChild(o),setTimeout(()=>{o.style.transition="opacity 0.3s",o.style.opacity="0",setTimeout(()=>o.remove(),300)},3e3)}}function jn(){window.domAnalyzer=new Kn,window.analyzePage=()=>{console.log(window.domAnalyzer.capturePageStructure())},window.copyPageStructure=()=>{window.domAnalyzer.copyToClipboard()}}const Fn=`
    .gems-list-container {
      display: none !important;
    }
    .side-nav-entry-container {
      display: none !important;
    }
    /* Notebook sidebar list (legacy + current DOM) */
    project-sidenav-list {
      display: none !important;
    }
    /* Top actions: new chat, search, library, Gem (lr26 sidebar) */
    bard-sidenav .top-action-list,
    bard-sidenav mat-nav-list.top-action-list-scrollable {
      display: none !important;
    }
    /* Notebook section (keep「最近」/ Recent chats for End-key navigation) */
    bard-sidenav expandable-section:has(button[aria-label*="ノートブック"]),
    bard-sidenav expandable-section:has(button[aria-label*="Notebook"]) {
      display: none !important;
    }
    mat-drawer-content,
    .mat-drawer-inner-container,
    bard-sidenav-content {
      min-width: 0 !important;
    }
    main.main {
      min-width: 0 !important;
      box-sizing: border-box !important;
    }
    chat-window {
      box-sizing: border-box !important;
      width: 100% !important;
      min-width: 0 !important;
      max-width: min(var(--chat-max-width, 900px), 100%) !important;
      margin-left: 0 !important;
      margin-right: auto !important;
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }
    .conversation-container {
      box-sizing: border-box !important;
      min-width: 0 !important;
      max-width: min(var(--chat-max-width, 900px), 100%) !important;
      margin-left: 0 !important;
      margin-right: auto !important;
    }
    chat-window .markdown-main-panel,
    .conversation-container .markdown-main-panel,
    chat-window .markdown,
    .conversation-container .markdown {
      min-width: 0 !important;
      max-width: 100% !important;
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }
    /* Heading hierarchy: font-weight only (size stays Gemini default) */
    chat-window .markdown-main-panel h1,
    .conversation-container .markdown-main-panel h1,
    chat-window .markdown h1,
    .conversation-container .markdown h1 {
      font-weight: 700 !important;
    }
    chat-window .markdown-main-panel h2,
    .conversation-container .markdown-main-panel h2,
    chat-window .markdown h2,
    .conversation-container .markdown h2,
    chat-window .markdown-main-panel h3,
    .conversation-container .markdown-main-panel h3,
    chat-window .markdown h3,
    .conversation-container .markdown h3,
    chat-window .markdown-main-panel h4,
    .conversation-container .markdown-main-panel h4,
    chat-window .markdown h4,
    .conversation-container .markdown h4 {
      font-weight: 600 !important;
    }
    chat-window .markdown-main-panel h5,
    .conversation-container .markdown-main-panel h5,
    chat-window .markdown h5,
    .conversation-container .markdown h5,
    chat-window .markdown-main-panel h6,
    .conversation-container .markdown-main-panel h6,
    chat-window .markdown h6,
    .conversation-container .markdown h6 {
      font-weight: 600 !important;
    }
    .conversation-container .markdown-main-panel table-block,
    .conversation-container .markdown-main-panel .table-block-component,
    .conversation-container .markdown-main-panel .table-block,
    chat-window .markdown-main-panel table-block,
    chat-window .markdown-main-panel .table-block-component,
    chat-window .markdown-main-panel .table-block {
      display: block !important;
      width: 100% !important;
      max-width: none !important;
      box-sizing: border-box !important;
    }
    .conversation-container .markdown-main-panel .table-content,
    chat-window .markdown-main-panel .table-content {
      width: 100% !important;
      max-width: none !important;
      overflow-x: visible !important;
      box-sizing: border-box !important;
    }
    .conversation-container .markdown-main-panel table[data-path-to-node],
    chat-window .markdown-main-panel table[data-path-to-node] {
      width: 100% !important;
      max-width: none !important;
      table-layout: fixed !important;
      box-sizing: border-box !important;
    }
    .conversation-container .markdown-main-panel table[data-path-to-node] th,
    .conversation-container .markdown-main-panel table[data-path-to-node] td,
    chat-window .markdown-main-panel table[data-path-to-node] th,
    chat-window .markdown-main-panel table[data-path-to-node] td {
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }
    /* Compose bar: match chat column width; do not squeeze the text column */
    fieldset.input-area-container {
      max-width: min(var(--chat-max-width, 900px), 100%) !important;
      width: 100% !important;
      box-sizing: border-box !important;
    }
    .input-area .text-input-field {
      width: 100% !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }
    .text-input-field > .single-line-format {
      min-width: 0 !important;
    }
    .text-input-field-main-area {
      flex: 1 1 auto !important;
      min-width: 0 !important;
    }
    rich-textarea,
    .text-input-field_textarea,
    .text-input-field_textarea-inner,
    .text-input-field .ql-editor.textarea {
      width: 100% !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }
  `,Wn={matches:["https://gemini.google.com/*"],runAt:"document_end",main(){window.rememberActionButtonPosition=kn,jn(),Qn()}};function gt(){const e="gemini-improve-ui-custom-styles";document.getElementById(e)?.remove();const t=document.createElement("style");t.id=e,t.textContent=Fn,document.head.appendChild(t)}function yt(e){document.documentElement.style.setProperty("--chat-max-width",`${e}px`)}function Vn(){chrome.storage.sync.get(["chatWidth"],e=>{yt(e.chatWidth||900)})}function Gn(){setTimeout(()=>{de(),He(),document.getElementById("gemini-export-note-button")?.remove(),ot(),U()||(Xe(),ct())},ue)}function Yn(){setTimeout(()=>{document.getElementById("gemini-export-note-button")?.remove(),ot(),Xe()},ue)}function Qn(){Vn(),gt(),window.addEventListener("popstate",()=>{X()});let e=location.href;new MutationObserver(()=>{const t=location.href;t!==e&&(e=t,window.rememberActionButtonPosition?.(-1),nn(),Gn())}).observe(document,{subtree:!0,childList:!0}),Dn(),U()?(sn(),He()):(Ot(),zn(),ct(),Yn()),chrome.storage.onChanged.addListener((t,n)=>{n==="sync"&&t.chatWidth&&(yt(t.chatWidth.newValue),gt())})}function ae(e,...t){}const Xn={debug:(...e)=>ae(console.debug,...e),log:(...e)=>ae(console.log,...e),warn:(...e)=>ae(console.warn,...e),error:(...e)=>ae(console.error,...e)},wt=globalThis.browser?.runtime?.id?globalThis.browser:globalThis.chrome;var xt=class vt extends Event{static EVENT_NAME=De("wxt:locationchange");constructor(t,n){super(vt.EVENT_NAME,{}),this.newUrl=t,this.oldUrl=n}};function De(e){return`${wt?.runtime?.id}:content:${e}`}const Jn=typeof globalThis.navigation?.addEventListener=="function";function Zn(e){let t,n=!1;return{run(){n||(n=!0,t=new URL(location.href),Jn?globalThis.navigation.addEventListener("navigate",o=>{const i=new URL(o.destination.url);i.href!==t.href&&(window.dispatchEvent(new xt(i,t)),t=i)},{signal:e.signal}):e.setInterval(()=>{const o=new URL(location.href);o.href!==t.href&&(window.dispatchEvent(new xt(o,t)),t=o)},1e3))}}}var eo=class F{static SCRIPT_STARTED_MESSAGE_TYPE=De("wxt:content-script-started");id;abortController;locationWatcher=Zn(this);constructor(t,n){this.contentScriptName=t,this.options=n,this.id=Math.random().toString(36).slice(2),this.abortController=new AbortController,this.stopOldScripts(),this.listenForNewerScripts()}get signal(){return this.abortController.signal}abort(t){return this.abortController.abort(t)}get isInvalid(){return wt.runtime?.id==null&&this.notifyInvalidated(),this.signal.aborted}get isValid(){return!this.isInvalid}onInvalidated(t){return this.signal.addEventListener("abort",t),()=>this.signal.removeEventListener("abort",t)}block(){return new Promise(()=>{})}setInterval(t,n){const o=setInterval(()=>{this.isValid&&t()},n);return this.onInvalidated(()=>clearInterval(o)),o}setTimeout(t,n){const o=setTimeout(()=>{this.isValid&&t()},n);return this.onInvalidated(()=>clearTimeout(o)),o}requestAnimationFrame(t){const n=requestAnimationFrame((...o)=>{this.isValid&&t(...o)});return this.onInvalidated(()=>cancelAnimationFrame(n)),n}requestIdleCallback(t,n){const o=requestIdleCallback((...i)=>{this.signal.aborted||t(...i)},n);return this.onInvalidated(()=>cancelIdleCallback(o)),o}addEventListener(t,n,o,i){n==="wxt:locationchange"&&this.isValid&&this.locationWatcher.run(),t.addEventListener?.(n.startsWith("wxt:")?De(n):n,o,{...i,signal:this.signal})}notifyInvalidated(){this.abort("Content script context invalidated"),Xn.debug(`Content script "${this.contentScriptName}" context invalidated`)}stopOldScripts(){document.dispatchEvent(new CustomEvent(F.SCRIPT_STARTED_MESSAGE_TYPE,{detail:{contentScriptName:this.contentScriptName,messageId:this.id}})),window.postMessage({type:F.SCRIPT_STARTED_MESSAGE_TYPE,contentScriptName:this.contentScriptName,messageId:this.id},"*")}verifyScriptStartedEvent(t){const n=t.detail?.contentScriptName===this.contentScriptName,o=t.detail?.messageId===this.id;return n&&!o}listenForNewerScripts(){const t=n=>{!(n instanceof CustomEvent)||!this.verifyScriptStartedEvent(n)||this.notifyInvalidated()};document.addEventListener(F.SCRIPT_STARTED_MESSAGE_TYPE,t),this.onInvalidated(()=>document.removeEventListener(F.SCRIPT_STARTED_MESSAGE_TYPE,t))}};function ao(){}function se(e,...t){}const to={debug:(...e)=>se(console.debug,...e),log:(...e)=>se(console.log,...e),warn:(...e)=>se(console.warn,...e),error:(...e)=>se(console.error,...e)};return(async()=>{try{const{main:e,...t}=Wn;return await e(new eo("content",t))}catch(e){throw to.error('The content script "content" crashed on startup!',e),e}})()})();
content;