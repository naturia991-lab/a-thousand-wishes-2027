(() => {
"use strict";
if (document.getElementById("siteHelpRoot")) return;
const faqs = [
{cat:"wishes",q:"What is A Thousand Wishes 2027?",a:"A shared New Year experience where people leave hopes for 2027. Each community wish becomes part of a growing sky of stars."},
{cat:"wishes",q:"How do I leave a wish?",a:"Choose “Make a Wish”, write your message and optionally add your name, then tap “Release My Wish”. You can send a community wish without creating an account."},
{cat:"wishes",q:"Can I change or delete a wish after sending it?",a:"Please review your message before submitting. The site does not currently provide a self-service edit or delete option after a wish has been received."},
{cat:"explore",q:"How do I explore the stars?",a:"Open “Explore the Stars”. Drag to move around the sky, pinch to zoom on a phone or use the + and − controls. Tap a star to open its wish when the New Year reveal is available."},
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
const style=document.createElement("style");
style.textContent = ".site-help-trigger{display:inline-grid;place-items:center;width:36px;height:36px;flex:0 0 36px;padding:0;margin:0 0 0 12px;border:1px solid rgba(224,199,145,.62);border-radius:50%;background:rgba(13,18,42,.78);color:#f3dfb0;font:600 18px/1 Arial,sans-serif;letter-spacing:0;box-shadow:0 0 16px rgba(217,189,130,.13);cursor:pointer;z-index:20}.site-help-trigger:focus-visible,.site-help-tab:focus-visible,.site-help-question:focus-visible,.site-help-close:focus-visible{outline:2px solid #f4d58b;outline-offset:3px}#siteHelpRoot{position:fixed;inset:0;z-index:20000;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,5,18,0);opacity:0;visibility:hidden;pointer-events:none;transition:opacity .24s ease,background .24s ease,visibility .24s}#siteHelpRoot.is-open{opacity:1;visibility:visible;pointer-events:auto;background:rgba(2,5,18,.68);backdrop-filter:blur(5px)}.site-help-sheet{position:relative;width:100%;max-width:760px;max-height:min(88dvh,850px);overflow:hidden;display:flex;flex-direction:column;padding:12px 22px max(20px,env(safe-area-inset-bottom));border:1px solid rgba(224,199,145,.45);border-bottom:0;border-radius:28px 28px 0 0;background:radial-gradient(ellipse at 12% 0%,rgba(103,73,167,.23),transparent 38%),radial-gradient(ellipse at 92% 12%,rgba(35,87,151,.17),transparent 40%),linear-gradient(160deg,#171b36 0%,#0d142b 58%,#10132b 100%);box-shadow:0 -18px 70px rgba(0,0,0,.48),0 0 35px rgba(217,189,130,.1);color:#f5eddd;transform:translateY(35px);transition:transform .3s cubic-bezier(.2,.8,.2,1)}#siteHelpRoot.is-open .site-help-sheet{transform:translateY(0)}.site-help-handle{width:46px;height:5px;flex:0 0 auto;margin:0 auto 20px;border-radius:10px;background:rgba(223,222,232,.36)}.site-help-heading{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:3px}.site-help-heading h2{margin:0;color:#f4e6c6;font:400 clamp(30px,7vw,39px)/1.05 'Cormorant Garamond',Georgia,serif}.site-help-subtitle{margin:5px 0 18px;color:#b9b9cc;font:14px/1.5 Arial,sans-serif}.site-help-close{width:38px;height:38px;flex:0 0 38px;border:1px solid rgba(218,199,157,.28);border-radius:50%;background:rgba(255,255,255,.045);color:#f2dfb5;font:28px/1 Arial,sans-serif;cursor:pointer}.site-help-tabs{display:flex!important;flex-flow:row nowrap!important;align-items:stretch;gap:8px;width:100%;box-sizing:border-box;padding:0 0 15px;margin:0 0 4px;border-bottom:1px solid rgba(218,211,196,.17);overflow-x:auto!important;overflow-y:hidden!important;overscroll-behavior-x:contain;scrollbar-width:none;-webkit-overflow-scrolling:touch}.site-help-tabs::-webkit-scrollbar{display:none}.site-help-tabs>.site-help-tab{display:block!important;flex:0 0 auto!important;width:auto!important;min-width:96px!important;max-width:none!important;box-sizing:border-box;padding:10px 18px;border:1px solid rgba(221,216,204,.2);border-radius:999px;background:rgba(255,255,255,.025);color:#d1ccda;font:600 11px/1.2 Arial,sans-serif;letter-spacing:0;white-space:nowrap;text-align:center;cursor:pointer}.site-help-tab[aria-selected=true]{border-color:#e6cd96;background:linear-gradient(120deg,#d8bd83,#f1dfb5);color:#1a1a2b;box-shadow:0 3px 15px rgba(217,189,130,.15)}.site-help-list{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:0 16px 10px 2px;scrollbar-width:thin;scrollbar-color:rgba(220,199,151,.38) transparent}.site-help-item{border-bottom:1px solid rgba(218,211,196,.16)}.site-help-question{box-sizing:border-box;width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:17px 8px 17px 0;border:0;background:transparent;color:#f1eddf;text-align:left;font:600 15px/1.4 Arial,sans-serif;cursor:pointer}.site-help-question span:first-child{flex:1;min-width:0}.site-help-chevron{flex:0 0 20px;margin-left:8px;text-align:center;color:#b9b9c7;font:22px/1 Arial,sans-serif;transition:transform .2s}.site-help-question[aria-expanded=true] .site-help-chevron{transform:rotate(180deg)}.site-help-answer{padding:0 24px 17px 0;color:#c5c4d2;font:14px/1.65 Arial,sans-serif}.site-help-answer[hidden]{display:none}.site-help-footer{padding-top:12px;color:#9e9caf;text-align:center;font:11px/1.6 Arial,sans-serif}@media(min-width:700px){#siteHelpRoot{align-items:center;padding:24px}.site-help-sheet{border:1px solid rgba(224,199,145,.45);border-radius:26px;max-height:min(82vh,780px);padding:18px 30px 24px}.site-help-handle{margin-bottom:18px}.site-help-tabs>.site-help-tab{font-size:12px;padding:10px 20px}}@media(prefers-reduced-motion:reduce){#siteHelpRoot,.site-help-sheet,.site-help-chevron{transition:none}}";
style.textContent += "#siteHelpRoot .site-help-tabs{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;justify-content:flex-start!important;align-items:center!important;width:100%!important;min-width:0!important;overflow-x:auto!important;overflow-y:hidden!important;white-space:nowrap!important}#siteHelpRoot .site-help-tabs>.site-help-tab{display:block!important;flex:0 0 auto!important;width:auto!important;min-width:96px!important;max-width:none!important;white-space:nowrap!important}";
document.head.appendChild(style);
const root=document.createElement("div");
root.id="siteHelpRoot";
root.innerHTML='<section class="site-help-sheet" role="dialog" aria-modal="true" aria-labelledby="siteHelpTitle" aria-describedby="siteHelpSubtitle"><div class="site-help-handle" aria-hidden="true"></div><div class="site-help-heading"><h2 id="siteHelpTitle">How it works</h2><button class="site-help-close" type="button" aria-label="Close help">×</button></div><p class="site-help-subtitle" id="siteHelpSubtitle">A little guidance for your journey through the stars.</p><div class="site-help-tabs" role="tablist" aria-label="Help topics"><button class="site-help-tab" type="button" role="tab" data-cat="all" aria-selected="true">All</button><button class="site-help-tab" type="button" role="tab" data-cat="wishes" aria-selected="false">Wishes</button><button class="site-help-tab" type="button" role="tab" data-cat="explore" aria-selected="false">Explore</button><button class="site-help-tab" type="button" role="tab" data-cat="universe" aria-selected="false">My Universe</button><button class="site-help-tab" type="button" role="tab" data-cat="privacy" aria-selected="false">Privacy</button></div><div class="site-help-list" id="siteHelpList"></div><div class="site-help-footer">✦ Every star holds a wish. Every wish begins a new story. ✦</div></section>';
document.body.appendChild(root);
const list=root.querySelector("#siteHelpList");
const closeButton=root.querySelector(".site-help-close");
let activeCategory="all";
let previouslyFocused=null;
function render(){
 const filtered=activeCategory==="all"?faqs:faqs.filter(item=>item.cat===activeCategory);
 list.innerHTML=filtered.map((item,index)=>'<div class="site-help-item"><button class="site-help-question" type="button" aria-expanded="'+(index===0?"true":"false")+'" aria-controls="siteHelpAnswer'+index+'"><span>'+item.q+'</span><span class="site-help-chevron" aria-hidden="true">⌄</span></button><div class="site-help-answer" id="siteHelpAnswer'+index+'" '+(index===0?"":"hidden")+'>'+item.a+'</div></div>').join("");
}
function openHelp(){
 previouslyFocused=document.activeElement;
 root.classList.add("is-open");
 document.body.style.overflow="hidden";
 closeButton.focus();
}
function closeHelp(){
 root.classList.remove("is-open");
 document.body.style.overflow="";
 if(previouslyFocused&&previouslyFocused.focus)previouslyFocused.focus();
}
const trigger=document.createElement("button");
trigger.type="button";
trigger.className="site-help-trigger";
trigger.setAttribute("aria-label","Open help and frequently asked questions");
trigger.title="Help";
trigger.textContent="?";
const nav=document.querySelector("body > main > nav");
if(nav){nav.appendChild(trigger);nav.style.gap="10px";nav.style.paddingRight="7%";}
else{trigger.style.position="fixed";trigger.style.top="17px";trigger.style.right="17px";trigger.style.zIndex="100";document.body.appendChild(trigger);}
trigger.addEventListener("click",openHelp);
closeButton.addEventListener("click",closeHelp);
root.addEventListener("click",event=>{if(event.target===root)closeHelp();});
root.querySelector(".site-help-tabs").addEventListener("click",event=>{
 const tab=event.target.closest(".site-help-tab");
 if(!tab)return;
 activeCategory=tab.dataset.cat;
 root.querySelectorAll(".site-help-tab").forEach(button=>button.setAttribute("aria-selected",String(button===tab)));
 render();
});
list.addEventListener("click",event=>{
 const question=event.target.closest(".site-help-question");
 if(!question)return;
 const answer=question.nextElementSibling;
 const expanded=question.getAttribute("aria-expanded")==="true";
 question.setAttribute("aria-expanded",String(!expanded));
 answer.hidden=expanded;
});
document.addEventListener("keydown",event=>{
 if(root.classList.contains("is-open")&&event.key==="Escape")closeHelp();
});
render();
})();