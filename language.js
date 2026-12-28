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
  "Let us fill the night sky with hopes, dreams and beautiful beginnings.":"Let us fill the night sky with hopes, dreams and beautiful beginnings.",
  "MAKE A WISH ✦":"MAKE A WISH ✦","CREATE YOUR UNIVERSE":"CREATE YOUR UNIVERSE","EXPLORE THE STARS":"EXPLORE THE STARS","COMMUNITY UNIVERSE":"COMMUNITY UNIVERSE","OUR COMMUNITY UNIVERSE":"OUR COMMUNITY UNIVERSE","MAKE A COMMUNITY WISH":"MAKE A COMMUNITY WISH","✦ MAKE A COMMUNITY WISH ✦":"✦ MAKE A COMMUNITY WISH ✦","COMMUNITY CHALLENGE":"COMMUNITY CHALLENGE","Pinch to zoom · Drag to explore · Touch to reveal":"Pinch to zoom · Drag to explore · Touch to reveal","← BACK TO COMMUNITY UNIVERSE":"← BACK TO COMMUNITY UNIVERSE","CREATE YOUR UNIVERSE ✨":"CREATE YOUR UNIVERSE ✨","EXPLORE THE STARS 🌟":"EXPLORE THE STARS 🌟",
  "DISCOVER A RANDOM WISH":"DISCOVER A RANDOM WISH","TAP A STAR TO DISCOVER A WISH":"TAP A STAR TO DISCOVER A WISH",
  "A Growing Universe":"A Growing Universe","Every wish adds a little light.":"Every wish adds a little light.",
  "Every dream becomes part of something beautiful.":"Every dream becomes part of something beautiful.",
  "Together, our universes keep growing.":"Together, our universes keep growing.",
  "WISHES ACROSS OUR UNIVERSES":"WISHES ACROSS OUR UNIVERSES",
  "A thousand beautiful beginnings. An endless universe of possibilities.":"A thousand beautiful beginnings. An endless universe of possibilities.",
  "SEND A HEART":"SEND A HEART","Thank you for sharing a little love. ❤️":"Thank you for sharing a little love. ❤️",
  "To everyone who has found their way to this little universe,":"To everyone who has found their way to this little universe,",
  "I created":"I created","with one simple hope: that people, wherever they may be, could share a little light with one another as a new year begins.":"with one simple hope: that people, wherever they may be, could share a little light with one another as a new year begins.",
  "May you never lose hope in the dark, and may you always remember that even the smallest light can make a difference.":"May you never lose hope in the dark, and may you always remember that even the smallest light can make a difference.",
  "The Stars Are Waiting":"The Stars Are Waiting","The universe of wishes is not ready":"The universe of wishes is not ready",
  "to be explored just yet.":"to be explored just yet.","Come back on New Year's Day to discover":"Come back on New Year's Day to discover",
  "the wishes written beneath the stars.":"the wishes written beneath the stars.","A new year. A thousand possibilities.":"A new year. A thousand possibilities.",
  "Connecting to the universe...":"Connecting to the universe...","A WISH FOR 2027":"A WISH FOR 2027",
  "Leave a Little Wish":"Leave a Little Wish","A little universe is waiting for your words.":"A little universe is waiting for your words.",
  "Send My Wish ✨":"Send My Wish ✨","RETURN TO THE MAIN UNIVERSE":"RETURN TO THE MAIN UNIVERSE",
  "Welcome to A Thousand Wishes 2027!":"Welcome to A Thousand Wishes 2027!",
  "Share a wish for 2027 and explore a growing galaxy of hopes from around the world.":"Share a wish for 2027 and explore a growing galaxy of hopes from around the world.",
  "✦ EXPLORE THE WORLD OF WISHES":"✦ EXPLORE THE WORLD OF WISHES","✧ CREATE YOUR OWN UNIVERSE":"✧ CREATE YOUR OWN UNIVERSE",
  "⌂ VISIT THE HOMEPAGE":"⌂ VISIT THE HOMEPAGE","Your own universe awaits!":"Your own universe awaits!",
  "Tap “ Create Your Own Universe ” and begin your journey.":"Tap “ Create Your Own Universe ” and begin your journey.",
  "Personal wishes stay private until the New Year reveal.":"Personal wishes stay private until the New Year reveal.",
  "The Sky of Wishes":"The Sky of Wishes","PRIVATE PREVIEW MODE":"PRIVATE PREVIEW MODE",
  "Your universe is waiting for its stars.":"Your universe is waiting for its stars.",
  "Your Universe in One Picture ✨":"Your Universe in One Picture ✨",
  "A little keepsake of all the wishes shining in your universe.":"A little keepsake of all the wishes shining in your universe.",
  "✨ A LITTLE MORE MAGIC IS COMING ✨":"✨ A LITTLE MORE MAGIC IS COMING ✨",
  "The full poster will be unveiled on 1 January 2027. Download and sharing will open then.":"The full poster will be unveiled on 1 January 2027. Download and sharing will open then.",
  "WISHES RECEIVED":"WISHES RECEIVED","APPRECIATION LIGHTS":"APPRECIATION LIGHTS","CREATED":"CREATED",
  "COPY PRIVATE OWNER LINK 🔐":"COPY PRIVATE OWNER LINK 🔐","Please keep your private owner link confidential.":"Please keep your private owner link confidential.",
  "↻ REFRESH DASHBOARD":"↻ REFRESH DASHBOARD","Invite your friends to leave a little wish beneath your stars.":"Invite your friends to leave a little wish beneath your stars.",
  "EVERY WISH BEGINS A NEW STORY":"EVERY WISH BEGINS A NEW STORY",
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
  "Let us fill the night sky with hopes, dreams and beautiful beginnings.":"Vamos encher o céu noturno de esperanças, sonhos e belos começos.",
  "MAKE A WISH ✦":"FAÇA UM DESEJO ✦","CREATE YOUR UNIVERSE":"CRIE SEU UNIVERSO","EXPLORE THE STARS":"EXPLORE AS ESTRELAS","COMMUNITY UNIVERSE":"UNIVERSO DA COMUNIDADE","OUR COMMUNITY UNIVERSE":"NOSSO UNIVERSO DA COMUNIDADE","MAKE A COMMUNITY WISH":"FAÇA UM DESEJO PARA A COMUNIDADE","✦ MAKE A COMMUNITY WISH ✦":"✦ FAÇA UM DESEJO PARA A COMUNIDADE ✦","COMMUNITY CHALLENGE":"DESAFIO DA COMUNIDADE","Pinch to zoom · Drag to explore · Touch to reveal":"Aproxime com dois dedos · Arraste para explorar · Toque para revelar","← BACK TO COMMUNITY UNIVERSE":"← VOLTAR AO UNIVERSO DA COMUNIDADE","CREATE YOUR UNIVERSE ✨":"CRIE SEU UNIVERSO ✨","EXPLORE THE STARS 🌟":"EXPLORE AS ESTRELAS 🌟",
  "DISCOVER A RANDOM WISH":"DESCOBRIR UM DESEJO ALEATÓRIO","TAP A STAR TO DISCOVER A WISH":"TOQUE NUMA ESTRELA PARA DESCOBRIR UM DESEJO",
  "A Growing Universe":"Um universo em expansão","Every wish adds a little light.":"Cada desejo acrescenta um pouco de luz.",
  "Every dream becomes part of something beautiful.":"Cada sonho se torna parte de algo bonito.",
  "Together, our universes keep growing.":"Juntos, nossos universos continuam crescendo.",
  "WISHES ACROSS OUR UNIVERSES":"DESEJOS EM NOSSOS UNIVERSOS",
  "A thousand beautiful beginnings. An endless universe of possibilities.":"Mil belos começos. Um universo infinito de possibilidades.",
  "SEND A HEART":"ENVIAR UM CORAÇÃO","Thank you for sharing a little love. ❤️":"Obrigado por compartilhar um pouco de carinho. ❤️",
  "with one simple hope: that people, wherever they may be, could share a little light with one another as a new year begins.":"com uma esperança simples: que pessoas, onde quer que estejam, possam compartilhar um pouco de luz quando um novo ano começar.",
  "May you never lose hope in the dark, and may you always remember that even the smallest light can make a difference.":"Que você nunca perca a esperança na escuridão e lembre-se sempre de que até a menor luz pode fazer a diferença.",
  "The Stars Are Waiting":"As estrelas estão esperando","The universe of wishes is not ready":"O universo de desejos ainda não está pronto",
  "to be explored just yet.":"para ser explorado.","Come back on New Year's Day to discover":"Volte no Dia de Ano Novo para descobrir",
  "the wishes written beneath the stars.":"os desejos escritos sob as estrelas.","A new year. A thousand possibilities.":"Um novo ano. Mil possibilidades.",
  "Connecting to the universe...":"Conectando ao universo...","A WISH FOR 2027":"UM DESEJO PARA 2027",
  "Leave a Little Wish":"Deixe um pequeno desejo","A little universe is waiting for your words.":"Um pequeno universo espera pelas suas palavras.",
  "Send My Wish ✨":"Enviar meu desejo ✨","RETURN TO THE MAIN UNIVERSE":"VOLTAR AO UNIVERSO PRINCIPAL",
  "Welcome to A Thousand Wishes 2027!":"Boas-vindas ao A Thousand Wishes 2027!",
  "Share a wish for 2027 and explore a growing galaxy of hopes from around the world.":"Compartilhe um desejo para 2027 e explore uma galáxia crescente de esperanças de todo o mundo.",
  "✦ EXPLORE THE WORLD OF WISHES":"✦ EXPLORE O MUNDO DOS DESEJOS","✧ CREATE YOUR OWN UNIVERSE":"✧ CRIE SEU PRÓPRIO UNIVERSO",
  "⌂ VISIT THE HOMEPAGE":"⌂ VISITAR A PÁGINA INICIAL","Your own universe awaits!":"Seu próprio universo espera por você!",
  "Tap “ Create Your Own Universe ” and begin your journey.":"Toque em “Criar seu próprio universo” e comece sua jornada.",
  "Personal wishes stay private until the New Year reveal.":"Os desejos pessoais permanecem privados até a revelação do Ano Novo.",
  "The Sky of Wishes":"O céu dos desejos","PRIVATE PREVIEW MODE":"MODO DE PRÉVIA PRIVADA",
  "Your universe is waiting for its stars.":"Seu universo está esperando por suas estrelas.",
  "Your Universe in One Picture ✨":"Seu universo em uma imagem ✨",
  "A little keepsake of all the wishes shining in your universe.":"Uma pequena lembrança de todos os desejos que brilham em seu universo.",
  "✨ A LITTLE MORE MAGIC IS COMING ✨":"✨ UM POUCO MAIS DE MAGIA ESTÁ CHEGANDO ✨",
  "The full poster will be unveiled on 1 January 2027. Download and sharing will open then.":"O pôster completo será revelado em 1º de janeiro de 2027. O download e o compartilhamento serão liberados nessa data.",
  "WISHES RECEIVED":"DESEJOS RECEBIDOS","APPRECIATION LIGHTS":"LUZES DE APRECIAÇÃO","CREATED":"CRIADO",
  "COPY PRIVATE OWNER LINK 🔐":"COPIAR LINK PRIVADO DO PROPRIETÁRIO 🔐","Please keep your private owner link confidential.":"Mantenha seu link privado de proprietário em sigilo.",
  "↻ REFRESH DASHBOARD":"↻ ATUALIZAR PAINEL","Invite your friends to leave a little wish beneath your stars.":"Convide seus amigos para deixar um pequeno desejo sob suas estrelas.",
  "EVERY WISH BEGINS A NEW STORY":"CADA DESEJO COMEÇA UMA NOVA HISTÓRIA",
  "Explore the Stars":"Explore as estrelas","EVERY STAR HOLDS A WISH":"CADA ESTRELA GUARDA UM DESEJO",
  "Pinch to zoom · Drag to explore · Tap a star":"Aproxime com dois dedos · Arraste para explorar · Toque numa estrela",
  "A COMMUNITY OF DREAMERS":"UMA COMUNIDADE DE SONHADORES","The Community Challenge":"O desafio da comunidade",
  "VISITOR WISHES":"DESEJOS DOS VISITANTES","START":"INÍCIO","← Home":"← Início",
  "Your Universe":"Seu universo","Every wish is a star. Every star tells a story.":"Cada desejo é uma estrela. Cada estrela conta uma história.",
  "Begin Your Universe":"Comece seu universo","Somewhere among the stars, a universe is waiting for you.":"Em algum lugar entre as estrelas, um universo espera por você.",
  "What should we call your universe?":"Que nome devemos dar ao seu universo?","Create My Universe":"Criar meu universo","Create My Universe ✨":"Criar meu universo ✨",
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
  "Let us fill the night sky with hopes, dreams and beautiful beginnings.":"Llenemos el cielo nocturno de esperanzas, sueños y comienzos maravillosos.",
  "MAKE A WISH ✦":"PIDE UN DESEO ✦","CREATE YOUR UNIVERSE":"CREA TU UNIVERSO","EXPLORE THE STARS":"EXPLORA LAS ESTRELLAS","COMMUNITY UNIVERSE":"UNIVERSO DE LA COMUNIDAD","OUR COMMUNITY UNIVERSE":"NUESTRO UNIVERSO DE LA COMUNIDAD","MAKE A COMMUNITY WISH":"DEJA UN DESEO PARA LA COMUNIDAD","✦ MAKE A COMMUNITY WISH ✦":"✦ DEJA UN DESEO PARA LA COMUNIDAD ✦","COMMUNITY CHALLENGE":"RETO DE LA COMUNIDAD","Pinch to zoom · Drag to explore · Touch to reveal":"Pellizca para ampliar · Arrastra para explorar · Toca para revelar","← BACK TO COMMUNITY UNIVERSE":"← VOLVER AL UNIVERSO DE LA COMUNIDAD","CREATE YOUR UNIVERSE ✨":"CREA TU UNIVERSO ✨","EXPLORE THE STARS 🌟":"EXPLORA LAS ESTRELLAS 🌟",
  "DISCOVER A RANDOM WISH":"DESCUBRIR UN DESEO ALEATORIO","TAP A STAR TO DISCOVER A WISH":"TOCA UNA ESTRELLA PARA DESCUBRIR UN DESEO",
  "A Growing Universe":"Un universo en crecimiento","Every wish adds a little light.":"Cada deseo añade un poco de luz.",
  "Every dream becomes part of something beautiful.":"Cada sueño se convierte en parte de algo hermoso.",
  "Together, our universes keep growing.":"Juntos, nuestros universos siguen creciendo.",
  "WISHES ACROSS OUR UNIVERSES":"DESEOS EN NUESTROS UNIVERSOS",
  "A thousand beautiful beginnings. An endless universe of possibilities.":"Mil comienzos maravillosos. Un universo infinito de posibilidades.",
  "SEND A HEART":"ENVIAR UN CORAZÓN","Thank you for sharing a little love. ❤️":"Gracias por compartir un poquito de cariño. ❤️",
  "with one simple hope: that people, wherever they may be, could share a little light with one another as a new year begins.":"con una esperanza sencilla: que las personas, estén donde estén, puedan compartir un poco de luz al comenzar un nuevo año.",
  "May you never lose hope in the dark, and may you always remember that even the smallest light can make a difference.":"Que nunca pierdas la esperanza en la oscuridad y que siempre recuerdes que hasta la luz más pequeña puede marcar la diferencia.",
  "The Stars Are Waiting":"Las estrellas te esperan","The universe of wishes is not ready":"El universo de los deseos aún no está listo",
  "to be explored just yet.":"para ser explorado.","Come back on New Year's Day to discover":"Vuelve el día de Año Nuevo para descubrir",
  "the wishes written beneath the stars.":"los deseos escritos bajo las estrellas.","A new year. A thousand possibilities.":"Un año nuevo. Mil posibilidades.",
  "Connecting to the universe...":"Conectando con el universo...","A WISH FOR 2027":"UN DESEO PARA 2027",
  "Leave a Little Wish":"Deja un pequeño deseo","A little universe is waiting for your words.":"Un pequeño universo espera tus palabras.",
  "Send My Wish ✨":"Enviar mi deseo ✨","RETURN TO THE MAIN UNIVERSE":"VOLVER AL UNIVERSO PRINCIPAL",
  "Welcome to A Thousand Wishes 2027!":"¡Te damos la bienvenida a A Thousand Wishes 2027!",
  "Share a wish for 2027 and explore a growing galaxy of hopes from around the world.":"Comparte un deseo para 2027 y explora una galaxia creciente de esperanzas de todo el mundo.",
  "✦ EXPLORE THE WORLD OF WISHES":"✦ EXPLORA EL MUNDO DE LOS DESEOS","✧ CREATE YOUR OWN UNIVERSE":"✧ CREA TU PROPIO UNIVERSO",
  "⌂ VISIT THE HOMEPAGE":"⌂ VISITAR LA PÁGINA DE INICIO","Your own universe awaits!":"¡Tu propio universo te espera!",
  "Tap “ Create Your Own Universe ” and begin your journey.":"Pulsa “Crear tu propio universo” y comienza tu viaje.",
  "Personal wishes stay private until the New Year reveal.":"Los deseos personales permanecen privados hasta la revelación de Año Nuevo.",
  "The Sky of Wishes":"El cielo de los deseos","PRIVATE PREVIEW MODE":"MODO DE VISTA PREVIA PRIVADA",
  "Your universe is waiting for its stars.":"Tu universo está esperando sus estrellas.",
  "Your Universe in One Picture ✨":"Tu universo en una imagen ✨",
  "A little keepsake of all the wishes shining in your universe.":"Un pequeño recuerdo de todos los deseos que brillan en tu universo.",
  "✨ A LITTLE MORE MAGIC IS COMING ✨":"✨ LLEGA UN POCO MÁS DE MAGIA ✨",
  "The full poster will be unveiled on 1 January 2027. Download and sharing will open then.":"El póster completo se revelará el 1 de enero de 2027. La descarga y la opción de compartir estarán disponibles ese día.",
  "WISHES RECEIVED":"DESEOS RECIBIDOS","APPRECIATION LIGHTS":"LUCES DE APRECIO","CREATED":"CREADO",
  "COPY PRIVATE OWNER LINK 🔐":"COPIAR ENLACE PRIVADO DEL PROPIETARIO 🔐","Please keep your private owner link confidential.":"Mantén en privado tu enlace de propietario.",
  "↻ REFRESH DASHBOARD":"↻ ACTUALIZAR PANEL","Invite your friends to leave a little wish beneath your stars.":"Invita a tus amigos a dejar un pequeño deseo bajo tus estrellas.",
  "EVERY WISH BEGINS A NEW STORY":"CADA DESEO COMIENZA UNA NUEVA HISTORIA",
  "Explore the Stars":"Explorar las estrellas","EVERY STAR HOLDS A WISH":"CADA ESTRELLA GUARDA UN DESEO",
  "Pinch to zoom · Drag to explore · Tap a star":"Pellizca para ampliar · Arrastra para explorar · Toca una estrella",
  "A COMMUNITY OF DREAMERS":"UNA COMUNIDAD DE SOÑADORES","The Community Challenge":"El reto de la comunidad",
  "VISITOR WISHES":"DESEOS DE LOS VISITANTES","START":"INICIO","← Home":"← Inicio",
  "Your Universe":"Tu universo","Every wish is a star. Every star tells a story.":"Cada deseo es una estrella. Cada estrella cuenta una historia.",
  "Begin Your Universe":"Comienza tu universo","Somewhere among the stars, a universe is waiting for you.":"En algún lugar entre las estrellas, un universo te está esperando.",
  "What should we call your universe?":"¿Cómo quieres llamar a tu universo?","Create My Universe":"Crear mi universo","Create My Universe ✨":"Crear mi universo ✨",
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
 const next=translated && original.trim() ? original.replace(original.trim(),translated) : original;
 if(node.nodeValue!==next) node.nodeValue=next;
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
 const pathParts=location.pathname.split("/").filter(Boolean);
 const lastPathPart=pathParts.length?pathParts[pathParts.length-1]:"";
 const isHomePage=lastPathPart==="index.html" || lastPathPart==="a-thousand-wishes-2027" || pathParts.length===0;
 if(isHomePage){
  const pickerWrap=document.createElement("div");
  pickerWrap.id="athwLanguagePicker";
  pickerWrap.innerHTML='<select id="athwLanguageSelect" aria-label="Select language"><option value="en">EN</option><option value="pt">PT</option><option value="es">ES</option></select>';
  const style=document.createElement("style");
  style.textContent='#athwLanguagePicker{position:static;box-sizing:border-box;z-index:30;display:grid;place-items:center;position:relative;flex:0 0 32px;width:32px;height:32px;margin:0;padding:0;border:1px solid rgba(224,199,145,.62);border-radius:50%;background:rgba(13,18,42,.78);box-shadow:none;color:#f3dfb0;white-space:nowrap}#athwLanguagePicker select{appearance:none;-webkit-appearance:none;box-sizing:border-box;width:100%;height:100%;min-width:0;margin:0;padding:0;border:0;border-radius:50%;outline:0;background:transparent;color:#f3dfb0;text-align:center;text-align-last:center;font:600 10px/32px Arial,sans-serif;cursor:pointer}#athwLanguagePicker option{background:#10142c;color:#f8efd9}';
  document.head.appendChild(style);
  const nav=document.querySelector("body > main > nav");
  const indicatorGroup=document.getElementById("athwIndicatorGroup");
  const helpTrigger=indicatorGroup&&indicatorGroup.querySelector(".athw-help-trigger");
  if(indicatorGroup&&helpTrigger){indicatorGroup.insertBefore(pickerWrap,helpTrigger);}
  else if(indicatorGroup){indicatorGroup.appendChild(pickerWrap);}
  else if(nav){nav.appendChild(pickerWrap);}
  else{document.body.appendChild(pickerWrap);}
  const picker=document.getElementById("athwLanguageSelect");
  picker.addEventListener("change",()=>applyLanguage(picker.value));
 }
 let saved="en";try{saved=localStorage.getItem(KEY)||"en"}catch(e){}
 applyLanguage(saved);
 const observer=new MutationObserver(records=>{
  for(const record of records){
   if(record.type==="characterData"){
    const node=record.target, value=node.nodeValue;
    if(originalText.has(node)){
     const original=originalText.get(node), expected=LANGS[current][normalize(original)];
     if(expected && normalize(value)===normalize(expected)) continue;
     originalText.set(node,value);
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