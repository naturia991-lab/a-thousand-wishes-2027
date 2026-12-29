(() => {
"use strict";
if (document.getElementById("athwHelpV2")) return;

const faqs = [
{cat:"wishes",q:"What is A Thousand Wishes 2027?",a:"A shared New Year experience where people leave hopes for 2027. Each community wish becomes part of a growing sky of stars."},
{cat:"wishes",q:"How do I leave a wish?",a:"Choose “Make a Community Wish”, write your message and optionally add your name, then tap “Release My Wish”. You can send a community wish without creating an account."},
{cat:"wishes",q:"Can I change or delete a wish after sending it?",a:"Please review your message before submitting. The site does not currently provide a self-service edit or delete option after a wish has been received."},
{cat:"explore",q:"How do I visit the Community Universe?",a:"Open “Community Universe”. Drag to move around the sky, pinch to zoom on a phone or use the + and − controls. Tap a star to open its wish when the New Year reveal is available."},
{cat:"explore",q:"What does “Discover a Random Wish” do?",a:"It selects a community wish for you to discover, giving you a chance to read a message without searching for a particular star. Wish messages remain hidden until the reveal."},
{cat:"explore",q:"What is the Community Challenge counter?",a:"It shows the number of visitor wishes received and progress toward the next community milestone. It updates as new wishes are added."},
{cat:"universe",q:"What is a Personal Universe?",a:"It is your own little space among the stars where friends and family can leave wishes for you. It is separate from the public community sky."},
{cat:"universe",q:"How do I share my Personal Universe?",a:"Create your universe and use its share link to invite friends and family. Keep your private owner link safe and do not share it publicly."},
{cat:"universe",q:"I cannot open a shared universe. What should I do?",a:"Check that the complete link was copied, including everything after the question mark. Refresh the page and try again. If it still fails, ask the owner to send the link again."},
{cat:"privacy",q:"Who can read the wishes?",a:"Wish names and messages are kept hidden before the New Year reveal. Public community wishes become discoverable when the universe opens. Personal Universe wishes are shown within their respective universe."},
{cat:"privacy",q:"When will the wishes be revealed?",a:"The reveal is scheduled for 1 January 2027, Sri Lanka time. Until then, the site protects the names and messages behind the stars."},
{cat:"privacy",q:"Do I need an account or have to pay?",a:"You do not need to create an account to leave a community wish. The website is designed to be used directly in your browser."},
{cat:"privacy",q:"A page or submission is not working. What can I try?",a:"Check your internet connection, refresh the page and try once more. For a wish submission, make sure the message is not empty and stays within the displayed length limit."}
];

const css = `
#athwHelpV2{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,5,18,.0);opacity:0;visibility:hidden;pointer-events:none;transition:opacity .2s ease,background .2s ease}
#athwHelpV2.athw-open{opacity:1;visibility:visible;pointer-events:auto;background:rgba(2,5,18,.7);backdrop-filter:blur(5px)}
#athwHelpV2 .athw-sheet{box-sizing:border-box;width:100%;max-width:760px;max-height:88dvh;display:flex;flex-direction:column;overflow:hidden;padding:12px 22px max(20px,env(safe-area-inset-bottom));border:1px solid rgba(224,199,145,.45);border-bottom:0;border-radius:28px 28px 0 0;background:radial-gradient(ellipse at 12% 0%,rgba(103,73,167,.23),transparent 38%),linear-gradient(160deg,#171b36,#0d142b 65%,#10132b);box-shadow:0 -18px 70px rgba(0,0,0,.48);color:#f5eddd;transform:translateY(24px);transition:transform .25s ease}
#athwHelpV2.athw-open .athw-sheet{transform:translateY(0)}
#athwHelpV2 .athw-handle{width:46px;height:5px;flex:none;margin:0 auto 20px;border-radius:10px;background:rgba(223,222,232,.36)}
#athwHelpV2 .athw-heading{display:flex;align-items:center;justify-content:space-between;gap:14px}
#athwHelpV2 .athw-heading h2{margin:0;color:#f4e6c6;font:400 clamp(30px,7vw,39px)/1.05 'Cormorant Garamond',Georgia,serif}
#athwHelpV2 .athw-subtitle{margin:8px 0 18px;color:#b9b9cc;font:14px/1.5 Arial,sans-serif}
#athwHelpV2 .athw-close{box-sizing:border-box;width:44px;height:44px;min-width:44px;max-width:44px;flex:0 0 44px;display:flex;align-items:center;justify-content:center;padding:0!important;margin:0!important;border:1px solid rgba(218,199,157,.3);border-radius:50%;background:rgba(255,255,255,.045);color:#f2dfb5;font:26px/1 Arial,sans-serif;line-height:1;cursor:pointer}
#athwHelpV2 .athw-tabs{display:block!important;box-sizing:border-box;width:100%;min-width:0;flex:none;margin:0 0 5px;padding:0 0 14px;border-bottom:1px solid rgba(218,211,196,.17);overflow-x:auto!important;overflow-y:hidden!important;white-space:nowrap!important;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none}
#athwHelpV2 .athw-tabs::-webkit-scrollbar{display:none}
#athwHelpV2 .athw-tab{display:inline-flex!important;vertical-align:top;align-items:center;justify-content:center;box-sizing:border-box;width:auto!important;min-width:96px;max-width:none;flex:none!important;margin:0 8px 0 0;padding:13px 18px;border:1px solid rgba(221,216,204,.2);border-radius:999px;background:rgba(255,255,255,.025);color:#d1ccda;font:600 13px/1.2 Arial,sans-serif;letter-spacing:0;white-space:nowrap!important;text-align:center;cursor:pointer}
#athwHelpV2 .athw-tab[aria-selected=true]{border-color:#e6cd96;background:linear-gradient(120deg,#d8bd83,#f1dfb5);color:#1a1a2b}
#athwHelpV2 .athw-list{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:0 14px 10px 2px;scrollbar-width:thin;scrollbar-color:rgba(220,199,151,.38) transparent}
#athwHelpV2 .athw-item{border-bottom:1px solid rgba(218,211,196,.16)}
#athwHelpV2 .athw-question{box-sizing:border-box;width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:17px 8px 17px 0;border:0;background:transparent;color:#f1eddf;text-align:left;font:600 15px/1.4 Arial,sans-serif;cursor:pointer}
#athwHelpV2 .athw-question span:first-child{flex:1;min-width:0}
#athwHelpV2 .athw-chevron{flex:none;width:9px;height:9px;margin:0 8px 4px 8px;border-right:2px solid #c9c8d5;border-bottom:2px solid #c9c8d5;transform:rotate(45deg);transition:transform .22s ease,border-color .22s ease}#athwHelpV2 .athw-question[aria-expanded="true"] .athw-chevron{transform:rotate(225deg);border-color:#f1d99f}
#athwHelpV2 .athw-answer{padding:0 24px 17px 0;color:#c5c4d2;font:14px/1.65 Arial,sans-serif;text-align:left}
#athwHelpV2 .athw-answer[hidden]{display:none}
#athwHelpV2 .athw-footer{padding-top:12px;color:#9e9caf;text-align:center;font:11px/1.6 Arial,sans-serif}
#athwHelpV2 button:focus-visible{outline:2px solid #f4d58b;outline-offset:3px}
@media(min-width:700px){#athwHelpV2{align-items:center;padding:24px}#athwHelpV2 .athw-sheet{border:1px solid rgba(224,199,145,.45);border-radius:26px;max-height:82vh;padding:18px 30px 24px}}
@media(prefers-reduced-motion:reduce){#athwHelpV2,#athwHelpV2 .athw-sheet{transition:none}}
`;
const style=document.createElement("style");style.id="athwHelpV2Styles";style.textContent=css;document.head.appendChild(style);

const root=document.createElement("div");root.id="athwHelpV2";
const sheet=document.createElement("section");sheet.className="athw-sheet";sheet.setAttribute("role","dialog");sheet.setAttribute("aria-modal","true");sheet.setAttribute("aria-labelledby","athwHelpTitle");
sheet.innerHTML='<div class="athw-handle" aria-hidden="true"></div><div class="athw-heading"><h2 id="athwHelpTitle">How it works</h2><button class="athw-close" type="button" aria-label="Close help">×</button></div><p class="athw-subtitle">A little guidance for your journey through the stars.</p><div class="athw-tabs" role="tablist" aria-label="Help topics"><button class="athw-tab" type="button" role="tab" data-cat="all" aria-selected="true">All</button><button class="athw-tab" type="button" role="tab" data-cat="wishes" aria-selected="false">Wishes</button><button class="athw-tab" type="button" role="tab" data-cat="explore" aria-selected="false">Community Universe</button><button class="athw-tab" type="button" role="tab" data-cat="universe" aria-selected="false">My Universe</button><button class="athw-tab" type="button" role="tab" data-cat="privacy" aria-selected="false">Privacy</button></div><div class="athw-list"></div><div class="athw-footer">✦ Every star holds a wish. Every wish begins a new story. ✦<div style="display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin-top:10px;"><a href="privacy.html" style="color:#e6d4aa;text-decoration:underline;text-underline-offset:3px;">Privacy Policy</a><a href="guidelines.html" style="color:#e6d4aa;text-decoration:underline;text-underline-offset:3px;">Content Guidelines</a></div></div>';
root.appendChild(sheet);document.body.appendChild(root);
const list=sheet.querySelector(".athw-list"),tabs=sheet.querySelector(".athw-tabs"),close=sheet.querySelector(".athw-close");
let category="all",lastFocus=null;
function render(){
 list.replaceChildren();
 faqs.filter(f=>category==="all"||f.cat===category).forEach((f,i)=>{
  const item=document.createElement("div");item.className="athw-item";
  const q=document.createElement("button");q.className="athw-question";q.type="button";q.setAttribute("aria-expanded",i===0?"true":"false");
  const label=document.createElement("span");label.textContent=f.q;
  const arrow=document.createElement("span");arrow.className="athw-chevron";arrow.setAttribute("aria-hidden","true");arrow.textContent="";
  q.append(label,arrow);
  const a=document.createElement("div");a.className="athw-answer";a.textContent=f.a;a.hidden=i!==0;
  q.addEventListener("click",()=>{const expanded=q.getAttribute("aria-expanded")==="true";q.setAttribute("aria-expanded",String(!expanded));a.hidden=expanded;});
  item.append(q,a);list.appendChild(item);
 });
}
function open(){lastFocus=document.activeElement;root.classList.add("athw-open");document.body.style.overflow="hidden";close.focus();}
function shut(){root.classList.remove("athw-open");document.body.style.overflow="";if(lastFocus&&lastFocus.focus)lastFocus.focus();}
tabs.addEventListener("click",e=>{const tab=e.target.closest(".athw-tab");if(!tab)return;category=tab.dataset.cat;tabs.querySelectorAll(".athw-tab").forEach(t=>t.setAttribute("aria-selected",String(t===tab)));render();});
close.addEventListener("click",shut);root.addEventListener("click",e=>{if(e.target===root)shut();});
document.addEventListener("keydown",e=>{if(root.classList.contains("athw-open")&&e.key==="Escape")shut();});
const trigger=document.createElement("button");trigger.type="button";trigger.className="athw-help-trigger";trigger.textContent="?";trigger.setAttribute("aria-label","Open help and frequently asked questions");trigger.title="Help";
trigger.style.cssText="display:inline-grid;place-items:center;width:30px;height:30px;flex:0 0 30px;padding:0;margin:0;border:1px solid rgba(224,199,145,.62);border-radius:50%;background:rgba(13,18,42,.78);color:#f3dfb0;font:600 17px/1 Arial,sans-serif;cursor:pointer;z-index:20";
const nav=document.querySelector("main nav, body > nav");
const indicatorGroup=document.createElement("div");
indicatorGroup.id="athwIndicatorGroup";
indicatorGroup.style.cssText="display:flex;align-items:center;gap:8px;flex:0 0 auto;margin-left:auto";
if(nav){
 nav.appendChild(indicatorGroup);
 indicatorGroup.appendChild(trigger);
 nav.style.display="flex";
 nav.style.alignItems="center";
 nav.style.gap="0";
 nav.style.boxSizing="border-box";
 nav.style.width="100%";
 nav.style.padding="18px 4%";
 nav.style.paddingRight="5%";
}else{
 trigger.style.position="fixed";
 trigger.style.top="17px";
 trigger.style.right="17px";
 trigger.style.zIndex="100";
 document.body.appendChild(trigger);
}
trigger.addEventListener("click",open);

// The sound toggle belongs on the homepage, immediately after Help.
const isHome = location.pathname.endsWith("/") || /\/index\.html$/i.test(location.pathname);
if(isHome){
 const mute=document.createElement("button");
 mute.type="button";
 mute.className="athw-mute-trigger";
 mute.setAttribute("aria-label","Mute sound effects");
 mute.title="Mute sound effects";
 mute.style.cssText="display:inline-grid;place-items:center;width:30px;height:30px;flex:0 0 30px;padding:0;margin:0;border:1px solid rgba(224,199,145,.62);border-radius:50%;background:rgba(13,18,42,.78);color:#f3dfb0;cursor:pointer;z-index:20";
 const iconOn='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
 const iconOff='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6m0-6-5 6"/></svg>';
 let muted=false;
 try{muted=localStorage.getItem("athw_muted")==="true";}catch(error){}
 function updateMute(){
  mute.innerHTML=muted?iconOff:iconOn;
  mute.setAttribute("aria-label",muted?"Unmute sound effects":"Mute sound effects");
  mute.title=muted?"Unmute sound effects":"Mute sound effects";
  try{localStorage.setItem("athw_muted",String(muted));}catch(error){}
  window.dispatchEvent(new CustomEvent("athw:mute-change",{detail:{muted}}));
 }
 mute.addEventListener("click",function(){muted=!muted;updateMute();});
 if(nav) indicatorGroup.appendChild(mute);
 else{mute.style.position="fixed";mute.style.top="17px";mute.style.right="57px";mute.style.zIndex="100";document.body.appendChild(mute);}
 updateMute();
}
render();
})();