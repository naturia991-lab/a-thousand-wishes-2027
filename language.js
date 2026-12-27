(() => {
"use strict";
const LANGS = {
en: {
  "Select language":"Select language","English":"English","Português":"Português","Español":"Español",
  "A new year · A new beginning":"A new year · A new beginning",
  "Every star holds a wish. Every wish begins a new story. Let us fill the sky together.":"Every star holds a wish. Every wish begins a new story. Let us fill the sky together.",
  "✦ COUNTDOWN TO 2027 ✦":"✦ COUNTDOWN TO 2027 ✦","Days":"Days","Hours":"Hours","Minutes":"Minutes","Seconds":"Seconds",
  "HAPPY NEW YEAR":"HAPPY NEW YEAR","One universe of wishes. Thousands of beautiful beginnings. Let your dreams find their stars.":"One universe of wishes. Thousands of beautiful beginnings. Let your dreams find their stars.",
  "ENTER THE UNIVERSE ✦":"ENTER THE UNIVERSE ✦","READ THE FOUNDER'S WISH ✦":"READ THE FOUNDER'S WISH ✦",
  "If you love this idea, leave a little heart for the creator.":"If you love this idea, leave a little heart for the creator.",
  "A Wish from the Founder":"A Wish from the Founder","A PERSONAL NOTE":"A PERSONAL NOTE",
  "To everyone who has found their way to this little universe,":"To everyone who has found their way to this little universe,",
  "With hope and warm wishes,":"With hope and warm wishes,","The Founder":"The Founder",
  "Explore the Stars":"Explore the Stars","EVERY STAR HOLDS A WISH":"EVERY STAR HOLDS A WISH",
  "Pinch to zoom · Drag to explore · Tap a star":"Pinch to zoom · Drag to explore · Tap a star",
  "A COMMUNITY OF DREAMERS":"A COMMUNITY OF DREAMERS","The Community Challenge":"The Community Challenge",
  "VISITOR WISHES":"VISITOR WISHES","START":"START","← Home":"← Home",
  "Your Universe":"Your Universe","Every wish is a star. Every star tells a story.":"Every wish is a star. Every star tells a story.",
  "Begin Your Universe":"Begin Your Universe","Somewhere among the stars, a universe is waiting for you.":"Somewhere among the stars, a universe is waiting for you.",
  "What should we call your universe?":"What should we call your universe?","Create My Universe ✨":"Create My Universe ✨",
  "Your Universe Is Born":"Your Universe Is Born","Your little universe is ready. Invite your friends to fill it with wishes.":"Your little universe is ready. Invite your friends to fill it with wishes.",
  "YOUR SHARING LINK":"YOUR SHARING LINK","Copy Sharing Link":"Copy Sharing Link","Share Your Universe ✨":"Share Your Universe ✨",
  "Create a beautiful invitation for your friends.":"Create a beautiful invitation for your friends.",
  "A Wish From Your Universe":"A Wish From Your Universe","Send a Little Light ❤️":"Send a Little Light ❤️",
  "Discover Next Star ✨":"Discover Next Star ✨","Return to the Stars":"Return to the Stars",
  "✨ MAIN UNIVERSE":"✨ MAIN UNIVERSE","EXPLORE PUBLIC STARS ✦":"EXPLORE PUBLIC STARS ✦",
  "Make a Wish":"Make a Wish","Leave a little hope in the universe. Your wish will become a star.":"Leave a little hope in the universe. Your wish will become a star.",
  "Your name (optional)":"Your name (optional)","Write your wish for 2027...":"Write your wish for 2027...",
  "RELEASE MY WISH ✦":"RELEASE MY WISH ✦","Your wish will be kept private until the New Year reveal.":"Your wish will be kept private until the New Year reveal.",
  "Your wish is safe":"Your wish is safe","A little light has been added to the universe.":"A little light has been added to the universe.",
  "Your wish has been received. It will join the stars when the universe opens.":"Your wish has been received. It will join the stars when the universe opens.",
  "See you on 1 January 2027 ✨":"See you on 1 January 2027 ✨","← BACK TO THE STARS":"← BACK TO THE STARS",
  "Help & Frequently Asked Questions":"Help & Frequently Asked Questions",
  "A little guide to help you find your way through the universe of wishes.":"A little guide to help you find your way through the universe of wishes.",
  "How A Thousand Wishes works":"How A Thousand Wishes works","Create a wish":"Create a wish",
  "Explore the stars":"Explore the stars","Create your personal universe":"Create your personal universe",
  "Privacy and the New Year reveal":"Privacy and the New Year reveal"
},
pt: {
  "Select language":"Selecionar idioma","English":"Inglês","Português":"Português","Español":"Espanhol",
  "A new year · A new beginning":"Um novo ano · Um novo começo",
  "Every star holds a wish. Every wish begins a new story. Let us fill the sky together.":"Cada estrela guarda um desejo. Cada desejo inicia uma nova história. Vamos iluminar o céu juntos.",
  "✦ COUNTDOWN TO 2027 ✦":"✦ CONTAGEM REGRESSIVA PARA 2027 ✦","Days":"Dias","Hours":"Horas","Minutes":"Minutos","Seconds":"Segundos",
  "HAPPY NEW YEAR":"FELIZ ANO NOVO","One universe of wishes. Thousands of beautiful beginnings. Let your dreams find their stars.":"Um universo de desejos. Milhares de belos começos. Que seus sonhos encontrem suas estrelas.",
  "ENTER THE UNIVERSE ✦":"ENTRAR NO UNIVERSO ✦","READ THE FOUNDER'S WISH ✦":"LEIA O DESEJO DO CRIADOR ✦",
  "If you love this idea, leave a little heart for the creator.":"Se você gostou desta ideia, deixe um coração para quem a criou.",
  "A Wish from the Founder":"Um desejo do criador","A PERSONAL NOTE":"UMA MENSAGEM PESSOAL",
  "With hope and warm wishes,":"Com esperança e votos de carinho,","The Founder":"O Criador",
  "Explore the Stars":"Explore as estrelas","EVERY STAR HOLDS A WISH":"CADA ESTRELA GUARDA UM DESEJO",
  "Pinch to zoom · Drag to explore · Tap a star":"Aproxime com dois dedos · Arraste para explorar · Toque numa estrela",
  "A COMMUNITY OF DREAMERS":"UMA COMUNIDADE DE SONHADORES","The Community Challenge":"O desafio da comunidade",
  "VISITOR WISHES":"DESEJOS DOS VISITANTES","START":"INÍCIO","← Home":"← Início",
  "Your Universe":"Seu universo","Every wish is a star. Every star tells a story.":"Cada desejo é uma estrela. Cada estrela conta uma história.",
  "Begin Your Universe":"Comece seu universo","Somewhere among the stars, a universe is waiting for you.":"Em algum lugar entre as estrelas, um universo espera por você.",
  "What should we call your universe?":"Que nome devemos dar ao seu universo?","Create My Universe ✨":"Criar meu universo ✨",
  "Your Universe Is Born":"Seu universo nasceu","Your little universe is ready. Invite your friends to fill it with wishes.":"Seu pequeno universo está pronto. Convide seus amigos para preenchê-lo com desejos.",
  "YOUR SHARING LINK":"SEU LINK DE COMPARTILHAMENTO","Copy Sharing Link":"Copiar link de compartilhamento","Share Your Universe ✨":"Compartilhe seu universo ✨",
  "Create a beautiful invitation for your friends.":"Crie um lindo convite para seus amigos.",
  "A Wish From Your Universe":"Um desejo do seu universo","Send a Little Light ❤️":"Envie uma pequena luz ❤️",
  "Discover Next Star ✨":"Descubra a próxima estrela ✨","Return to the Stars":"Voltar às estrelas",
  "✨ MAIN UNIVERSE":"✨ UNIVERSO PRINCIPAL","EXPLORE PUBLIC STARS ✦":"EXPLORAR ESTRELAS PÚBLICAS ✦",
  "Make a Wish":"Faça um desejo","Leave a little hope in the universe. Your wish will become a star.":"Deixe um pouco de esperança no universo. Seu desejo se tornará uma estrela.",
  "Your name (optional)":"Seu nome (opcional)","Write your wish for 2027...":"Escreva seu desejo para 2027...",
  "RELEASE MY WISH ✦":"ENVIAR MEU DESEJO ✦","Your wish will be kept private until the New Year reveal.":"Seu desejo permanecerá privado até a revelação do Ano Novo.",
  "Your wish is safe":"Seu desejo está guardado","A little light has been added to the universe.":"Uma pequena luz foi acrescentada ao universo.",
  "Your wish has been received. It will join the stars when the universe opens.":"Seu desejo foi recebido. Ele se juntará às estrelas quando o universo se abrir.",
  "See you on 1 January 2027 ✨":"Até 1º de janeiro de 2027 ✨","← BACK TO THE STARS":"← VOLTAR ÀS ESTRELAS",
  "Help & Frequently Asked Questions":"Ajuda e perguntas frequentes",
  "A little guide to help you find your way through the universe of wishes.":"Um pequeno guia para ajudar você a explorar o universo dos desejos.",
  "How A Thousand Wishes works":"Como funciona o A Thousand Wishes","Create a wish":"Faça um desejo",
  "Explore the stars":"Explore as estrelas","Create your personal universe":"Crie seu universo pessoal",
  "Privacy and the New Year reveal":"Privacidade e a revelação do Ano Novo"
},
es: {
  "Select language":"Seleccionar idioma","English":"Inglés","Português":"Portugués","Español":"Español",
  "A new year · A new beginning":"Un año nuevo · Un nuevo comienzo",
  "Every star holds a wish. Every wish begins a new story. Let us fill the sky together.":"Cada estrella guarda un deseo. Cada deseo comienza una nueva historia. Llenemos el cielo juntos.",
  "✦ COUNTDOWN TO 2027 ✦":"✦ CUENTA REGRESIVA PARA 2027 ✦","Days":"Días","Hours":"Horas","Minutes":"Minutos","Seconds":"Segundos",
  "HAPPY NEW YEAR":"FELIZ AÑO NUEVO","One universe of wishes. Thousands of beautiful beginnings. Let your dreams find their stars.":"Un universo de deseos. Miles de comienzos maravillosos. Deja que tus sueños encuentren sus estrellas.",
  "ENTER THE UNIVERSE ✦":"ENTRAR AL UNIVERSO ✦","READ THE FOUNDER'S WISH ✦":"LEE EL DESEO DEL CREADOR ✦",
  "If you love this idea, leave a little heart for the creator.":"Si te gusta esta idea, deja un pequeño corazón para quien la creó.",
  "A Wish from the Founder":"Un deseo del creador","A PERSONAL NOTE":"UNA NOTA PERSONAL",
  "With hope and warm wishes,":"Con esperanza y mis mejores deseos,","The Founder":"El creador",
  "Explore the Stars":"Explorar las estrellas","EVERY STAR HOLDS A WISH":"CADA ESTRELLA GUARDA UN DESEO",
  "Pinch to zoom · Drag to explore · Tap a star":"Pellizca para ampliar · Arrastra para explorar · Toca una estrella",
  "A COMMUNITY OF DREAMERS":"UNA COMUNIDAD DE SOÑADORES","The Community Challenge":"El reto de la comunidad",
  "VISITOR WISHES":"DESEOS DE LOS VISITANTES","START":"INICIO","← Home":"← Inicio",
  "Your Universe":"Tu universo","Every wish is a star. Every star tells a story.":"Cada deseo es una estrella. Cada estrella cuenta una historia.",
  "Begin Your Universe":"Comienza tu universo","Somewhere among the stars, a universe is waiting for you.":"En algún lugar entre las estrellas, un universo te está esperando.",
  "What should we call your universe?":"¿Cómo quieres llamar a tu universo?","Create My Universe ✨":"Crear mi universo ✨",
  "Your Universe Is Born":"Tu universo ha nacido","Your little universe is ready. Invite your friends to fill it with wishes.":"Tu pequeño universo está listo. Invita a tus amigos a llenarlo de deseos.",
  "YOUR SHARING LINK":"TU ENLACE PARA COMPARTIR","Copy Sharing Link":"Copiar enlace para compartir","Share Your Universe ✨":"Comparte tu universo ✨",
  "Create a beautiful invitation for your friends.":"Crea una bonita invitación para tus amigos.",
  "A Wish From Your Universe":"Un deseo de tu universo","Send a Little Light ❤️":"Envía una pequeña luz ❤️",
  "Discover Next Star ✨":"Descubrir la siguiente estrella ✨","Return to the Stars":"Volver a las estrellas",
  "✨ MAIN UNIVERSE":"✨ UNIVERSO PRINCIPAL","EXPLORE PUBLIC STARS ✦":"EXPLORAR ESTRELLAS PÚBLICAS ✦",
  "Make a Wish":"Pide un deseo","Leave a little hope in the universe. Your wish will become a star.":"Deja un poco de esperanza en el universo. Tu deseo se convertirá en una estrella.",
  "Your name (optional)":"Tu nombre (opcional)","Write your wish for 2027...":"Escribe tu deseo para 2027...",
  "RELEASE MY WISH ✦":"ENVIAR MI DESEO ✦","Your wish will be kept private until the New Year reveal.":"Tu deseo permanecerá privado hasta la revelación de Año Nuevo.",
  "Your wish is safe":"Tu deseo está a salvo","A little light has been added to the universe.":"Se ha añadido una pequeña luz al universo.",
  "Your wish has been received. It will join the stars when the universe opens.":"Hemos recibido tu deseo. Se unirá a las estrellas cuando se abra el universo.",
  "See you on 1 January 2027 ✨":"Nos vemos el 1 de enero de 2027 ✨","← BACK TO THE STARS":"← VOLVER A LAS ESTRELLAS",
  "Help & Frequently Asked Questions":"Ayuda y preguntas frecuentes",
  "A little guide to help you find your way through the universe of wishes.":"Una pequeña guía para orientarte por el universo de los deseos.",
  "How A Thousand Wishes works":"Cómo funciona A Thousand Wishes","Create a wish":"Pide un deseo",
  "Explore the stars":"Explora las estrellas","Create your personal universe":"Crea tu universo personal",
  "Privacy and the New Year reveal":"Privacidad y la revelación de Año Nuevo"
}
};
const KEY="athw_language";
let current="en";
const originalText=new WeakMap();
const originalAttrs=new WeakMap();
const normalize=s=>String(s||"").replace(/\s+/g," ").trim();
const excluded="#modalWish,#modalSender,#shareLink,#displayName";
function isExcluded(node){
 const el=node.parentElement;
 return !el || !!el.closest("script,style,textarea,input,select,option,"+excluded);
}
function translateNode(node){
 if(!node || !node.nodeValue || isExcluded(node)) return;
 if(!originalText.has(node)) originalText.set(node,node.nodeValue);
 const original=originalText.get(node), key=normalize(original), dict=LANGS[current];
 const translated=dict[key];
 if(translated && original.trim()){
   node.nodeValue=original.replace(original.trim(),translated);
 } else if(node.nodeValue!==original && !Object.values(LANGS).some(d=>Object.values(d).includes(node.nodeValue.trim()))){
   node.nodeValue=original;
 }
}
function translateAttributes(root){
 const elements=[];
 if(root.nodeType===1) elements.push(root);
 if(root.querySelectorAll) elements.push(...root.querySelectorAll("[placeholder],[aria-label],[title]"));
 for(const el of elements){
  ["placeholder","aria-label","title"].forEach(attr=>{
   if(!el.hasAttribute(attr)) return;
   let store=originalAttrs.get(el);
   if(!store){store={};originalAttrs.set(el,store);}
   if(!(attr in store)) store[attr]=el.getAttribute(attr);
   const original=store[attr], translated=LANGS[current][normalize(original)];
   if(translated) el.setAttribute(attr,translated);
   else el.setAttribute(attr,original);
  });
 }
}
function translateTree(root){
 if(root.nodeType===3){translateNode(root);return;}
 if(root.nodeType!==1 && root!==document.body) return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(translateNode);
 translateAttributes(root);
}
function applyLanguage(lang){
 current=LANGS[lang]?lang:"en";
 document.documentElement.lang=current==="pt"?"pt-BR":current;
 translateTree(document.body);
 const picker=document.getElementById("athwLanguageSelect");
 if(picker) picker.value=current;
 try{localStorage.setItem(KEY,current)}catch(e){}
}
function init(){
 const pickerWrap=document.createElement("div");
 pickerWrap.id="athwLanguagePicker";
 pickerWrap.innerHTML='<span aria-hidden="true">◎</span><select id="athwLanguageSelect" aria-label="Select language"><option value="en">EN · English</option><option value="pt">PT · Português</option><option value="es">ES · Español</option></select>';
 const style=document.createElement("style");
 style.textContent='#athwLanguagePicker{position:fixed;top:12px;right:12px;z-index:99999;display:flex;align-items:center;gap:6px;padding:5px 9px;border:1px solid rgba(218,190,133,.42);border-radius:22px;background:rgba(8,12,31,.9);box-shadow:0 5px 22px #0005;backdrop-filter:blur(12px);color:#e8d09b;font:11px Arial,sans-serif;letter-spacing:.3px}#athwLanguagePicker select{max-width:112px;border:0;outline:0;background:transparent;color:#f2dfb6;font:11px Arial,sans-serif;cursor:pointer}#athwLanguagePicker option{background:#10142c;color:#f8efd9}';
 document.head.appendChild(style); document.body.appendChild(pickerWrap);
 const picker=document.getElementById("athwLanguageSelect");
 picker.addEventListener("change",()=>applyLanguage(picker.value));
 let saved="en";try{saved=localStorage.getItem(KEY)||"en"}catch(e){}
 applyLanguage(saved);
 const observer=new MutationObserver(records=>{
  for(const record of records){
   if(record.type==="characterData"){
    const node=record.target, value=node.nodeValue;
    if(originalText.has(node)){
     const original=originalText.get(node), expected=LANGS[current][normalize(original)];
     if(!expected || normalize(value)!==normalize(expected)) originalText.set(node,value);
    }
    translateNode(node);
   }
   record.addedNodes && record.addedNodes.forEach(n=>translateTree(n));
  }
 });
 observer.observe(document.body,{subtree:true,childList:true,characterData:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();