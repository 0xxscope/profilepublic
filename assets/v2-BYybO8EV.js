const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./scene-DvbekchE.js","./RoomEnvironment-DnqKfhx5.js"])))=>i.map(i=>d[i]);
import{T as S,_ as tt,X as j,D}from"./data-9YQCskOE.js";const p=(t,s=document)=>s.querySelector(t),f=(t,s=document)=>Array.from(s.querySelectorAll(t)),k=window.matchMedia("(prefers-reduced-motion: reduce)").matches,q=window.matchMedia("(pointer: fine)").matches,et=window.innerWidth<760||!q,v=(t,s)=>`../shots/${t}-${s}.webp`,b=(t,s,e)=>Math.min(e,Math.max(s,t)),at=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX"],w=t=>at[t-1]||String(t),u=t=>String(t).replace(/[&<>"]/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[s]),x={en:{edition:"Edition",classic:"Classic version",nav_contact:"Contact",next:"Next",chapters:"Chapters",ch_studio:"Studio",ch_craft:"Craft",ch_contact:"Contact",hero_kicker:"Independent design & engineering studio",hero:"Storefronts, <em>designed and built</em> by one hand.",story:["Every store in this edition started as a blank page. I drew the brand, the grid and the type, then wrote the theme myself: every section, every product field, every transition.","Scroll through it one chapter at a time. Each chapter is a store built for a different trade, with its own palette, its own type and a live demo you can open."],scroll:"Scroll to begin",phi:"Built on the golden ratio",scene_hint:"Keep scrolling",demo:"Open live demo",ask:"Ask about it",pw:"Demo password",copy:"Copy",copied:"Copied",pw_hint:"The demo opens on a password page: enter the password there, then open the demo again.",palette:"Palette",type:"Type",features:"In this theme",desktop:"Homepage",phone:"Phone",craft_kicker:"What I do",craft:"Craft",craft_line:"One person, the whole craft — from the first sketch to the last line of Liquid.",skills:[["Brand & art direction","Type, colour and imagery with a voice of its own."],["Interface design","Home, collection, product and cart, designed around how people buy."],["Motion & WebGL","Transitions, scroll stories and 3D — like this page."],["Shopify engineering","Online Store 2.0 themes, wired to real product data, editable by your team."]],tags:["Brand","Art direction","Typography","Colour","Interface","UX","Mobile","Motion","WebGL","three.js","Liquid","Online Store 2.0","Sections","Metafields","Accessibility","Performance","i18n","Theme editor"],contact_kicker:"Let's talk",contact_big:"Let's build it.",contact_text:"Send me a message on X with a few words about your store — what you sell, who buys it, and whether you'd like a custom design or one of mine.",contact_cta:"Message @yigestudio",note:"Screenshots show demo store data. Products, names and images belong to their brands and are used only to demonstrate the designs.",end:"End of edition"},zh:{edition:"作品集",classic:"经典版",nav_contact:"联系",next:"下一章",chapters:"章节",ch_studio:"工作室",ch_craft:"手艺",ch_contact:"联系",hero_kicker:"独立设计与开发工作室",hero:"店铺，<em>从设计到开发</em>，出自一人之手。",story:["这里的每一家店都从一张白纸开始。我先画出品牌、网格和字体，再亲手写出主题：每一个区块、每一个商品字段、每一段转场。","一章一章往下滚动。每一章都是为不同行业做的店铺，有自己的配色和字体，也都能打开在线预览。"],scroll:"向下滚动开始",phi:"以黄金比例构图",scene_hint:"继续滚动",demo:"打开在线预览",ask:"咨询",pw:"演示密码",copy:"复制",copied:"已复制",pw_hint:"预览会先打开密码页：在那里输入密码，再打开一次预览。",palette:"配色",type:"字体",features:"主题亮点",desktop:"首页",phone:"手机端",craft_kicker:"我能做什么",craft:"手艺",craft_line:"一个人，完整的手艺——从第一张草图到最后一行 Liquid。",skills:[["品牌与视觉方向","有自己声音的字体、配色和图片风格。"],["界面设计","首页、集合页、商品页和购物车，围绕顾客的购买方式设计。"],["动效与 WebGL","转场、滚动叙事和 3D——就像这个页面。"],["Shopify 开发","Online Store 2.0 主题，接入真实商品数据，团队可自行编辑。"]],tags:["品牌","视觉方向","字体","配色","界面","体验","移动端","动效","WebGL","three.js","Liquid","Online Store 2.0","区块","商品字段","无障碍","性能","多语言","主题编辑器"],contact_kicker:"聊聊吧",contact_big:"一起做出来。",contact_text:"在 X 上给我发条消息，简单说说你的店：卖什么、卖给谁，想要定制设计还是用我现成的设计。",contact_cta:"私信 @yigestudio",note:"截图使用的是演示店铺数据，其中的商品、品牌名称及图片版权归原品牌所有，仅用于展示设计。",end:"全书完"}},M=[[8,18],[22,8],[40,14],[30,30],[56,9],[72,18],[88,12],[14,52],[32,62],[20,80],[64,40],[80,52],[92,34],[50,70],[70,84],[88,76],[46,88],[60,58]],P=[[0,1],[1,2],[2,3],[0,3],[3,4],[4,5],[5,6],[4,10],[10,11],[11,12],[12,6],[7,8],[8,9],[7,3],[8,13],[13,17],[17,10],[13,16],[16,14],[14,15],[15,11],[17,11],[9,16]];let l="en";try{l=localStorage.getItem("yige-lang")||""}catch{l=""}l!=="en"&&l!=="zh"&&(l=(navigator.language||"").toLowerCase().startsWith("zh")?"zh":"en");function st(t){let s=t>>>0;return()=>(s=s*1664525+1013904223>>>0,s/4294967296)}function z(t,s,e){const a=st(s),i=1200,c=60,h=(n,d)=>{const r=[];let $=n;for(let _=0;_<=i;_+=6+a()*14)$=b($+(a()-.5)*d,n-d,n+d),r.push([_,$]);return r.push([i,n]),r},g=n=>`M0 0 L${n.map(([d,r])=>`${d.toFixed(1)} ${r.toFixed(1)}`).join(" L")} L${i} 0 Z`,m=h(36,10),o=m.map(([n,d])=>[n,d-4-a()*5]);t.setAttribute("viewBox",`0 0 ${i} ${c}`),t.setAttribute("preserveAspectRatio","none"),t.innerHTML=`<path class="tear__fibre" d="${g(m)}"/><path class="tear__paper" d="${g(o)}"/>`,e==="top"&&(t.style.transform="scaleY(-1)")}const y=S.length,X=[{key:"studio"},...S.map(t=>({key:t.id,th:t})),{key:"craft"},{key:"contact"}],B=t=>t.th?t.th.name:x[l][`ch_${t.key}`],F=`
  <svg class="golden" viewBox="-2 -2 1004 622" aria-hidden="true">
    <rect x="0" y="0" width="1000" height="618" pathLength="1" style="--d:0"/>
    <path d="M618 0V618" pathLength="1" style="--d:1"/>
    <path d="M618 382H1000" pathLength="1" style="--d:2"/>
    <path d="M764 382V618" pathLength="1" style="--d:3"/>
    <path d="M618 472H764" pathLength="1" style="--d:4"/>
    <path d="M708 382V472" pathLength="1" style="--d:5"/>
    <path d="M0 0L1000 618M0 618L1000 0" pathLength="1" style="--d:2" class="thin"/>
    <circle cx="309" cy="309" r="309" pathLength="1" style="--d:3" class="thin"/>
    <circle cx="809" cy="191" r="191" pathLength="1" style="--d:4" class="thin"/>
    <path class="spiral" d="M0 618A618 618 0 0 1 618 0A382 382 0 0 1 1000 382A236 236 0 0 1 764 618A146 146 0 0 1 618 472A90 90 0 0 1 708 382A56 56 0 0 1 764 438" pathLength="1" style="--d:5"/>
  </svg>`;function G(){const t=x[l];let s=`
  <section class="paper paper--intro" id="ch-1" data-ch="0" data-tone="light">
    ${F}
    <div class="intro">
      <p class="kicker"><span class="dot"></span>${t.hero_kicker}</p>
      <h1 class="hero" data-words>${t.hero}</h1>
      <div class="story">${t.story.map((e,a)=>`<p class="serif${a?"":" dropcap"}">${e}</p>`).join("")}</div>
      <p class="phi"><span>φ = 1.618</span>${t.phi}</p>
    </div>
    <p class="cue"><i></i>${t.scroll}</p>
    <svg class="tear tear--bottom" data-tear="bottom" data-seed="11"></svg>
  </section>`;S.forEach((e,a)=>{const i=w(a+2);s+=`
  <section class="scene" id="ch-${a+2}" data-ch="${a+1}" data-scene="${a}" data-tone="dark" style="--cover:url(${v(e.id,"cover")});--acc:${e.room.accent}">
    <div class="scene__pin">
      <p class="scene__meta"><span class="mono">${i}</span><span>${u(e.industry[l])}</span></p>
      <h2 class="scene__title" data-split>${u(e.name)}</h2>
      <p class="scene__hint"><i></i>${t.scene_hint}</p>
    </div>
  </section>
  <section class="paper paper--work" data-ch="${a+1}" data-tone="light" style="--acc:${e.room.accent}">
    <svg class="tear tear--top" data-tear="top" data-seed="${23+a*7}"></svg>
    <article class="work" data-reveal>
      <header class="work__head">
        <span class="work__no">${i}</span><span class="rule"></span><span class="mono">${String(a+1).padStart(2,"0")} / ${String(y).padStart(2,"0")}</span>
      </header>
      <div class="work__grid">
        <div class="work__text">
          <h3 class="work__name">${u(e.name)}<small>${u(e.industry[l])}</small></h3>
          <p class="serif dropcap">${u(e.pitch[l])}</p>
          <dl class="work__facts">
            <div><dt>${t.palette}</dt><dd class="sw">${e.colors.map(c=>`<span style="background:${c}" title="${c}"></span>`).join("")}</dd></div>
            <div><dt>${t.type}</dt><dd>${u(e.fonts)}</dd></div>
          </dl>
          <div class="work__cta">
            <a class="btn btn--solid" href="${e.demo}" target="_blank" rel="noopener">${t.demo} ↗</a>
            <a class="btn" href="${j}" target="_blank" rel="noopener">${t.ask}</a>
          </div>
          <p class="pw"><span>${t.pw}</span> <code>${D}</code> <button type="button" data-copy="${D}">${t.copy}</button></p>
          <p class="pw__hint">${t.pw_hint}</p>
        </div>
        <figure class="work__shots" data-par>
          <div class="browser"><div class="browser__bar"><i></i><i></i><i></i><span>${e.name.toLowerCase()} · ${t.desktop}</span></div>
            <div class="browser__screen"><img src="${v(e.id,"full")}" alt="${u(e.name)} — ${t.desktop}" width="1100" loading="lazy"></div></div>
          <img class="phone" src="${v(e.id,"mobile")}" alt="${u(e.name)} — ${t.phone}" width="390" height="844" loading="lazy">
        </figure>
        <div class="work__feat">
          <p class="mono">${t.features}</p>
          <ol>${e.features[l].map((c,h)=>`<li><span class="mono">${String(h+1).padStart(2,"0")}</span>${u(c)}</li>`).join("")}</ol>
        </div>
      </div>
    </article>
    <svg class="tear tear--bottom" data-tear="bottom" data-seed="${41+a*5}"></svg>
  </section>`}),s+=`
  <section class="scene scene--craft" id="ch-${y+2}" data-ch="${y+1}" data-scene="${y}" data-tone="dark">
    <div class="scene__pin">
      <p class="scene__meta"><span class="mono">${w(y+2)}</span><span>${t.craft_kicker}</span></p>
      <h2 class="scene__title" data-split>${t.craft}</h2>
      <div class="cloud" data-cloud>
        <svg class="cloud__lines" data-cloud-lines></svg>
        ${t.tags.map((e,a)=>`<span class="tag" style="left:${M[a][0]}%;top:${M[a][1]}%" data-tag="${a}">${u(e)}</span>`).join("")}
      </div>
      <p class="craft__line serif">${t.craft_line}</p>
    </div>
    <div class="cards">
      ${t.skills.map(([e,a],i)=>`<div class="card" data-depth="${[.35,.9,.55,1.2][i]}" style="--x:${[8,60,22,66][i]}%;--y:${[40,50,64,78][i]}%"><span class="mono">0${i+1}</span><b>${e}</b><p>${a}</p></div>`).join("")}
    </div>
  </section>
  <section class="paper paper--contact" id="ch-${y+3}" data-ch="${y+2}" data-tone="light">
    <svg class="tear tear--top" data-tear="top" data-seed="97"></svg>
    ${F}
    <div class="contact" data-reveal>
      <p class="kicker"><span class="mono">${w(y+3)}</span> ${t.contact_kicker}</p>
      <h2 class="huge" data-split>${t.contact_big}</h2>
      <p class="serif dropcap">${t.contact_text}</p>
      <a class="btn btn--solid btn--big" href="${j}" target="_blank" rel="noopener">${t.contact_cta} ↗</a>
    </div>
    <footer class="foot"><span>© ${new Date().getFullYear()} YIGESTUDIO</span><span>${t.note}</span><span class="mono">— ${t.end} —</span></footer>
  </section>`,p("[data-chapters]").innerHTML=s,p("[data-index]").innerHTML=X.map((e,a)=>`<li><a href="#ch-${a+1}" data-go="${a}"><span class="mono">${w(a+1)}</span><span class="name">${u(B(e))}</span><i class="lead"></i></a></li>`).join(""),f("[data-i18n]").forEach(e=>{const a=t[e.dataset.i18n];typeof a=="string"&&(e.textContent=a)}),document.documentElement.lang=l==="zh"?"zh-CN":"en",document.documentElement.dataset.lang=l,f("svg[data-tear]").forEach(e=>z(e,Number(e.dataset.seed||7),e.dataset.tear)),f("[data-split]").forEach(e=>{const a=Array.from(e.textContent);e.setAttribute("aria-label",e.textContent),e.innerHTML=a.map((i,c)=>`<span class="ch" aria-hidden="true" style="--i:${c}">${i===" "?"&nbsp;":u(i)}</span>`).join("")}),nt()}let H=[],W=[],Y=[],U=[],K=[];function nt(){H=f("[data-ch]"),W=f("[data-scene]"),Y=f("[data-reveal], .paper--intro"),U=f(".card"),K=f(".golden"),!(!q||k)&&f(".browser__screen").forEach(t=>{const s=p("img",t);t.addEventListener("mouseenter",()=>{const e=Math.max(0,s.offsetHeight-t.offsetHeight);s.style.transitionDuration=`${Math.max(2,e/350)}s`,s.style.transform=`translateY(${-e}px)`}),t.addEventListener("mouseleave",()=>{s.style.transitionDuration="1.2s",s.style.transform=""})})}let L=null,O=-1;function N(t){return Number(t.dataset.ch)}function ot(t){const s=p(`#ch-${t+1}`);s&&window.scrollTo({top:s.getBoundingClientRect().top+scrollY+2,behavior:k?"auto":"smooth"})}document.addEventListener("click",t=>{const s=t.target.closest("[data-go]");s&&(t.preventDefault(),ot(Number(s.dataset.go)))});function I(){const t=innerHeight,s=t/2;let e=0,a="light",i="light";for(const o of H){const n=o.getBoundingClientRect();n.top<=s&&n.bottom>s&&(e=N(o),a=o.dataset.tone),n.top<=40&&n.bottom>40&&(i=o.dataset.tone)}document.body.dataset.nav=a,document.body.dataset.top=i,e!==O&&ct(e);let c=null,h=0,g=!1;if(W.forEach(o=>{const n=o.getBoundingClientRect(),d=Math.min(t,n.bottom)-Math.max(0,n.top);d>0&&(g=!0),d>h&&(h=d,c={s:o,r:n});const r=b((t-n.top)/(n.height+t),0,1);o.style.setProperty("--p",r.toFixed(4)),o.classList.toggle("is-in",r>.18&&r<.86),o.classList.toggle("is-past",r>=.86)}),L&&c){const o=Number(c.s.dataset.scene),n=b((t-c.r.top)/(c.r.height+t),0,1);L.set(o,n)}L&&L.run(g),p("[data-veil]").style.opacity=c?b(1-h/t,0,1)*.6:.6,Y.forEach(o=>{const n=o.getBoundingClientRect();n.top<t*.82&&n.bottom>0&&o.classList.add("is-in")}),K.forEach(o=>{const n=o.getBoundingClientRect();o.classList.toggle("is-in",n.top<t*.9&&n.bottom>t*.05)}),U.forEach(o=>{const d=o.closest(".scene").getBoundingClientRect(),r=b((t-d.top)/(d.height+t),0,1),$=Number(o.dataset.depth);o.style.transform=`translate3d(0, ${((.55-r)*160*$*(t/100)).toFixed(1)}px, 0) scale(${.8+$*.18})`});const m=H.filter(o=>N(o)===e);if(m.length){const o=m[0].getBoundingClientRect().top,n=m[m.length-1].getBoundingClientRect().bottom;p("[data-peek-bar]").style.transform=`scaleX(${b(-o/Math.max(1,n-o-t),0,1).toFixed(3)})`}}function ct(t){O=t;const s=x[l];f("[data-index] li").forEach((c,h)=>c.classList.toggle("is-on",h===t));const e=X[t];p("[data-now]").innerHTML=`<span class="mono">${w(t+1)}</span> ${u(B(e))}`;const a=X[t+1],i=p("[data-peek]");if(i.classList.toggle("is-off",!a),a){i.dataset.go=String(t+1),p("[data-peek-name]").textContent=`${w(t+2)} · ${B(a)}`;const c=p("[data-peek-img]");c.style.backgroundImage=a.th?`url(${v(a.th.id,"cover")})`:"",c.dataset.kind=a.th?"shot":a.key,c.textContent=a.th?"":a.key==="craft"?s.craft:"@yigestudio"}}function Z(){const t=p("[data-cloud]");if(!t)return;const s=p("[data-cloud-lines]"),e=f(".tag",t),a={x:-999,y:-999};t.addEventListener("pointermove",h=>{const g=t.getBoundingClientRect();a.x=h.clientX-g.left,a.y=h.clientY-g.top}),t.addEventListener("pointerleave",()=>{a.x=-999,a.y=-999}),s.innerHTML=P.map(()=>"<line/>").join("");const i=f("line",s),c=h=>{if(!t.isConnected)return;const g=t.getBoundingClientRect();if(g.bottom>0&&g.top<innerHeight){s.setAttribute("viewBox",`0 0 ${g.width} ${g.height}`);const m=e.map((o,n)=>{const d=k?0:Math.sin(h/1900+n*1.7)*6,r=k?0:Math.cos(h/2300+n)*5,$=M[n][0]/100*g.width+d,_=M[n][1]/100*g.height+r,Q=Math.hypot($-a.x,_-a.y),E=1+Math.max(0,1-Q/180)*.45;return o.style.transform=`translate(-50%, -50%) translate(${d.toFixed(1)}px, ${r.toFixed(1)}px) scale(${E.toFixed(3)})`,o.classList.toggle("is-near",E>1.15),[$,_,E]});P.forEach(([o,n],d)=>{const r=i[d];r.setAttribute("x1",m[o][0]),r.setAttribute("y1",m[o][1]),r.setAttribute("x2",m[n][0]),r.setAttribute("y2",m[n][1]),r.classList.toggle("is-near",m[o][2]>1.15||m[n][2]>1.15)})}requestAnimationFrame(c)};requestAnimationFrame(c)}document.addEventListener("click",async t=>{const s=t.target.closest("[data-copy]");if(s){try{await navigator.clipboard.writeText(s.dataset.copy)}catch{return}s.textContent=x[l].copied,setTimeout(()=>{s.textContent=x[l].copy},1600)}});p("[data-lang-toggle]").addEventListener("click",()=>{l=l==="en"?"zh":"en";try{localStorage.setItem("yige-lang",l)}catch{}const t=scrollY;G(),Z(),O=-1,window.scrollTo(0,t),I(),f("[data-reveal], .paper--intro").forEach(s=>s.classList.add("is-in","no-anim"))});G();Z();let C=!1;const J=()=>{C||(C=!0,requestAnimationFrame(()=>{C=!1,I()}))};window.addEventListener("scroll",J,{passive:!0});window.addEventListener("resize",J);I();const R=p("[data-loader]"),it=p("[data-count]");z(p("svg[data-tear]",R),5,"bottom");let A=0;const V=t=>{A=Math.max(A,t),it.textContent=String(Math.round(A*100)).padStart(3,"0")},T=()=>{V(1),setTimeout(()=>{document.body.classList.remove("is-loading"),R.classList.add("is-done"),I(),setTimeout(()=>R.remove(),1600)},k?0:300)},rt=(()=>{try{const t=document.createElement("canvas");return!!(t.getContext("webgl2")||t.getContext("webgl"))}catch{return!1}})();if(rt){let t=0;const s=setInterval(()=>{t=Math.min(.6,t+.03),V(t)},60);tt(async()=>{const{createStage:e}=await import("./scene-DvbekchE.js");return{createStage:e}},__vite__mapDeps([0,1]),import.meta.url).then(({createStage:e})=>{let a=!1;const i=()=>{a||(a=!0,clearInterval(s),T())};L=e(p("[data-stage]"),{projects:S.map(c=>({id:c.id,colors:c.colors,room:c.room,cover:v(c.id,"cover"),full:v(c.id,"full"),mobile:v(c.id,"mobile")})),mobile:et,reduce:k,onProgress:c=>{V(.6+c*.4),c>=1&&i()}}),I(),setTimeout(i,6e3)}).catch(()=>{clearInterval(s),document.body.classList.add("no-gl"),T()})}else document.body.classList.add("no-gl"),T();
