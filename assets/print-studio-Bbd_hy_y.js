var e={widgets:!0,solutions:!0,notes:!1,size:`A4`,orient:`portrait`,margin:12,density:`smart`,scale:1},t={A4:{w:210,h:297},A5:{w:148,h:210},Letter:{w:216,h:279}},n=[`۰`,`۱`,`۲`,`۳`,`۴`,`۵`,`۶`,`۷`,`۸`,`۹`];function r(e){return String(e).replace(/\d/g,e=>n[Number(e)]||e)}var i=null,a=null,o=[],s=0,c=[],l=`.rd-sec-head, h1, h2, h3, .prob-head, details.sol > summary, .sol-step-head`,u=`.fcard, .rd-formula, .rd-define, .rd-math, .katex-display, .sol-step, tr, figure, .ps-canvas-snap`,d=`p, li`;function f(){for(let e of o)clearTimeout(e);o=[],s&&=(cancelAnimationFrame(s),0)}function p(){let n=t[e.size]||t.A4;return e.orient===`landscape`?{w:n.h,h:n.w}:{w:n.w,h:n.h}}function m(){a||(a=document.createElement(`style`),a.id=`lector-print-page-rule`,document.head.appendChild(a));let t=e.orient===`landscape`?` landscape`:``,n=Number(e.margin)||12;a.textContent=`@media print { @page { size: ${e.size}${t}; margin: ${n}mm; } }`}function h(){let t=document.documentElement;t.setAttribute(`data-printwidgets`,e.widgets?`on`:`off`),t.setAttribute(`data-printsolutions`,e.solutions?`on`:`off`),t.setAttribute(`data-printnotes`,e.notes?`on`:`off`),t.setAttribute(`data-printdensity`,e.density),t.style.setProperty(`--print-scale`,String(e.scale)),t.style.setProperty(`--print-margin`,`${Number(e.margin)||12}mm`),m()}function g(){let e=document.querySelector(`#viewerMain`)||document.querySelector(`main#main`)||document.body,t=e.cloneNode(!0),n=e.querySelectorAll(`canvas`),r=t.querySelectorAll(`canvas`);return n.forEach((e,t)=>{let n=r[t];if(n&&n.parentNode)try{let t=e.toDataURL(`image/png`);if(t&&t!==`data:,`){let e=document.createElement(`img`);e.src=t,e.className=`ps-canvas-snap`,e.alt=`نمودار تعاملی`,n.parentNode.replaceChild(e,n)}}catch{}}),t.querySelectorAll(`.vw-bar, .viewer-toc, .doc-nav, .sess-rail, .ses-actions, .ses-chip, .sess-ctx, .ps-back`).forEach(e=>e.remove()),t}function _(e){if(!e||e.offsetParent===null)return!1;let t=getComputedStyle(e);return t.display!==`none`&&t.visibility!==`hidden`}function v(e,t){let n=e.querySelectorAll(`${l}, ${u}, ${d}`),r=[];for(let e of n){if(!_(e))continue;let n=e.getBoundingClientRect();if(n.height<6)continue;let i=e.matches(l),a=e.matches(u);!i&&e.parentElement&&e.parentElement.closest(u)||r.push({el:e,top:n.top-t,bottom:n.bottom-t,height:n.height,isHead:i,isBlock:a})}return r.sort((e,t)=>e.top-t.top),r}function y(){if(!i)return;let t=i.querySelector(`.ps-paper`),n=i.querySelector(`.ps-paper-inner`),a=i.querySelector(`.ps-breaks`),o=i.querySelector(`.ps-stage-note`);if(!t||!n||!a)return;n.querySelectorAll(`.ps-smart-gap`).forEach(e=>{e.classList.remove(`ps-smart-gap`),e.style.marginTop=``});let s=p(),l=Number(e.margin)||12,u=96/25.4,d=t.getBoundingClientRect(),f=(d.width||s.w*u)/(s.w*u),m=Math.max(180,(s.h-l*2)*u*f),h=l*u*f,g=v(n,d.top),_=[];c=[];let y=h,b=0;for(;b<60;){b++;let e=y+m;if(n.getBoundingClientRect().bottom-d.top<=e+8)break;let t=e,r=null;for(let n of g){if(n.top<=y+24)continue;let i=n.isHead?Math.min(72,m*.12):0,a=n.bottom>e-i;if(n.top<e&&a){if(n.height>m*.85)continue;if(n.isHead||n.isBlock||n.height<=m*.3){t=Math.max(y+40,n.top-6),r=n;break}}}if(_.push(Math.round(t)),r&&r.el.id)c.push(`#${CSS.escape(r.el.id)}`);else if(r){let e=Array.from(n.querySelectorAll(r.el.tagName)).indexOf(r.el);e>=0&&c.push(`${r.el.tagName.toLowerCase()}::${e}`)}y=t}a.innerHTML=``,_.forEach((e,t)=>{let n=document.createElement(`div`);n.className=`ps-break-line`,n.style.top=`${e}px`,n.innerHTML=`<span>صفحه ${r(t+2)}</span>`,a.appendChild(n)});let x=_.length+1;if(o){let t=e.orient===`landscape`?`افقی`:`عمودی`,n=Math.round(e.scale*100);o.textContent=`پیش‌نمایش زنده · ${r(x)} صفحه · ${e.size} ${t} · حاشیه ${r(l)}mm · مقیاس ${r(n)}٪`}}function b(){let e=document.querySelector(`#viewerMain`)||document.querySelector(`main#main`)||document.body;e.querySelectorAll(`.ps-smart-break`).forEach(e=>e.classList.remove(`ps-smart-break`));for(let t of c)if(t.includes(`::`)){let[n,r]=t.split(`::`),i=e.querySelectorAll(n)[parseInt(r,10)];i&&i.classList.add(`ps-smart-break`)}else{let n=e.querySelector(t);n&&n.classList.add(`ps-smart-break`)}let t=()=>{e.querySelectorAll(`.ps-smart-break`).forEach(e=>e.classList.remove(`ps-smart-break`)),window.removeEventListener(`afterprint`,t)};window.addEventListener(`afterprint`,t)}function x(){s&&cancelAnimationFrame(s),s=requestAnimationFrame(()=>{s=0,y()})}function S(){if(!i)return;let t=i.querySelector(`.ps-paper`),n=i.querySelector(`.ps-paper-inner`);if(!t||!n)return;t.classList.toggle(`is-a5`,e.size===`A5`),t.classList.toggle(`is-letter`,e.size===`Letter`),t.classList.toggle(`is-landscape`,e.orient===`landscape`),t.setAttribute(`data-widgets`,e.widgets?`on`:`off`),t.setAttribute(`data-solutions`,e.solutions?`on`:`off`),t.setAttribute(`data-notes`,e.notes?`on`:`off`),t.setAttribute(`data-density`,e.density),t.style.setProperty(`--ps-margin`,`${Number(e.margin)||12}mm`),t.style.setProperty(`--ps-scale`,String(e.scale)),n.style.zoom=String(e.scale);let a=i.querySelector(`[data-ps-scale-val]`);a&&(a.textContent=`${r(Math.round(e.scale*100))}٪`),x()}function C(){if(!i)return;let e=i.querySelector(`.ps-paper-inner`);e&&(e.innerHTML=``,e.appendChild(g()),S())}function w(){f(),i&&=(i.remove(),null)}function T(t){let n=typeof t==`function`?t:t?.runDirectPrint,a=typeof t==`object`&&typeof t?.flushLazy==`function`?t.flushLazy:null;w(),e.solutions=document.documentElement.getAttribute(`data-printsolutions`)!==`off`,e.notes=document.documentElement.getAttribute(`data-printnotes`)===`on`,e.widgets=document.documentElement.getAttribute(`data-printwidgets`)!==`off`;let s=Math.round(e.scale*100),c=document.createElement(`div`);c.className=`ps-back`,c.setAttribute(`role`,`dialog`),c.setAttribute(`aria-modal`,`true`),c.setAttribute(`aria-label`,`Print Editor`),c.innerHTML=`
    <div class="ps-sheet">
      <aside class="ps-side">
        <div class="ps-head">
          <b dir="ltr">Print Editor</b>
          <button type="button" class="ps-close" data-ps-close aria-label="بستن">×</button>
        </div>
        <div class="ps-grp">
          <span class="ps-lbl">محتوای خروجی</span>
          <label class="ps-check"><span>ویجت‌های تعاملی</span><input type="checkbox" data-ps-opt="widgets" ${e.widgets?`checked`:``} /></label>
          <label class="ps-check"><span>راه‌حل‌ها و پاسخ‌ها</span><input type="checkbox" data-ps-opt="solutions" ${e.solutions?`checked`:``} /></label>
          <label class="ps-check"><span>یادداشت‌های من</span><input type="checkbox" data-ps-opt="notes" ${e.notes?`checked`:``} /></label>
        </div>
        <div class="ps-grp">
          <span class="ps-lbl">چیدمان و تراکم</span>
          <div class="ps-seg" data-ps-seg="density">
            <button type="button" data-val="normal" class="${e.density===`normal`?`on`:``}">معمولی</button>
            <button type="button" data-val="smart" class="${e.density===`smart`?`on`:``}">هوشمند</button>
            <button type="button" data-val="compact" class="${e.density===`compact`?`on`:``}">فشرده</button>
          </div>
          <span class="ps-hint">برش صفحات به‌صورت هوشمند بالای تیترها و کارت‌ها قرار می‌گیرد تا هیچ خطی نصفه نشود.</span>
        </div>
        <div class="ps-grp">
          <span class="ps-lbl">اندازهٔ صفحه</span>
          <div class="ps-seg" data-ps-seg="size">
            <button type="button" data-val="A4" class="${e.size===`A4`?`on`:``}">A4</button>
            <button type="button" data-val="A5" class="${e.size===`A5`?`on`:``}">A5</button>
            <button type="button" data-val="Letter" class="${e.size===`Letter`?`on`:``}">Letter</button>
          </div>
        </div>
        <div class="ps-grp">
          <span class="ps-lbl">جهت صفحه</span>
          <div class="ps-seg" data-ps-seg="orient">
            <button type="button" data-val="portrait" class="${e.orient===`portrait`?`on`:``}">عمودی</button>
            <button type="button" data-val="landscape" class="${e.orient===`landscape`?`on`:``}">افقی</button>
          </div>
        </div>
        <div class="ps-grp">
          <span class="ps-lbl">میزان حاشیه</span>
          <div class="ps-seg" data-ps-seg="margin">
            <button type="button" data-val="8" class="${e.margin===8?`on`:``}">کم</button>
            <button type="button" data-val="12" class="${e.margin===12?`on`:``}">معمولی</button>
            <button type="button" data-val="20" class="${e.margin===20?`on`:``}">زیاد</button>
          </div>
        </div>
        <div class="ps-grp">
          <div class="ps-lbl-row">
            <span class="ps-lbl">مقیاس محتوا</span>
            <b class="ps-val" data-ps-scale-val>${r(s)}٪</b>
          </div>
          <input class="ps-range" type="range" min="70" max="120" step="5" value="${s}" data-ps-scale aria-label="مقیاس محتوا" />
        </div>
        <div class="ps-actions">
          <button type="button" class="ps-btn-primary" data-ps-print>چاپ / ذخیرهٔ PDF</button>
        </div>
      </aside>
      <div class="ps-stage">
        <div class="ps-stage-note"></div>
        <div class="ps-paper">
          <div class="ps-breaks" aria-hidden="true"></div>
          <div class="ps-paper-inner"></div>
        </div>
      </div>
    </div>`,document.body.appendChild(c),i=c,c.addEventListener(`click`,e=>{(e.target===c||e.target.closest(`[data-ps-close]`))&&w()});let l=e=>{e.key===`Escape`&&i&&(w(),document.removeEventListener(`keydown`,l))};document.addEventListener(`keydown`,l),c.querySelectorAll(`[data-ps-opt]`).forEach(t=>{t.addEventListener(`change`,()=>{let n=t.getAttribute(`data-ps-opt`);e[n]=!!t.checked,h(),S()})}),c.querySelectorAll(`[data-ps-seg]`).forEach(t=>{let n=t.getAttribute(`data-ps-seg`);t.querySelectorAll(`button`).forEach(r=>{r.addEventListener(`click`,()=>{t.querySelectorAll(`button`).forEach(e=>e.classList.remove(`on`)),r.classList.add(`on`);let i=r.getAttribute(`data-val`);n===`margin`?e.margin=parseInt(i,10)||12:e[n]=i,h(),S()})})});let u=c.querySelector(`[data-ps-scale]`);u?.addEventListener(`input`,()=>{let t=parseInt(u.value,10)||100;e.scale=Math.min(1.2,Math.max(.7,t/100)),h(),S()}),c.querySelector(`[data-ps-print]`)?.addEventListener(`click`,()=>{h(),y(),b(),w(),typeof n==`function`?n():window.print()});try{a?a():typeof window._lzFlushAll==`function`&&window._lzFlushAll()}catch{}try{window.WidgetRegistry!==void 0&&typeof window.WidgetRegistry.remount==`function`&&window.WidgetRegistry.remount()}catch{}h(),C(),o.push(setTimeout(C,300)),o.push(setTimeout(C,850))}var E=T,D=w;export{w as closePrintEditor,D as closePrintStudio,T as openPrintEditor,E as openPrintStudio};