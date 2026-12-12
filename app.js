/* =========================================================
   更新はここだけ（本番では「かんたん更新ページ」から変更できます）
   ※ サンプルの値は、素材を受け取ったら差し替えます
   ========================================================= */
const SITE = {
  heroStyle:"chara", /* "chara"=立ち絵 / "art"=イラスト背景 */
  heroArt:"img/hero-art.webp", /* heroStyle:"chara" のときに使う画像 */
  name: "ぴかちゅー",
  en: "PIKACHU",
  roles: ["配信者", "歌い手", "役者・声優"],
  catch: "お酒を愛する兵庫出身の現役声優🎤⚡️",
  lead2: "配信や音楽ライブ、ナレーションからアニメ出演！\n幅広く活動しています✨",
  ctaText: "配信を見にいく",
  watchUrl: "https://x.gd/I8wFf",                   // Mirrativ（短縮URL。本番は正式なURLに差し替え）
  news: [
    ["2026.11.27", "INFO", "公式サイトを公開しました！"],
    ["2026.11.27", "LIVE", "今週の配信予定を更新しました。"],
    ["2026.11.27", "INFO", "おみくじとスタンプを追加しました。"]
  ],
  // 今週の配信予定: 曜日(0=日〜6=土)
  schedule: {},
  scheduleNote: "※予定は変更になることがあります。最新情報はXへ。",
  events: [
    ["2026-12-20","SAT","サンプル：ワンマンライブ","会場名 / 開場 17:30・開演 18:00","#"],
    ["2027-01-11","MON","サンプル：出演イベント","イベント名 / 配信あり","#"]
  ],
  songsFeed: "https://utaeru-api.manabit.workers.dev/api/hp/pikachu-hp/songs", // UTAEMO「HPに反映する」連携(連携ID: pikachu-hp)
  songsUrl: "https://utalis.github.io/u/pika",                                     // ← 歌える曲リストのURL(うたえも等)
  songs: [
    ["サンプル曲 1","アーティスト名","J-POP"],
    ["サンプル曲 2","アーティスト名","ボカロ"],
    ["サンプル曲 3","アーティスト名","アニソン"]
  ],
  media: [  // type: mv / sing / archive / highlight   id: YouTube動画ID（空ならプレースホルダー）
    {type:"mv", title:"サンプル：MV", sub:"オリジナル曲", id:""},
    {type:"sing", title:"サンプル：歌ってみた", sub:"歌唱動画", id:""},
    {type:"archive", title:"サンプル：配信アーカイブ", sub:"Mirrativ配信", id:""},
    {type:"highlight", title:"サンプル：ハイライト", sub:"名場面まとめ", id:""}
  ],
  stReward:{t:"COMPLETE!",m:"10個コンプリート、ありがとう！",img:""},
  voices: [ // [タイトル, 音声ファイル]
    ["ボイスサンプル（3分43秒）", "audio/voice-1.mp4"]
  ],
  career: [
    ["2026","配信","サンプル：Mirrativで配信活動をスタート"],
    ["2026","歌","サンプル：歌ってみたを投稿"],
    ["2026","役者・声優","サンプル：出演作品・役名がここに入ります"]
  ],
  arts: [ // イラスト（ぴかちゅーさん素材）
    {src:"img/art-party.webp", cap:"乾杯！"},
    {src:"img/art-rose.webp", cap:"ハムスターとバラのカクテル"},
    {src:"img/art-neon.webp", cap:"Pika"},
    {src:"img/art-halloween.webp", cap:"ハロウィン"},
    {src:"img/art-goldfish.webp", cap:"金魚"},
    {src:"img/art-minecraft.webp", cap:"マイクラ"},
    {src:"img/art-amongus.webp", cap:"アモアス"},
    {src:"img/art-fuwa.webp", cap:"ふわふわ"},
    {src:"img/art-sunglass.webp", cap:"秘敵組"},
    {src:"img/art-jump.webp", cap:"ジャンプ！"},
    {src:"img/art-bear.webp", cap:"きぐるみ"}
  ],
  photos: [ // 写真（ぴかちゅーさん素材）
    {src:"img/photo-3.webp", cap:"PHOTO"},
    {src:"img/photo-1.webp", cap:"PHOTO"},
    {src:"img/photo-2.webp", cap:"PHOTO"}
  ],
  goods: [
    {name:"サンプル：アクリルスタンド", price:"¥1,500", url:""},
    {name:"サンプル：ステッカーセット", price:"¥600", url:""},
    {name:"サンプル：ボイスパック", price:"¥500", url:""}
  ],
  links: [
    ["X", "@pikaMirrativ", "https://x.com/pikamirrativ"],
    ["Mirrativ", "配信ページ", "https://x.gd/I8wFf"],
    ["TikTok", "ショート動画", "https://www.tiktok.com/@utamita_yusuke"],
    ["YouTube", "チャンネル", "https://youtube.com/channel/UCbMO1rQFf-qX8_3Vxm3fnWQ"]
  ],
  contactX: "https://x.com/pikamirrativ",
  profile: [
    ["名前", "ぴかちゅー"],
    ["出身", "兵庫県"],
    ["活動", "声優（現役）／配信者・VTuber／歌い手・シンガー"],
    ["活動内容", "配信、音楽ライブ、ナレーション、アニメ出演"],
    ["活動場所", "X／TikTok／Mirrativ／ライブ・イベント"],
    ["好きなもの", "お酒"],
    ["イメージカラー", "黄色・赤・黒"],
    ["モチーフ", "ねずみと雷"]
  ],
  intro: "お酒を愛する兵庫出身の現役声優🎤⚡️\n配信や音楽ライブ、ナレーションからアニメ出演！\n幅広く活動しています✨"
};
/* 管理画面で編集した文面(Supabase)。前回取得ぶんを即反映し、裏で最新を取り直す */
const SB_URL="https://uglxilcwbgqoofnzngux.supabase.co/rest/v1/rpc/",SB_KEY="sb_publishable_R83zSq90hslRd5jl04sIPg_hZlLxfRC";
window.pikaRpc=(fn,a)=>fetch(SB_URL+fn,{method:"POST",headers:{apikey:SB_KEY,Authorization:"Bearer "+SB_KEY,"Content-Type":"application/json"},body:JSON.stringify(a||{})}).then(r=>r.ok?r.json():r.text().then(t=>Promise.reject(new Error(t))));
(()=>{try{const c=JSON.parse(localStorage.getItem("ptexts")||"{}");["heroStyle","catch","lead2","news","schedule","scheduleNote","events","career","goods","links","photoCaps","fortunes","arts","photos","media","cutins","voices","stReward"].forEach(k=>{if(c[k]!==undefined&&c[k]!==null&&c[k]!=="")SITE[k]=c[k]})}catch(_){}
  try{if(SITE.heroStyle==="custom"){const im=localStorage.getItem("pika_hero_img");if(im){SITE.heroStyle="art";SITE.heroArt=im}else SITE.heroStyle="chara"}}catch(_){}
  window.pikaRpc("pika_texts_get").then(d=>{try{localStorage.setItem("ptexts",JSON.stringify(d||{}))}catch(_){}
    try{if(d&&d.heroStyle==="custom"&&d.heroImgV&&localStorage.getItem("pika_hero_img_v")!==d.heroImgV)window.pikaRpc("pika_img_get").then(x=>{if(x&&typeof x==="string"&&x.indexOf("data:image/")===0){localStorage.setItem("pika_hero_img",x);localStorage.setItem("pika_hero_img_v",d.heroImgV)}}).catch(()=>{})}catch(_){}}).catch(()=>{})})();
const SCHED=()=>{const sc=SITE.schedule||{},out=[],T=new Date();T.setHours(0,0,0,0);
  if(Array.isArray(sc.days)){const st=sc.start?new Date(sc.start+"T00:00"):null;if(!st||isNaN(st))return out;
    sc.days.slice(0,7).forEach((x,i)=>{const d=new Date(st);d.setDate(st.getDate()+i);out.push({d,s:x&&x.title?x:null})});return out}
  const mon=new Date(T);mon.setDate(T.getDate()-((T.getDay()+6)%7));
  for(let i=0;i<7;i++){const d=new Date(mon);d.setDate(mon.getDate()+i);out.push({d,s:sc[d.getDay()]||null})}return out};
const PAGES=[["index.html","HOME","トップ"],["profile.html","PROFILE","プロフィール・経歴"],["schedule.html","SCHEDULE","配信・ライブ予定"],["songs.html","SONGS","歌える曲・リクエスト"],["media.html","MEDIA","動画・アーカイブ"],["voice.html","VOICE","ボイスサンプル"],["gallery.html","GALLERY","イラスト・写真"],["goods.html","GOODS","グッズ"],["omikuji.html","OMIKUJI","おみくじ・スタンプ"],["links.html","LINKS","リンク・ご依頼"],["message.html","MESSAGE","匿名メッセージ"]];
const FORTUNES=[
 {r:"大吉",m:"今日はビリビリ絶好調！\n気になってたことに飛びこんで！",l:"ラッキー：黄色いもの"},
 {r:"吉",m:"いい流れが来てるよ。\n好きな歌を口ずさんでみて。",l:"ラッキー：イヤホン"},
 {r:"中吉",m:"小さな楽しみが重なる日。\nおやつでチャージしよう。",l:"ラッキー：甘いもの"},
 {r:"小吉",m:"あせらず一歩ずつ。\n深呼吸でスイッチON。",l:"ラッキー：赤いもの"},
 {r:"末吉",m:"ちょっと充電が必要かも。\n早めにおやすみ。",l:"ラッキー：ふかふかの毛布"},
 {r:"凶",m:"今日は充電日。\nゆっくり休めばまた光るよ。",l:"ラッキー：温かい飲み物"}
];
const FW=[18,28,22,18,10,4];
try{if(Array.isArray(SITE.fortunes))SITE.fortunes.forEach((x,i)=>{if(FORTUNES[i]&&x){if(x.m)FORTUNES[i].m=x.m;if(x.l)FORTUNES[i].l=x.l;if(Array.isArray(x.alts))FORTUNES[i].alts=x.alts.filter(y=>y&&y.m)}})}catch(_){}

const BOLT='<path d="M36 4 L12 38 H28 L22 60 L50 22 H33 Z" fill="#f7dc7c" stroke="#e8546b" stroke-width="3" stroke-linejoin="round"/>';
const BOLT_SVG=`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${BOLT}</svg>`;
const MOUSE_IMG=`<img src="img/mouse-sketch.webp" alt="" class="mouse-img">`;

const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ls={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
function toast(t){const e=$("#toast");if(!e)return;e.textContent=t;e.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("show"),2400)}
const cur=(location.pathname.split("/").pop()||"index.html");
const DOW=["SUN","MON","TUE","WED","THU","FRI","SAT"], DOWJ=["日","月","火","水","木","金","土"];

/* ===== shared chrome ===== */
(function(){
  document.body.insertAdjacentHTML("afterbegin",
   `<div id="fx"></div>
    <nav><a class="logo" href="index.html">${MOUSE_IMG}<span>${esc(SITE.name)}</span></a>
      <ul>${PAGES.slice(1).map(p=>`<li><a href="${p[0]}" class="${p[0]===cur?'cur':''}">${p[1]}</a></li>`).join("")}</ul>
      <button class="burger" id="burger" aria-label="menu"><i></i></button></nav>
    <div class="mmenu shelfmenu" id="mmenu" role="navigation" aria-label="メニュー">${PAGES.map((p,i)=>{const L=[[6,0,1,-1],[58,-4,1.05,-1],[20,3,.95,-1],[104,0,1.1,0,22],[40,6,1,-1],[10,-2,1.05,-1],[84,0,.95,1,16],[52,3,1,-1],[30,-6,1.05,-1],[66,2,1,2,14],[66,-3,1.02,1,14]][i];return `<a href="${p[0]}" class="${p[0]===cur?"cur":""}" style="--d:${i*.05}s;--x:${L[0]}px;--r:${L[1]}deg;--s:${L[2]}"><span>${p[1]}<small>${p[2]}</small></span><img class="bt" src="img/bt-${[0,1,2,3,4,5,6,10,7,8,9][i]}.webp" alt="">${L[3]>=0?`<img class="bx" style="--x:${L[4]}px" src="img/bx-${L[3]}.webp" alt="">`:""}</a>`}).join("")}</div>
    <div class="toast" id="toast"></div>`);
  $("#mmenu").addEventListener("click",e=>{const a=e.target.closest("a[href*=\"#\"]");if(a&&a.getAttribute("href").startsWith(cur)){$("#burger").classList.remove("open");$("#mmenu").classList.remove("open")}});
  $("#burger").onclick=()=>{$("#burger").classList.toggle("open");$("#mmenu").classList.toggle("open")};
  document.body.insertAdjacentHTML("beforeend",`<footer><div>© 2026 ${esc(SITE.name)}. All Rights Reserved.</div><details class="cr"><summary>クレジット</summary><div>歌える曲リスト：<a href="https://utalis.github.io/" target="_blank" rel="noopener">UTAEMO</a>（<span class="nw">エモカラ収録曲データ提供：真君</span> ／ <span class="nw">情報元：<a href="https://separated-windscreen-557.notion.site/15b0f290a47d80a7a8ccdd12f67e530d?v=1740f290a47d802aa07f000c735a0c76" target="_blank" rel="noopener">エモカラ収録曲リスト（Notion）</a></span>）</div><div>バーカウンター写真：<a href="https://www.pakutaso.com/20200658153ibus-2.html" target="_blank" rel="noopener">ぱくたそ</a>・<a href="https://www.pakutaso.com/20200607153ibus-1.html" target="_blank" rel="noopener">ぱくたそ</a>（すしぱく）</div><div>お酒のイラスト（メニュー）：<a href="https://illustcenter.com/2026/03/01/alcohol/" target="_blank" rel="noopener">イラストセンター</a></div><div>Font：Staatliches, Kaisei Decol / <a href="https://fonts.google.com/" target="_blank" rel="noopener">Google Fonts</a></div><div>サイト制作：<br><a href="https://minatohiro-official.github.io/iroha-minto/" target="_blank" rel="noopener">イロハミント / IROHA MINTO</a>（湊音ヒロ）</div></details></footer>`);
  /* opening (home, first visit per session only) */
  let _in=false;try{_in=!!sessionStorage.getItem("cutin")||!!sessionStorage.getItem("opened")}catch(e){}
  if(cur==="index.html"&&!_in){
    try{sessionStorage.setItem("opened","1")}catch(e){}
    document.body.insertAdjacentHTML("afterbegin",`<div id="opening" class="op2"><img class="obc" src="img/hero-full3.webp" alt=""><div class="op-signs" aria-hidden="true"><b class="s1">OPEN</b><b class="s3">24H</b><i class="s4"></i></div><div class="op-wet" aria-hidden="true"></div><div class="op-photo" aria-hidden="true"><img src="img/bar.webp" alt="" onerror="this.parentNode.remove()"></div><div class="op-bk" aria-hidden="true">${Array.from({length:12},(_,i)=>`<i style="--x:${(i*83+11)%100}%;--y:${(i*47+13)%70+10}%;--s:${14+(i*13)%34}px;--d:${6+(i*3)%7}s;--c:${["#f7dc7c","#e8546b","#ffb3c1","#f7dc7c"][i%4]};--t:${3.8+(i%5)*.35}s"></i>`).join("")}</div><div class="op-line"></div><div class="op-en"><b>OFFICIAL SITE</b></div><h1>${[...SITE.name].map((c,i)=>`<span style="--i:${i}">${esc(c)}</span>`).join("")}</h1><div class="op-ref" aria-hidden="true">${[...SITE.name].map((c,i)=>`<span style="--i:${i}">${esc(c)}</span>`).join("")}</div><div class="op-line l2"></div><p>TAP TO ENTER</p><div class="op-bar" aria-hidden="true"></div></div>`);
    const o=$("#opening");const close=()=>{if(o.dataset.c)return;o.dataset.c=1;
      if(matchMedia("(prefers-reduced-motion:reduce)").matches){o.classList.add("gone");setTimeout(()=>o.remove(),900);return}
      const d=document.createElement("div");d.id="door";d.innerHTML='<i class="slit"></i>';document.body.appendChild(d);
      requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add("shut")));
      setTimeout(()=>{d.classList.add("go")},500);setTimeout(()=>{o.style.display="none";o.classList.add("gone");d.classList.add("fade")},1650);
      setTimeout(()=>{o.remove();d.remove()},3000)};
    o.onclick=close;
  }
  /* falling bolts */
  const fx=$("#fx");
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches){
    setInterval(()=>{if(document.hidden)return;const b=document.createElement("div");b.className="bolt-fx";
      b.style.left=Math.random()*100+"vw";b.style.width=(12+Math.random()*16)+"px";b.style.animationDuration=(7+Math.random()*6)+"s";
      b.innerHTML=BOLT_SVG;fx.appendChild(b);setTimeout(()=>b.remove(),14000)},1800);
  }
  /* reveal */
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1});
  setTimeout(()=>document.querySelectorAll(".reveal").forEach(e=>io.observe(e)),50);
})();

/* ===== HOME ===== */
if($("#h-name")){
  try{const o=localStorage.getItem("heroPreview");if(o==="art"||o==="chara")SITE.heroStyle=o}catch(_){}
  if(SITE.heroStyle==="art"){document.body.classList.add("hero-art");const st=$(".hero>.stage");if(st){st.classList.add("heroart");st.innerHTML=`<img src="${esc(SITE.heroArt)}" alt="${esc(SITE.name)}" fetchpriority="high">`}}
  $("#h-name").textContent=SITE.name;
  $(".roles").innerHTML=SITE.roles.map(r=>`<span>${esc(r)}</span>`).join("");
  $("#h-cta").href=SITE.watchUrl;$("#h-cta").textContent=SITE.ctaText+" ⚡";
  $(".lead").innerHTML=esc(SITE.catch)+"<br><span>"+esc(SITE.lead2).replace(/\n/g,"<br>")+"</span>";
  {const bb=$(".hero .bigbolt");if(bb)bb.innerHTML=BOLT_SVG}
  (()=>{const now=new Date(),WN=["日","月","火","水","木","金","土"],el=$("#osign");if(!el)return;
    const L=SCHED().filter(x=>x.s&&/(\d+):(\d+)/.test(x.s.time)).map(x=>{const m=/(\d+):(\d+)/.exec(x.s.time),st=new Date(x.d);st.setHours(+m[1],+m[2],0,0);return{st,d:x.d,s:x.s}}).sort((p,q)=>p.st-q.st);
    const cur=L.find(x=>{const diff=(now-x.st)/6e4;return diff>=0&&diff<180});const open=!!cur;
    el.className="osign "+(open?"open":"closed");el.querySelector("b").textContent=open?"ON AIR":"OPEN";
    let txt="";
    if(open){txt=cur.s.title+"　"+(cur.s.place||"")}
    else{const nx=L.find(x=>x.st>now);if(nx){const same=nx.d.toDateString()===now.toDateString();txt="次は "+(same?"今夜":(nx.d.getMonth()+1)+"/"+nx.d.getDate()+"（"+WN[nx.d.getDay()]+"）")+" "+nx.s.time.replace("〜","")+"〜 "+nx.s.title}}
    el.querySelector("span").textContent=txt;})();
  $("#newsList").innerHTML=SITE.news.map(n=>`<li><time>${n[0]}</time><span class="tag ${n[1]==='LIVE'?'live':''}">${n[1]}</span><span>${esc(n[2])}</span></li>`).join("");
}
/* next live */
function nextLive(){
  const now=new Date();
  for(const x of SCHED()){if(!x.s)continue;const hh=parseInt(x.s.time)||0,st=new Date(x.d);st.setHours(hh,0,0,0);if(now<st.getTime()+3*36e5)return{d:x.d,s:x.s}}
  return null;
}
if($("#nextLive")){
  const n=nextLive();
  $("#nextLive").innerHTML=n?`<div class="when"><small>NEXT LIVE</small>${n.d.getMonth()+1}/${n.d.getDate()}（${DOWJ[n.d.getDay()]}）</div><div><h3>${esc(n.s.title)}</h3><div>${esc(n.s.time)}　@ ${esc(n.s.place)}</div></div>`:`<p>次の配信予定はXでお知らせします。</p>`;
}
/* ===== PROFILE ===== */
if($("#plist")){
  const SH=["出身","好きなもの","イメージカラー","モチーフ"],IC={"出身":"📍","好きなもの":"🥃","イメージカラー":"🎨","モチーフ":"⚡"};
  $("#ptiles").innerHTML=SITE.profile.filter(p=>SH.includes(p[0])).map(p=>`<div class="pt"><small>${IC[p[0]]} ${esc(p[0])}</small>${p[0]==="イメージカラー"?`<span class="sw"><i style="background:#f7dc7c"></i><i style="background:#e8546b"></i><i style="background:#2f2a3a"></i></span>`:`<b>${esc(p[1])}</b>`}</div>`).join("");
  $("#plist").innerHTML=SITE.profile.filter(p=>!SH.includes(p[0])&&p[0]!=="名前").map(p=>`<dt>${esc(p[0])}</dt><dd>${esc(p[1])}</dd>`).join("");
  $("#proles").innerHTML=SITE.roles.map(r=>`<span>${esc(r)}</span>`).join("");
  $("#career").innerHTML=SITE.career.map(c=>`<li><b>${esc(c[0])}</b><span class="cat">${esc(c[1])}</span><p>${esc(c[2])}</p></li>`).join("");
  $("#photoProf").innerHTML=`<img src="img/chibi-apple.webp" alt="ぴかちゅー">`;
  $("#intro").innerHTML=esc(SITE.intro).replace(/\n/g,"<br>");
}
/* ===== SCHEDULE ===== */
if($("#week")){
  const T=new Date().toDateString();
  $("#week").innerHTML=SCHED().map(({d,s})=>{const w=d.getDay();
    return `<div class="day ${s?'':'off'} ${d.toDateString()===T?'today':''}"><div class="d"><small>${DOW[w]}</small>${d.getMonth()+1}/${d.getDate()}</div><div>${s?`<div class="t">${esc(s.time)}${s.place?"　@ "+esc(s.place):""}</div><div class="ti">${esc(s.title)}</div>`:`<div class="ti" style="opacity:.6">おやすみ</div>`}</div></div>`}).join("")||`<p style="opacity:.7;padding:10px">今週の予定は準備中です。Xでお知らせします。</p>`;
  $("#weekNote").textContent=SITE.scheduleNote;$("#watch2").href=SITE.watchUrl;
  $("#events").innerHTML=SITE.events.map(e=>{const d=new Date(e[0]+"T00:00");return `<div class="event"><div class="dt"><small>${e[0].slice(0,4)}</small>${d.getMonth()+1}/${d.getDate()} <small style="display:inline">${DOW[d.getDay()]}</small></div><div class="ev"><b>${esc(e[2])}</b><span>${esc(e[3])}</span></div>${e[4]&&e[4]!=="#"?`<a href="${esc(e[4])}">詳細</a>`:""}</div>`}).join("");
}
/* ===== SONGS ===== */
if($("#songEmbed")){
  const box=$("#songEmbed");
  const fallback=()=>{box.className="embed smenu";box.innerHTML=SITE.songsUrl?`<div class="sm-h"><b>SONG MENU</b></div><p class="sm-fb">歌える曲リストは、うたえもで公開しています。</p><a class="cta sm-go" href="${esc(SITE.songsUrl)}" target="_blank" rel="noopener">歌える曲リストを見る</a>`:`<div class="empty-embed">🎤 歌える曲リストは準備中です。</div>`};
  const MK={signature:["おはこ","sg"],favorite:["お気に入り","fv"],learning:["練習中","ln"]};
  const fillSel=()=>{};
  fillSel(SITE.songs.map(s=>({t:s[0],a:s[1]})));
  const ld=u=>fetch(u,{cache:"no-cache",credentials:"omit"}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{if(!j||j.schemaVersion!==1||!Array.isArray(j.songs))throw 0;return j.songs.filter(x=>x&&typeof x.t==="string"&&x.t)});
  /* 本番はUTAEMOの最新データ。試作ページ(外部通信が止まる環境)では、同梱の控え songs-feed.json を使う */
  const feedP=(SITE.songsFeed?ld(SITE.songsFeed):Promise.reject()).catch(()=>ld("songs-feed.json"));
  feedP.then(list=>{
    if(!list.length)throw 0;
    fillSel(list);
    const gs=["すべて",...new Set(list.flatMap(s=>s.genres||[]))];let g="すべて",q="",lim=60;
    box.className="embed smenu";
    box.innerHTML=`<div class="sm-h"><b>SONG MENU</b><small>歌える曲 ${list.length}曲</small></div><input class="sm-q" type="search" placeholder="曲名・アーティストで探す" aria-label="曲を探す"><div class="sm-g"></div><div class="sm-km"><button type="button" data-km="t" class="on">曲名の頭文字</button><button type="button" data-km="a">アーティストの頭文字</button></div><div class="sm-k"></div><ul class="sm-l"></ul><button class="sm-more" type="button" hidden>もっと見る</button>`;
    const L=box.querySelector(".sm-l"),G=box.querySelector(".sm-g"),M=box.querySelector(".sm-more");
    const KR=[["あ","あいうえおぁぃぅぇぉゔ"],["か","かきくけこがぎぐげご"],["さ","さしすせそざじずぜぞ"],["た","たちつてとだぢづでどっ"],["な","なにぬねの"],["は","はひふへほばびぶべぼぱぴぷぺぽ"],["ま","まみむめも"],["や","やゆよゃゅょ"],["ら","らりるれろ"],["わ","わをんゐゑ"]],KN=[...KR.map(x=>x[0]),"英数他"];
    let kr="",km="t";const K=box.querySelector(".sm-k"),KM=box.querySelector(".sm-km");
    const rd=s=>km==="t"?(s.ty||s.t||""):(s.y||s.a||"");
    const kg=s=>{let c=rd(s).trim()[0]||"";c=c.replace(/[ァ-ヶ]/,x=>String.fromCharCode(x.charCodeAt(0)-96));const r=KR.find(x=>x[1].includes(c));return r?r[0]:"英数他"};
    const draw=()=>{
      const gs0=G.scrollLeft,ks0=K.scrollLeft;
      G.innerHTML=gs.length>2?gs.map(x=>`<button type="button" class="${x===g?"on":""}" data-g="${esc(x)}">${esc(x)}</button>`).join(""):"";
      K.innerHTML=KN.map(x=>`<button type="button" class="${x===kr?"on":""}" data-k="${x}">${x}</button>`).join("");
      KM.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.km===km));
      let f=list.filter(s=>(g==="すべて"||(s.genres||[]).includes(g))&&(!kr||kg(s)===kr)&&(!q||((s.t||"")+(s.a||"")+" "+(s.y||"")+" "+(s.ty||"")).toLowerCase().includes(q)));
      if(kr)f=f.slice().sort((x,y)=>rd(x).localeCompare(rd(y),"ja"));
      L.innerHTML=f.slice(0,lim).map(s=>`<li><div class="m"><b>${esc(s.t)}</b><span>${esc(s.a||"")}</span></div>${(s.m||[]).filter(k=>MK[k]).map(k=>`<i class="mk ${MK[k][1]}">${MK[k][0]}</i>`).join("")}${(()=>{const k=s.t+(s.a?" / "+s.a:"");const on=typeof ord!=="undefined"&&ord.includes(k);return `<button type="button" class="${on?"on":""}" data-t="${esc(s.t)}" data-a="${esc(s.a||"")}">${on?"✓ 注文済み":"オーダー"}</button>`})()}</li>`).join("")||`<li class="none">見つかりませんでした</li>`;
      M.hidden=f.length<=lim;M.textContent=`もっと見る（残り${Math.max(0,f.length-lim)}曲）`;G.scrollLeft=gs0;K.scrollLeft=ks0};
    draw();window.__redraw=draw;
    box.querySelector(".sm-q").oninput=e=>{q=e.target.value.trim().toLowerCase();lim=60;draw()};
    G.onclick=e=>{const b=e.target.closest("button");if(!b)return;g=b.dataset.g;lim=60;draw()};
    K.onclick=e=>{const b=e.target.closest("button");if(!b)return;kr=kr===b.dataset.k?"":b.dataset.k;lim=60;draw()};
    KM.onclick=e=>{const b=e.target.closest("button");if(!b)return;km=b.dataset.km;lim=60;draw()};
    M.onclick=()=>{lim+=60;draw()};
    L.onclick=e=>{const b=e.target.closest("button");if(!b)return;const on=setReq(b.dataset.t+(b.dataset.a?" / "+b.dataset.a:""));b.classList.toggle("on",on);b.textContent=on?"✓ 注文済み":"オーダー"};
  }).catch(fallback);
  let ord=ls.get("orders",[]);const rL=$("#rList");
  const drawO=()=>{let ob=$("#ordbar");if(!ob){ob=document.createElement("button");ob.type="button";ob.id="ordbar";ob.onclick=()=>$("#reqForm").scrollIntoView({behavior:"smooth",block:"center"});document.body.appendChild(ob)}ob.hidden=!ord.length;ob.textContent=`🧾 ご注文票 ${ord.length}曲 ▼`;if(!rL)return;rL.innerHTML=ord.length?ord.map((v,i)=>`<li><span>${esc(v).replace(/ \/ /g," /<wbr> ").replace(/・/g,"・<wbr>")}</span><button type="button" class="o1" data-c="${i}">コピー</button><button type="button" data-i="${i}" aria-label="消す">×</button></li>`).join(""):`<li class="none">まだ曲がありません。上の「オーダー」を押してね</li>`;$("#rCopy").textContent=ord.length?`コピーする（${ord.length}曲）`:"コピーする"};
  const cp=(one)=>{if(!ord.length){toast("曲の「オーダー」を押してください");return}const v=typeof one==="number"?"【リクエスト】"+ord[one]:"【リクエスト】\n"+ord.join("\n");const fb=()=>{const t=document.createElement("textarea");t.value=v;document.body.appendChild(t);t.select();try{document.execCommand("copy")}catch(_){}t.remove()};(navigator.clipboard?navigator.clipboard.writeText(v).catch(fb):Promise.resolve(fb()));toast("コピーしました⚡️")};
  window.setReq=v=>{const i=ord.indexOf(v);if(i>=0){ord.splice(i,1);ls.set("orders",ord);drawO();toast("取り消しました");return false}ord.push(v);ls.set("orders",ord);drawO();toast("承りました（"+ord.length+"曲）");return true};
  if(rL)rL.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.c!==undefined){cp(+b.dataset.c);return}ord.splice(+b.dataset.i,1);ls.set("orders",ord);drawO();window.__redraw&&window.__redraw()};
  if($("#rClear"))$("#rClear").onclick=()=>{ord=[];ls.set("orders",ord);drawO();window.__redraw&&window.__redraw()};
  if($("#rCopy"))$("#rCopy").onclick=()=>cp();if($("#reqForm"))$("#reqForm").onsubmit=e=>e.preventDefault();drawO();}
/* ===== MEDIA ===== */
if($("#vgrid")){
  const T={mv:"MV",sing:"歌唱動画",archive:"配信アーカイブ",highlight:"ハイライト"};
  const draw=f=>{const ms=SITE.media.filter(m=>f==="all"||m.type===f);$("#vgrid").innerHTML=ms.length?ms.map(m=>`<div class="vcard"><div class="th">${m.id?`<iframe loading="lazy" allowfullscreen src="https://www.youtube.com/embed/${esc(m.id)}"></iframe>`:`<div class="play">▶</div>`}</div><div class="info"><span>${T[m.type]}</span><b>${esc(m.title)}</b><small>${esc(m.sub||"")}</small></div></div>`).join(""):`<p style="text-align:center;opacity:.7;padding:18px 0;width:100%">まだありません。</p>`};
  draw("all");
  document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tabs button").forEach(x=>x.classList.remove("on"));b.classList.add("on");draw(b.dataset.f)});
}
/* ===== VOICE（音楽プレイヤー） ===== */
if($("#voices")){
  const fmt=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
  const I={play:'<svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
    pause:'<svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>',
    back:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5v5h5"/><path d="M4.6 10A8 8 0 1 1 4 13"/><text x="12" y="15.2" font-size="6.4" text-anchor="middle" fill="currentColor" stroke="none" font-family="Staatliches,sans-serif" font-weight="600">10</text></svg>',
    fwd:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 5v5h-5"/><path d="M19.4 10A8 8 0 1 0 20 13"/><text x="12" y="15.2" font-size="6.4" text-anchor="middle" fill="currentColor" stroke="none" font-family="Staatliches,sans-serif" font-weight="600">10</text></svg>',
    loop:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/></svg>'};
  const players=[];
  const VO=SITE.voices.map(v=>Array.isArray(v)?{t:v[0],src:v[1]}:v).filter(v=>v&&(v.src||v.id));
  $("#voices").innerHTML=!VO.length?`<div class="player"><div class="pl-meta"><b>ボイスサンプル</b><span class="ns">まだありません</span></div></div>`:VO.map((v,i)=>`<div class="player" data-i="${i}">
    <div class="pl-top"><div class="pl-cover"><img src="img/art-neon.webp" alt=""></div><div class="pl-meta"><small>VOICE SAMPLE</small><b>${esc(String(v.t||"").replace(/（[^）]*）/g,"").trim()||"ボイスサンプル")}</b><span>${esc(SITE.name)}</span></div></div>
    <canvas class="pl-vis" aria-hidden="true"></canvas>
    <div class="pl-seek"><span class="t-cur">0:00</span><input type="range" min="0" max="1000" value="0" aria-label="再生位置"><span class="t-dur">-:--</span></div>
    <div class="pl-ctl"><span class="pl-sp"></span><button type="button" class="b-loop" aria-pressed="false" aria-label="リピート">${I.loop}</button><button type="button" class="b-back" aria-label="10秒戻る">${I.back}</button><button type="button" class="b-play" aria-label="再生">${I.play}</button><button type="button" class="b-fwd" aria-label="10秒進む">${I.fwd}</button></div>
    <audio preload="${v.src?"metadata":"none"}"${v.src?` src="${esc(v.src)}"`:` data-vid="${esc(v.id)}" data-d="${+v.d||0}"`}></audio></div>`).join("");
  document.querySelectorAll(".player[data-i]").forEach(root=>{
    const au=root.querySelector("audio"),rg=root.querySelector("input[type=range]"),cur=root.querySelector(".t-cur"),dur=root.querySelector(".t-dur"),bp=root.querySelector(".b-play"),cv=root.querySelector(".pl-vis"),cx=cv.getContext("2d");
    const title=root.querySelector(".pl-meta b").textContent;const vid=au.dataset.vid;if(vid&&+au.dataset.d)dur.textContent=fmt(+au.dataset.d);let vloading=false;let raf=0,an=null,data=null,seeking=false,t0=0;
    const N=44,reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
    const fit=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d)};fit();addEventListener("resize",fit);
    const setP=()=>{const p=au.duration?au.currentTime/au.duration:0;if(!seeking)rg.value=Math.round(p*1000);root.style.setProperty("--p",(rg.value/10)+"%");cur.textContent=fmt(au.currentTime)};
    const draw=t=>{
      const w=cv.width,h=cv.height,bw=w/N;cx.clearRect(0,0,w,h);
      cx.shadowColor="rgba(247,220,124,.8)";cx.shadowBlur=8;
      const playing=!au.paused&&!au.ended;
      if(an&&playing)an.getByteFrequencyData(data);
      for(let i=0;i<N;i++){
        let v;
        if(!playing)v=.05;
        else if(an){const k=Math.floor(Math.pow(i/N,1.5)*data.length*.8);v=Math.max(.05,data[k]/255)}
        else{const s=t/1000;v=.22+.78*Math.abs(Math.sin(s*2.1+i*.55)*Math.cos(s*1.3+i*.21))*(.65+.35*Math.sin(s*.8))}
        const bh=Math.max(3,v*h*.92),x=i*bw+bw*.18,ww=bw*.64,r=Math.min(ww/2,6);
        const gg=cx.createLinearGradient(0,h,0,h-bh);gg.addColorStop(0,"#e8546b");gg.addColorStop(.6,"#ffb3c1");gg.addColorStop(1,"#fff7e0");cx.fillStyle=gg;cx.beginPath();cx.roundRect?cx.roundRect(x,h-bh,ww,bh,r):cx.rect(x,h-bh,ww,bh);cx.fill();
      }
    };
    const loop=t=>{setP();draw(t);raf=au.paused?0:requestAnimationFrame(loop)};
    const start=()=>{if(!raf)raf=requestAnimationFrame(loop)};
    const ensureAudioCtx=()=>{if(an||reduce||!/^https?:/.test(location.protocol))return;try{const AC=window.AudioContext||window.webkitAudioContext,ac=new AC(),src=ac.createMediaElementSource(au);an=ac.createAnalyser();an.fftSize=128;an.smoothingTimeConstant=.78;src.connect(an);an.connect(ac.destination);data=new Uint8Array(an.frequencyBinCount);au._ac=ac}catch(e){an=null}};
    const pauseOthers=()=>document.querySelectorAll(".player[data-i] audio").forEach(o=>{if(o!==au)o.pause()});
    const vload=()=>{if(vloading)return Promise.resolve(false);vloading=true;bp.classList.add("busy");toast("読み込んでいます…");return window.pikaRpc("pika_voice_get",{p_id:vid}).then(d=>{if(!d)throw 0;return fetch(d)}).then(r=>r.blob()).then(b=>{au.src=URL.createObjectURL(b);au.load();return true}).catch(()=>{toast("読み込めませんでした");return false}).finally(()=>{vloading=false;bp.classList.remove("busy")})};
    bp.onclick=()=>{if(vid&&!au.src){pauseOthers();vload().then(ok=>{if(ok){ensureAudioCtx();au.play().catch(()=>toast("読み込みました。もう一度再生を押してください"))}});return}
      if(au.paused){pauseOthers();ensureAudioCtx();au._ac&&au._ac.state==="suspended"&&au._ac.resume();au.play().catch(()=>toast("再生できませんでした"))}else au.pause()};
    au.addEventListener("play",()=>{root.classList.add("playing");bp.innerHTML=I.pause;bp.setAttribute("aria-label","一時停止");start();
      if("mediaSession" in navigator){try{navigator.mediaSession.metadata=new MediaMetadata({title,artist:SITE.name,album:"VOICE SAMPLE",artwork:[{src:"img/icon-v2-512.png",sizes:"512x512",type:"image/png"}]});
        navigator.mediaSession.setActionHandler("play",()=>au.play());navigator.mediaSession.setActionHandler("pause",()=>au.pause());
        navigator.mediaSession.setActionHandler("seekbackward",()=>{au.currentTime=Math.max(0,au.currentTime-10)});navigator.mediaSession.setActionHandler("seekforward",()=>{au.currentTime=Math.min(au.duration||0,au.currentTime+10)})}catch(e){}}});
    const off=()=>{root.classList.remove("playing");bp.innerHTML=I.play;bp.setAttribute("aria-label","再生");setP();requestAnimationFrame(t=>draw(t))};
    au.addEventListener("pause",off);au.addEventListener("ended",off);
    au.addEventListener("loadedmetadata",()=>{dur.textContent=fmt(au.duration);setP()});
    au.addEventListener("timeupdate",()=>{if(au.paused)setP()});
    au.addEventListener("error",()=>{dur.textContent="--:--"});
    rg.addEventListener("input",()=>{seeking=true;root.style.setProperty("--p",(rg.value/10)+"%");if(au.duration)cur.textContent=fmt(rg.value/1000*au.duration)});
    rg.addEventListener("change",()=>{if(au.duration)au.currentTime=rg.value/1000*au.duration;seeking=false;setP()});
    root.querySelector(".b-back").onclick=()=>{au.currentTime=Math.max(0,au.currentTime-10);setP()};
    root.querySelector(".b-fwd").onclick=()=>{au.currentTime=Math.min(au.duration||0,au.currentTime+10);setP()};
    const lp=root.querySelector(".b-loop");lp.onclick=()=>{au.loop=!au.loop;lp.setAttribute("aria-pressed",au.loop);lp.classList.toggle("on",au.loop)};
    draw(0);players.push(au);
  });
}
/* ===== GALLERY ===== */
if($("#ggrid")){
  const DEFS=["art-party","art-rose","art-neon","art-halloween","art-goldfish","art-minecraft","art-amongus","art-fuwa","art-sunglass","art-jump","art-bear","photo-3","photo-1","photo-2"].map(n=>"img/"+n+".webp");
  const GI2=ls.get("pika_gimgs",{});
  const srcOf=p=>(p.img&&GI2[p.img])||p.src||"";
  const list=[...SITE.arts.map(p=>Object.assign({g:"a"},p)),...SITE.photos.map((p,n)=>Object.assign({g:"p"},p,{cap:(p.cap&&p.cap!=="PHOTO")?p.cap:((SITE.photoCaps&&SITE.photoCaps[n])||"PHOTO 0"+(n+1))}))];
  const FACE=[[60,30,1.3],[52,40,1.3],[55,45,1.1],[42,35,1.3],[55,45,1.2],[42,45,1.2],[40,50,1.2],[48,50,1.2],[50,40,1.1],[22,12,2.4],[50,22,1.3],[50,32,1.2],[84,17,3.2],[44,6,2.3]];
  const faceOf=p=>{const i=DEFS.indexOf(p.src);return i>=0?FACE[i]:[50,40,1]};
  const rows=(arr,off)=>arr.length?`<div class="menubook">${arr.map((p,m)=>{const n=list.indexOf(p),f=faceOf(p);return `<button class="mrow" data-n="${n}" aria-label="${esc(p.cap)}を見る"><span class="th"><img src="${esc(srcOf(p))}" alt="" loading="lazy" style="object-position:${f[0]}% ${f[1]}%;transform-origin:${f[0]}% ${f[1]}%;transform:scale(${f[2]})"></span><span class="nm">${esc(p.cap).replace("ハムスターと","ハムスターと<br>")}</span><i class="dots"></i><span class="no">No.${String(m+1).padStart(2,"0")}</span></button>`}).join("")}</div>`:`<p style="text-align:center;opacity:.7;padding:18px 0">まだありません。</p>`;
  const paint=()=>{$("#ggrid").innerHTML=rows(list.filter(p=>p.g==="a"),0);$("#pgrid").innerHTML=rows(list.filter(p=>p.g==="p"),0)};paint();
  if(list.some(p=>p.img&&!GI2[p.img]))window.pikaRpc("pika_gimg_get").then(d=>{if(d){Object.keys(d).forEach(k=>GI2[k]=d[k]);ls.set("pika_gimgs",d);paint()}}).catch(()=>{});
  document.body.insertAdjacentHTML("beforeend",`<div class="gview" id="gview" aria-hidden="true"><div class="gv-bg"></div><button class="gv-x" aria-label="閉じる">×</button><div class="gv-card"><img alt=""></div><div class="gv-cap"><button class="gv-p" aria-label="前へ">‹</button><span><b></b><small></small></span><button class="gv-n" aria-label="次へ">›</button></div></div>`);
  const gv=$("#gview"),card=gv.querySelector(".gv-card"),im=card.querySelector("img");let cu=0,busy=false;
  const setCap=()=>{gv.querySelector(".gv-cap b").textContent=list[cu].cap;gv.querySelector(".gv-cap small").textContent=(cu+1)+" / "+list.length};
  const load=(n,cb)=>{const t=new Image();t.onload=t.onerror=()=>{im.src=srcOf(list[n]);cb&&cb()};t.src=srcOf(list[n])};
  const openG=n=>{cu=n;setCap();load(n,()=>{gv.classList.add("on");gv.setAttribute("aria-hidden","false");requestAnimationFrame(()=>card.classList.add("in"))})};
  const closeG=()=>{card.classList.add("out");card.classList.remove("in");gv.classList.remove("on");gv.setAttribute("aria-hidden","true");setTimeout(()=>card.classList.remove("out"),500)};
  const go=d=>{if(busy)return;busy=true;card.classList.toggle("nx",d>0);const n=(cu+d+list.length)%list.length;card.classList.remove("in");card.classList.add("out");setTimeout(()=>{cu=n;setCap();load(n,()=>{card.classList.remove("out");card.classList.add("pre");void card.offsetWidth;card.classList.remove("pre");card.classList.add("in");setTimeout(()=>busy=false,400)})},360)};
  [$("#ggrid"),$("#pgrid")].forEach(r=>r.addEventListener("click",e=>{const b=e.target.closest(".mrow");if(!b)return;b.classList.add("up");setTimeout(()=>b.classList.remove("up"),420);setTimeout(()=>openG(+b.dataset.n),220)}));
  gv.querySelector(".gv-bg").onclick=gv.querySelector(".gv-x").onclick=closeG;
  gv.querySelector(".gv-p").onclick=()=>go(-1);gv.querySelector(".gv-n").onclick=()=>go(1);
  document.addEventListener("keydown",e=>{if(!gv.classList.contains("on"))return;if(e.key==="Escape")closeG();else if(e.key==="ArrowLeft")go(-1);else if(e.key==="ArrowRight")go(1)});
}
/* ===== GOODS ===== */
if($("#goods")){
  const GI=ls.get("pika_gimgs",{}),idsOf=g=>Array.isArray(g.imgs)&&g.imgs.length?g.imgs:(g.img?[g.img]:[]),drawGoods=()=>{$("#goods").innerHTML=!SITE.goods.length?`<p style="text-align:center;opacity:.7;padding:18px 0;width:100%">まだありません。</p>`:SITE.goods.map(g=>{const ims=idsOf(g).map(d=>GI[d]).filter(Boolean),st=`width:100%;height:100%;object-fit:${g.fit==="contain"?"contain":"cover"}`;const ph=!ims.length?"GOODS":ims.length===1?`<img src="${esc(ims[0])}" alt="${esc(g.name)}" style="${st}">`:`<div class="gsl">${ims.map(s=>`<img src="${esc(s)}" alt="${esc(g.name)}" style="${st}">`).join("")}</div><button type="button" class="gnav p" aria-label="前の画像" hidden></button><button type="button" class="gnav n" aria-label="次の画像"></button><div class="gdots">${ims.map((_,n)=>`<i${n?"":' class="on"'}></i>`).join("")}</div>`;return `<div class="gd sz-${g.sz==="s"||g.sz==="l"?g.sz:"m"}"><div class="ph">${ph}</div><div class="b"><b>${esc(g.name)}</b><div class="pr">${esc(String(g.price||"").trim().replace(/^[¥￥]?\s*([\d,，]+)\s*円?$/,(_,n)=>"¥"+Number(n.replace(/[,，]/g,"")).toLocaleString("en-US")))}</div>${g.url?`<a href="${esc(g.url)}" target="_blank" rel="noopener">ショップへ</a>`:""}</div></div>`}).join("")};
  $("#goods").addEventListener("scroll",e=>{const s=e.target;if(!s.classList||!s.classList.contains("gsl"))return;const n=Math.round(s.scrollLeft/s.clientWidth);s.parentNode.querySelectorAll(".gdots i").forEach((d,k)=>d.classList.toggle("on",k===n));const t=s.querySelectorAll("img").length;s.parentNode.querySelector(".gnav.p").hidden=n<=0;s.parentNode.querySelector(".gnav.n").hidden=n>=t-1},true);
  $("#goods").addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".gnav");if(!b)return;const s=b.parentNode.querySelector(".gsl");s.scrollBy({left:(b.classList.contains("n")?1:-1)*s.clientWidth,behavior:"smooth"})});
  drawGoods();
  if(SITE.goods.some(g=>idsOf(g).length))window.pikaRpc("pika_gimg_get").then(d=>{if(d&&JSON.stringify(d)!==JSON.stringify(GI)){Object.keys(GI).forEach(k=>delete GI[k]);Object.assign(GI,d);ls.set("pika_gimgs",d);drawGoods()}}).catch(()=>{});
}
/* ===== OMIKUJI / STAMP ===== */
if($("#omi")){
  const OB=[[1,"赤ワイン"],[4,"白ワイン"],[2,"ウイスキー"],[3,"日本酒"],[7,"グリーンのお酒"]],GHB=[84,110,102];
  const slip=$("#slip"),key="omi-"+today(),shelf=$("#omiShelf"),stage=$("#omiGlass"),hint=$("#omiHint"),omi=$("#omi");
  const show=(f,anim)=>{slip.innerHTML=`<div class="rank">${f.r}</div><div class="m">${esc(f.m)}</div><div class="l">${esc(f.l)}</div>${f.d?`<div class="dn">今夜の一杯：${esc(f.d)}</div>`:""}`;slip.classList.add("on");if(anim){slip.classList.remove("rv");void slip.offsetWidth;slip.classList.add("rv")}};
  shelf.innerHTML=OB.map((o,n)=>`<button class="ob" data-n="${n}" aria-label="${o[1]}を選ぶ"><img src="img/bt-${o[0]}.webp" alt=""></button>`).join("");
  const mkGlass=bi=>{const k=PIKABAR.GK[bi];stage.innerHTML=`<span class="gl big" data-k="${k}" data-c="${bi}" data-lv="0" style="--h:${GHB[k]}px"><img class="e" src="img/bx-${k}e.webp" alt=""><img class="f" src="img/gc-${k}-${bi}.webp" alt=""></span>`;return stage.firstChild};
  const fillTo=(g,L)=>{PIKABAR.setLv(g,L)};
  const finish=(n)=>{shelf.classList.add("done");[...shelf.children].forEach((b,m)=>b.classList.toggle("pick",m===n));hint.textContent="今夜の一杯、できあがり。";$("#omiMore").hidden=false};
  $("#omiMore").onclick=()=>{const g=stage.firstChild;$("#omiMore").hidden=true;hint.textContent="……ごくごく";PIKABAR.anim(g,0,900,null,()=>{shelf.classList.remove("done");[...shelf.children].forEach(b=>b.classList.remove("pick","dim"));slip.classList.remove("on","rv");slip.innerHTML="<span>— 今夜の一杯を選ぼう —</span>";hint.textContent="好きな瓶を、ひとつ選んでね"})};
  setTimeout(()=>PIKABAR.setLv(mkGlass(1),0),0);
  shelf.addEventListener("click",e=>{const btn=e.target.closest(".ob");if(!btn||shelf.classList.contains("done")||shelf.classList.contains("busy"))return;
    const n=+btn.dataset.n,bi=OB[n][0];shelf.classList.add("busy");[...shelf.children].forEach(b=>b.classList.toggle("dim",b!==btn));hint.textContent="……";
    let fx=ls.get(key,null);if(!fx||!fx.r){let r=Math.random()*FW.reduce((x,y)=>x+y),i=0;while((r-=FW[i])>=0)i++;const bs=FORTUNES[i],pool=[bs].concat(bs.alts||[]),pk=pool[Math.floor(Math.random()*pool.length)];fx={r:bs.r,m:pk.m,l:pk.l||bs.l};ls.set(key,fx)}const f=Object.assign({},fx,{n,d:OB[n][1]});
    const g=mkGlass(bi);PIKABAR.setLv(g,0);
    const om=omi.getBoundingClientRect(),br=btn.getBoundingClientRect(),gr=g.getBoundingClientRect();
    const H=br.height,cx0=br.left+br.width/2,cy0=br.top+H/2,s=(gr.left+gr.width/2)>=cx0?1:-1,th=s*105*Math.PI/180;
    const tx=gr.left+gr.width/2,ty=gr.top-30;
    const dx=tx-(cx0+(H/2)*Math.sin(th)),dy=ty-(cy0-(H/2)*Math.cos(th));
    btn.style.zIndex=8;btn.style.transition="none";hint.textContent="……よっと";
    const toss=btn.animate([{transform:"translateY(0) rotate(0)"},{transform:"translateY(-78px) rotate("+(-s*200)+"deg)",offset:.5},{transform:"translateY(-6px) rotate("+(-s*360)+"deg)",offset:.9},{transform:"translateY(0) rotate("+(-s*360)+"deg)"}],{duration:820,easing:"cubic-bezier(.3,.6,.4,1)"});
    const TD=840;
    setTimeout(()=>{btn.style.transition="transform .55s cubic-bezier(.3,.8,.3,1)";btn.style.transform=`translate(${dx}px,${dy}px) rotate(${s*105}deg)`},TD);
    const st=document.createElement("i");st.className="stream";st.style.background=PIKABAR.LIQ[bi];st.style.left=(tx-om.left-1.5)+"px";st.style.top=(ty-om.top+2)+"px";st.style.height="0px";omi.appendChild(st);
    setTimeout(()=>{hint.textContent="……とくとく";PIKABAR.anim(g,1,1900,()=>{const surf=gr.top+(parseFloat(g.style.getPropertyValue("--cl"))/100)*gr.height;st.style.height=Math.max(0,surf-ty-2)+"px"},()=>{
      st.style.opacity=0;btn.style.transform="";
      setTimeout(()=>{st.remove();btn.style.zIndex="";btn.style.transition="";shelf.classList.remove("busy");finish(n);
        slip.classList.add("shake");window.PIKAFX&&PIKAFX.bigZap();
        setTimeout(()=>{slip.classList.remove("shake");show(f,true);const mb=$("#omiMore");mb.scrollIntoView&&mb.scrollIntoView({behavior:"smooth",block:"center"})},500)},650)})},TD+560)});
}
if($("#stamps")){
  const N=10,st=ls.get("stamps",{days:[]});
  const PN=["bt-0","bt-1","bt-2","bt-3","bt-4","bt-5","bt-6","bt-7","bt-8","bx-0","bx-1","bx-2","bt-9","bt-10"];
  st.imgs=st.imgs||[];const pickImg=()=>{const pool=PN.map((_,k)=>k).filter(k=>!st.imgs.includes(k));return (pool.length?pool:PN.map((_,k)=>k))[Math.floor(Math.random()*(pool.length||PN.length))]};
  while(st.imgs.length<st.days.length)st.imgs.push(pickImg());
  let drawS=()=>{$("#stamps").innerHTML=Array.from({length:N},(_,i)=>`<div class="st ${i<st.days.length?'on':''} ${i===N-1?'goal':''}">${i<st.days.length?`<img src="img/${PN[st.imgs[i]]}.webp" alt="">`:(i===N-1?'GOAL':i+1)}</div>`).join("");
    $("#stInfo").textContent=st.days.length>=N?"コンプリート！おめでとう⚡️":`あと ${N-st.days.length} 個でコンプリート`;
    const done=st.days.includes(today())||st.days.length>=N;$("#stampBtn").disabled=done;$("#stampBtn").textContent=st.days.length>=N?"コンプリート！":done?"今日は押したよ":"今日のスタンプを押す"};
  const GIs=ls.get("pika_gimgs",{}),drawR=()=>{const el=$("#stReward");if(!el)return;const R=SITE.stReward||{};if(st.days.length<N){el.hidden=true;el.innerHTML="";return}
    const src=R.img?GIs[R.img]:"";el.hidden=false;el.innerHTML=`${src?`<img src="${esc(src)}" alt="">`:""}<h4>${esc(R.t||"COMPLETE!")}</h4>${R.m?`<p>${esc(R.m)}</p>`:""}`};
  const drawS0=drawS;drawS=()=>{drawS0();drawR()};
  if((SITE.stReward||{}).img&&!GIs[SITE.stReward.img])window.pikaRpc("pika_gimg_get").then(d=>{if(d){Object.assign(GIs,d);ls.set("pika_gimgs",d);drawR()}}).catch(()=>{});
  drawS();
  $("#stampBtn").onclick=()=>{if(!st.days.includes(today())){st.days.push(today());st.imgs.push(pickImg());ls.set("stamps",st);drawS();toast(st.days.length>=N?"コンプリート！おめでとう⚡️":"スタンプゲット⚡️");{const r=$("#stampBtn").getBoundingClientRect();window.PIKAFX&&PIKAFX.burst(r.left+r.width/2,r.top,28)}}};
}
/* ===== LINKS ===== */
if($("#links")){
  $("#links").innerHTML=SITE.links.map(l=>`<a class="lk" href="${esc(l[2])}" target="_blank" rel="noopener"><b>${esc(l[0])}</b><span>${esc(l[1])}</span></a>`).join("");
  $("#jobForm").onsubmit=e=>{e.preventDefault();
    const kinds=[...document.querySelectorAll("#jobForm input[type=checkbox]:checked")].map(x=>x.value).join("・")||"未選択";
    const body=`【ご依頼の種類】${kinds}\n【お名前】${$("#jName").value}\n【ご連絡先】${$("#jContact").value}\n【ご依頼内容】\n${$("#jMsg").value}`;
    navigator.clipboard&&navigator.clipboard.writeText(body).catch(()=>{});
    toast("内容をコピーしました。XのDMに貼りつけて送ってください");
    setTimeout(()=>window.open(SITE.contactX,"_blank"),900)};
}
/* PWA */
/* ページ移動：カットイン演出（イラスト＋ページ名） */
(()=>{
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  const CI={"index.html":["art-goldfish","HOME","トップ"],"profile.html":["art-sunglass","PROFILE","プロフィール"],"schedule.html":["art-halloween","SCHEDULE","配信・ライブ予定"],"songs.html":["art-party","SONGS","歌える曲・リクエスト"],"media.html":["art-minecraft","MEDIA","動画・アーカイブ"],"voice.html":["art-neon","VOICE","ボイスサンプル"],"gallery.html":["art-rose","GALLERY","イラスト・写真"],"goods.html":["art-party","GOODS","グッズ"],"omikuji.html":["art-amongus","OMIKUJI","おみくじ・スタンプ"],"links.html":["art-fuwa","LINKS","リンク・ご依頼"],"message.html":["art-neon","MESSAGE","匿名メッセージ"]};
  const zig=(y,amp)=>{let p="M0 "+y;for(let x=22;x<=1000;x+=22){const sp=Math.random()<.12?amp*2.6:amp;p+=" L"+x+" "+(y+(Math.random()*2-1)*sp).toFixed(1)}return p};
  const bolt=(x,y,dir,len)=>{let p="M"+x+" "+y,cx=x,cy=y,n=5+Math.floor(Math.random()*4);for(let i=0;i<n;i++){cy+=dir*len/n;cx+=(Math.random()*2-1)*14;p+=" L"+cx.toFixed(1)+" "+cy.toFixed(1)}return p};
  const br=()=>{let s="";for(let i=0;i<9;i++){const up=i%2===0,x=60+Math.random()*880,len=45+Math.random()*75,y=up?9:191;s+=`<path class="eb${up?" u":" d"}" pathLength="100" style="animation-delay:${(Math.random()*.9).toFixed(2)}s;animation-duration:${(.55+Math.random()*.5).toFixed(2)}s" d="${bolt(x,y,up?-1:1,len)}"/>`}return s};
  const elec=()=>`<svg class="ci-el" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path class="e1" pathLength="1000" d="${zig(0,14)}"/><path class="e2" pathLength="1000" d="${zig(0,20)}"/><path class="e3" pathLength="1000" d="${zig(200,14)}"/><path class="e4" pathLength="1000" d="${zig(200,20)}"/></svg>`;
  /* 電流：canvasに毎回ギザギザを描き直す（フィルターを使わないので軽い） */
  const pikaBolt=d=>{const cv=d.querySelector(".ci-cv");if(!cv||!cv.getContext)return;
    const W=Math.max(320,innerWidth),H=160,r=Math.min(devicePixelRatio||1,2);cv.width=W*r;cv.height=H*r;
    const x=cv.getContext("2d");x.scale(r,r);x.lineJoin="round";x.lineCap="round";
    const line=(y0,amp,col,glow)=>{const pts=[];let px=0;while(px<=W+16){const sp=Math.random()<.14?amp*2.4:amp;pts.push([px,y0+(Math.random()*2-1)*sp]);px+=10+Math.random()*12}
      const path=()=>{x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]))};
      x.strokeStyle=glow;x.lineWidth=11;x.globalAlpha=.16;path();x.stroke();
      x.lineWidth=5;x.globalAlpha=.42;path();x.stroke();
      x.strokeStyle=col;x.lineWidth=2;x.globalAlpha=1;path();x.stroke();
      if(Math.random()<.5){const b=pts[Math.floor(Math.random()*(pts.length-4))+2],dir=Math.random()<.5?-1:1;x.beginPath();x.moveTo(b[0],b[1]);x.lineTo(b[0]+10,b[1]+dir*(14+Math.random()*16));x.lineTo(b[0]+22,b[1]+dir*(8+Math.random()*10));x.lineWidth=1.6;x.stroke()}};
    let last=0;const tick=t=>{if(!d.isConnected)return;requestAnimationFrame(tick);if(document.hidden||t-last<60)return;last=t;
      x.clearRect(0,0,W,H);x.save();x.translate(0,40);
      line(0,8,"#fff7e0","#f7dc7c");line(0,11,"#fff0b8","#f7dc7c");line(80,8,"#ffe9ee","#e8546b");line(80,11,"#ffd0da","#e8546b");x.restore();x.globalAlpha=1};
    requestAnimationFrame(tick)};
  const build=k=>{const c=CI[k];if(!c)return null;const d=document.createElement("div");d.id="cutin";
    d.innerHTML=`<div class="ci-band"><div class="ci-art"><img class="bg" src="${esc(artFor(k))}" alt=""><img class="fg" src="${esc(artFor(k))}" alt=""></div></div><div class="ci-band ci-bolts"><canvas class="ci-cv" aria-hidden="true"></canvas></div><div class="ci-label"><b>${c[1]}</b><span>${c[2]}</span></div><div class="ci-load"><i></i>Now Loading<em>…</em></div><div class="ci-lines"></div>`;pikaBolt(d);return d};
  const keep=[];let barOK=false;
  const pre=src=>new Promise(r=>{const i=new Image();keep.push(i);i.onload=i.onerror=()=>r();i.src=src;i.decode&&i.decode().then(r,r)});
  const barP=pre("img/counter-full.webp").then(()=>{barOK=true});
  /* 他のページを先に読み込んでおく（移動の待ち時間を減らす） */
  (window.requestIdleCallback||(f=>setTimeout(f,1500)))(()=>{try{Object.keys(CI).forEach(k=>{if(k===cur)return;const l=document.createElement("link");l.rel="prefetch";l.href=k;document.head.appendChild(l)})}catch(_){}});
  /* 演出に使う絵：管理画面で「演出に使う」にチェックした絵を、ページ順に割り当てる */
  const GIc=ls.get("pika_gimgs",{});
  const ciOn=p=>p.ci!==undefined?p.ci!==false:!/art-(jump|bear)\.webp$/.test(p.src||"");
  const pool=()=>(SITE.arts||[]).filter(ciOn).map(p=>p.img?(GIc[p.img]||""):(p.src||"")).filter(Boolean);
  const pick=k=>{const t=SITE.cutins&&SITE.cutins[k];if(!t)return "";const f=(SITE.arts||[]).filter(x=>(x.img||x.src)===t)[0];return f?(f.img?(GIc[f.img]||""):(f.src||"")):""};
  const artFor=k=>{const c=CI[k],def="img/"+c[0]+".webp",pl=pool();const pk=pick(k);if(pk)return pk;if(!pl.length||pl.indexOf(def)>=0)return def;return pl[Object.keys(CI).indexOf(k)%pl.length]};
  if((SITE.arts||[]).some(p=>p.img&&!GIc[p.img]))window.pikaRpc("pika_gimg_get").then(d=>{if(d){Object.assign(GIc,d);ls.set("pika_gimgs",d);Object.keys(CI).forEach(k=>pre(artFor(k)))}}).catch(()=>{});
  Object.keys(CI).forEach(k=>pre(artFor(k)));
  // 到着側：覆っている状態から抜ける
  let arrive=null;try{arrive=sessionStorage.getItem("cutin");sessionStorage.removeItem("cutin")}catch(e){}
  if(arrive&&!$("#opening")){const d=build(arrive);if(d){d.classList.add("hold");document.body.appendChild(d);requestAnimationFrame(()=>requestAnimationFrame(()=>{d.classList.remove("hold");d.classList.add("out");setTimeout(()=>d.remove(),700)}));setTimeout(()=>d.remove(),2500)}}
  // 出発側
  document.addEventListener("click",e=>{
    const l=e.target.closest&&e.target.closest("a[href]");
    if(!l||l.target==="_blank"||e.metaKey||e.ctrlKey||e.shiftKey)return;
    const h=l.getAttribute("href");if(!h||h[0]==="#"||/^(https?:|mailto:|tel:)/.test(h))return;
    const k=h.split("#")[0].split("?")[0];if(k===cur||!CI[k])return;
    e.preventDefault();e.stopImmediatePropagation();
    play(k,()=>{location.href=h});
  },true);
  function play(k,cb){
    try{sessionStorage.setItem("cutin",k)}catch(_){}
    const d=build(k);document.body.appendChild(d);
    const go=()=>{requestAnimationFrame(()=>d.classList.add("in"));window.PIKAFX&&PIKAFX.burst(innerWidth/2,innerHeight/2,8);setTimeout(cb,760);setTimeout(()=>d.remove(),4500)};
    barOK?go():Promise.race([barP,new Promise(r=>setTimeout(r,900))]).then(go);
  }
  /* 戻る・進むで復元されたとき、出発側の幕が残って止まらないように */
  addEventListener("pageshow",e=>{if(!e.persisted)return;document.querySelectorAll("#cutin").forEach(x=>x.remove());try{sessionStorage.removeItem("cutin")}catch(_){}});
  window.PIKACUT={play:(k,cb)=>CI[k]?play(k,cb):cb()};
})();
/* 戻るボタン（左下に常時表示・トップでは非表示） */
(()=>{
  if(cur==="index.html")return;
  const b=document.createElement("button");b.id="backBtn";b.type="button";b.setAttribute("aria-label","ホームに戻る");
  b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg><span>BACK</span>';
  b.onclick=()=>{const go=()=>{location.href="index.html"};window.PIKACUT?PIKACUT.play("index.html",go):go()};
  document.body.appendChild(b);
})();
/* 流れる英字帯（トップ） */
(()=>{
  if(cur!=="index.html")return;
  const hero=document.querySelector(".hero");if(!hero)return;
  const w=["STREAMER","SINGER","ACTOR","VOICE ACTOR"],one=w.map(x=>x+'<i>◆</i>').join(" ");
  hero.insertAdjacentHTML("afterend",`<div class="ticker" aria-hidden="true"><div>${(one+" ").repeat(6)}</div></div>`);
})();
/* ===== プロ仕様の仕上げ ===== */
(()=>{
  const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
  /* 準備完了（オープニングが閉じたら演出スタート） */
  const ready=()=>document.body.classList.add("ready");
  const op=$("#opening");if(op){new MutationObserver((m,ob)=>{if(!document.body.contains(op)||op.classList.contains("gone")){ready();ob.disconnect()}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});}else ready();
  /* スプリットテキスト：名前とキャッチコピーを1字ずつ */
  const split=(el,base)=>{let k=0;const walk=p=>[...p.childNodes].forEach(n=>{if(n.nodeType===3&&n.textContent.trim()){const f=document.createDocumentFragment();[...n.textContent].forEach(c=>{const s=document.createElement("span");s.className="sp";s.style.setProperty("--d",(base+k*.06).toFixed(2)+"s");s.textContent=c;k++;f.appendChild(s)});n.replaceWith(f)}else if(n.nodeType===1&&!n.classList.contains("sp")&&n.tagName!=="BR"){walk(n)}});walk(el);return base+k*.06};
  const hn=$("#h-name");if(hn&&!hn.querySelector(".sp")){hn.setAttribute("aria-label",hn.textContent);split(hn,.05)}
  const lead=document.querySelector(".hero .lead");if(lead&&lead.firstChild&&lead.firstChild.nodeType===3){split(lead,.5)}
  /* 読了バー */
  const bar=document.createElement("div");bar.id="progress";document.body.appendChild(bar);
  const upd=()=>{const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?Math.min(1,scrollY/h):0})`};
  addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);upd();
  /* スキップリンクとランドマーク */
  const mn=document.querySelector("main");if(mn&&!mn.id)mn.id="main";
  document.body.insertAdjacentHTML("afterbegin",'<div id="barbg" aria-hidden="true"></div>');
  document.body.insertAdjacentHTML("afterbegin",'<a class="skip" href="#main">本文へ移動</a>');
  const bg=$("#burger");if(bg){bg.setAttribute("aria-label","メニューを開く");bg.setAttribute("aria-controls","mmenu");bg.setAttribute("aria-expanded","false");bg.addEventListener("click",()=>{const o=bg.classList.contains("open");bg.setAttribute("aria-expanded",o);document.body.classList.toggle("menu-open",o)})}
  /* リクエストフォーム：未入力はシェイク */
  const rf=$("#reqForm");if(rf)rf.addEventListener("submit",e=>{const bad=[$("#rName"),$("#rSong")].filter(x=>x&&!x.value.trim());if(bad.length){e.preventDefault();e.stopImmediatePropagation();bad.forEach(x=>{x.classList.remove("shk");void x.offsetWidth;x.classList.add("shk")});bad[0].focus();toast("名前と曲名を入れてください")}},true);
  /* ギャラリー：サムネから拡大して開く（共有要素の拡大） */
  document.querySelectorAll("#ggrid img,#pgrid img").forEach(i=>{i.onclick=null;i.style.cursor="zoom-in";i.addEventListener("click",()=>{
    const o=document.createElement("div");o.className="lightbox";o.innerHTML=`<img src="${i.currentSrc||i.src}" alt="${esc(i.alt||"")}">`;document.body.appendChild(o);
    const im=o.firstChild,t=i.getBoundingClientRect();
    if(reduce){o.onclick=()=>o.remove();return}
    const fin=()=>{const f=im.getBoundingClientRect();return {dx:t.left+t.width/2-(f.left+f.width/2),dy:t.top+t.height/2-(f.top+f.height/2),s:Math.min(t.width/f.width,t.height/f.height)}};
    const go=()=>{const k=fin();im.style.transition="none";im.style.transform=`translate(${k.dx}px,${k.dy}px) scale(${k.s})`;o.style.opacity=0;
      requestAnimationFrame(()=>requestAnimationFrame(()=>{im.style.transition="transform .5s cubic-bezier(.2,.8,.2,1)";o.style.transition="opacity .4s";im.style.transform="none";o.style.opacity=1}))};
    im.complete?go():im.onload=go;
    o.onclick=()=>{const k=fin();im.style.transform=`translate(${k.dx}px,${k.dy}px) scale(${k.s})`;o.style.opacity=0;setTimeout(()=>o.remove(),450)};
  })});
})();
/* アクセシビリティ補正 */
(()=>{
  
  const rn=$("#rName");if(rn)rn.setAttribute("aria-label","お名前（ニックネーム）");
  const rm=$("#rMsg");if(rm)rm.setAttribute("aria-label","ひとこと（任意）");
  let seen2=false;document.querySelectorAll("h1,h2,h3").forEach(h=>{if(h.tagName==="H2")seen2=true;else if(h.tagName==="H3"&&!seen2)h.setAttribute("aria-level","2")});
  document.querySelectorAll("canvas").forEach(c=>c.setAttribute("aria-hidden","true"));
  const bb=document.getElementById("backBtn");
})();

/* お酒をあちこちに置く：瓶とグラスはペア。グラスは飲める／瓶は隣のグラスに注げる */
(()=>{
  const GM=[{ty:.516,by:.812},{ty:.372,by:.531},{ty:.222,by:.959}];
  const GK=[0,1,0,2,1,1,0,2,1];            // 瓶 → グラスの種類（タンブラー/ワイン/背高）
  const GH=[28,36,34];
  const LIQ=["#a05228","#ac2232","#c07028","#c8e2a8","#cdcd6c","#601a2a","#965e32","#3cac48","#d8d278"];
  const pair=(bi,bh,x)=>{const k=GK[bi],gh=Math.round(GH[k]*bh/52);
    return `<span class="pair" style="--x:${x}px"><img class="deco bt" data-i="${bi}" aria-hidden="true" alt="" src="img/bt-${bi}.webp" style="--h:${bh}px"><span class="gl" data-k="${k}" data-c="${bi}" data-lv="1" role="img" aria-label="グラス" style="--h:${gh}px"><img class="e" src="img/bx-${k}e.webp" alt=""><img class="f" src="img/gc-${k}-${bi}.webp" alt=""></span></span>`};
  const rel=e=>{if(getComputedStyle(e).position==="static")e.style.position="relative"};
  const top=(k,L)=>((GM[k].by-L*(GM[k].by-GM[k].ty))*100).toFixed(2)+"%";
  const setLv=(g,L)=>{g.dataset.lv=L;g.style.setProperty("--cl",top(+g.dataset.k,L))};
  const anim=(g,to,ms,tick,done)=>{const from=+g.dataset.lv,t0=performance.now();const st=n=>{const p=Math.min(1,(n-t0)/ms);setLv(g,from+(to-from)*p);tick&&tick(p);p<1?requestAnimationFrame(st):done&&done()};requestAnimationFrame(st)};
  const drink=g=>{if(g._b)return;g.classList.remove("hop");void g.offsetWidth;g.classList.add("hop");const L=+g.dataset.lv;if(L<=.03)return;anim(g,Math.max(0,L-.34),520)};
  window.PIKABAR={GM,GK,LIQ,top,setLv,anim};
  const CARD=[[1,50,14],[2,46,28],[4,54,12],[7,52,30],[5,48,16],[0,50,26],[8,50,14],[3,52,32],[6,50,18]];
  document.querySelectorAll(".card").forEach((c,i)=>{rel(c);const s=CARD[(i*2+cur.length)%9];c.insertAdjacentHTML("beforeend",pair(s[0],s[1],s[2]))});
  const f=document.querySelector("footer");
  if(f){rel(f);f.insertAdjacentHTML("beforeend",`<div class="fshelf">${[[1,56,0],[4,52,0],[2,50,0],[7,54,0]].map(s=>pair(s[0],s[1],s[2])).join("")}</div>`)}
  document.querySelectorAll(".gl").forEach(g=>setLv(g,1));
  const pour=b=>{if(b._busy)return;b._busy=true;
    const g=b.parentNode.querySelector(".gl"),host=b.closest("footer,.card"),br=b.getBoundingClientRect(),gr=g.getBoundingClientRect(),hr=host.getBoundingClientRect();
    const H=br.height,cx0=br.left+br.width/2,cy0=br.top+H/2,th=105*Math.PI/180;
    const tx=gr.left+gr.width/2,ty=gr.top-5;
    const dx=tx-(cx0+(H/2)*Math.sin(th)),dy=ty-(cy0-(H/2)*Math.cos(th));
    b.style.transformOrigin="50% 50%";b.style.zIndex=8;
    b.style.transition="transform .5s cubic-bezier(.3,.8,.3,1)";
    b.style.transform=`translate(${dx}px,${dy}px) rotate(105deg)`;
    const st=document.createElement("i");st.className="stream";st.style.background=LIQ[+b.dataset.i];
    st.style.left=(tx-hr.left-1.5)+"px";st.style.top=(ty-hr.top+2)+"px";st.style.height="0px";host.appendChild(st);
    setTimeout(()=>{g._b=1;
      anim(g,1,1100,()=>{const surf=gr.top+(parseFloat(g.style.getPropertyValue("--cl"))/100)*gr.height;st.style.height=Math.max(0,surf-ty-2)+"px"},()=>{
        st.style.opacity=0;g._b=0;b.style.transform="";
        setTimeout(()=>{st.remove();b.style.zIndex="";b.style.transition="";b.style.transformOrigin="";b._busy=false},560)});
    },480)};
  document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest(".pair .deco.bt,.pair .gl");if(!t)return;t.classList.contains("gl")?drink(t):pour(t)});
})();
if("serviceWorker" in navigator&&location.protocol.startsWith("http")){navigator.serviceWorker.register("sw.js").catch(()=>{})}
/* 管理画面から来たときだけ「管理にもどる」ボタンを出す */
(()=>{try{if(/[?&]admin=1/.test(location.search))sessionStorage.setItem("pika_from_admin","1");if(sessionStorage.getItem("pika_from_admin")!=="1")return;
  const a=document.createElement("a");a.href="admin.html";a.textContent="‹ 管理にもどる";
  a.style.cssText="position:fixed;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);z-index:99999;padding:11px 18px;border-radius:99px;background:#2f2a3a;color:#f7dc7c;border:1.5px solid #f7dc7c;font:700 14px 'Kaisei Decol',serif;text-decoration:none;box-shadow:0 4px 16px rgba(0,0,0,.5)";
  document.body.appendChild(a)}catch(_){}})();
/* 他のページの画像を、ひまな時間にあらかじめ読み込んでおく（ページ移行で画像が遅れないように） */
(()=>{if(!/^https?:/.test(location.protocol))return;const cn=navigator.connection||{};if(cn.saveData)return;
  const L=["bar-dim","art-amongus","art-fuwa","art-goldfish","art-halloween","art-minecraft","art-neon","art-party","art-rose","art-sunglass","counter-full","hero-full3","photo-1","photo-2","photo-3","counter","chibi-apple","mouse-sketch","hero-art","bt-0","bt-1","bt-2","bt-3","bt-4","bt-5","bt-6","bt-7","bt-8","bx-0","bx-1","bx-2","bt-9"].map(n=>"img/"+n+".webp");
  const go=()=>{let i=0;const next=()=>{if(i>=L.length)return;const im=new Image();im.decoding="async";im.onload=im.onerror=()=>setTimeout(next,60);im.src=L[i++]};next()};
  const idle=window.requestIdleCallback||(f=>setTimeout(f,1800));
  addEventListener("load",()=>idle(go,{timeout:4000}))})();

/* 画像が一時的に読み込めなかったとき、1回だけ読み直す（通信が混んだときの「？」表示を防ぐ） */
document.addEventListener("error",e=>{const t=e.target;if(!t||t.tagName!=="IMG"||t.dataset.rt)return;t.dataset.rt="1";const s=t.getAttribute("src");if(!s||s.startsWith("data:"))return;setTimeout(()=>{t.src=s+(s.includes("?")?"&":"?")+"r="+Date.now()},900)},true);
