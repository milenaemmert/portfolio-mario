// Textos do site em cada idioma
const traducoes = {
    pt: {
        titulo: "Meu Portfólio - Mario",
        logoAlt: "Logo do Mario: boné vermelho com M e bigode",
        fotoAlt: "Foto do Mario",
        ola: "Olá, eu sou Mario! 🍄",
        subtitulo: "Encanador, aventureiro e herói do Reino dos Cogumelos.",
        sobreTitulo: "Sobre mim",
        sobreTexto1: "Sou Mario, um aventureiro apaixonado por desafios e por salvar o Reino dos Cogumelos. Ao lado do meu irmão Luigi, estou sempre pronto para enfrentar novos obstáculos e ajudar meus amigos.",
        sobreTexto2: "Quando não estou em uma missão, gosto de explorar novos mundos, colecionar moedas e comer cogumelos.",
        habilidadesTitulo: "Minhas habilidades",
        habilidade1: "Saltos incríveis",
        habilidade2: "Habilidade com power-ups",
        habilidade3: "Pilotagem de karts",
        jogosTitulo: "Meus jogos",
        marioKartTexto: "Um jogo de corrida emocionante contra grandes rivais e amigos.",
        marioWorldTexto: "Uma grande aventura pelo Reino dos Cogumelos ao lado do meu amigo Yoshi.",
        verJogo: "Ver jogo",
        contatoTitulo: "Vamos jogar?",
        contatoTexto: "Acompanhe minhas aventuras e conheça mais sobre meus jogos!",
        rodape: "© 2026 Mario - Meu Portfólio",
        bomDia: "Bom dia! ☀️",
        boaTarde: "Boa tarde! 🌤️",
        boaNoite: "Boa noite! 🌙",
        carrosselLabel: "Imagens dos jogos",
        anterior: "Imagem anterior",
        proximo: "Próxima imagem",
        irPara: "Ir para a imagem",
        slideBowser: "Bowser's Fury",
        slideBrothership: "Mario & Luigi: Brothership",
        slideKart: "Mario Kart",
        slidePeach: "Princesa Peach",
        slideYoshi: "Yoshi"
    },
    en: {
        titulo: "My Portfolio - Mario",
        logoAlt: "Mario logo: red cap with an M and a mustache",
        fotoAlt: "Photo of Mario",
        ola: "Hi, I'm Mario! 🍄",
        subtitulo: "Plumber, adventurer and hero of the Mushroom Kingdom.",
        sobreTitulo: "About me",
        sobreTexto1: "I'm Mario, an adventurer who loves challenges and saving the Mushroom Kingdom. Together with my brother Luigi, I'm always ready to face new obstacles and help my friends.",
        sobreTexto2: "When I'm not on a mission, I like exploring new worlds, collecting coins and eating mushrooms.",
        habilidadesTitulo: "My skills",
        habilidade1: "Amazing jumps",
        habilidade2: "Power-up mastery",
        habilidade3: "Kart racing",
        jogosTitulo: "My games",
        marioKartTexto: "An exciting racing game against great rivals and friends.",
        marioWorldTexto: "A great adventure through the Mushroom Kingdom with my friend Yoshi.",
        verJogo: "See game",
        contatoTitulo: "Let's play?",
        contatoTexto: "Follow my adventures and learn more about my games!",
        rodape: "© 2026 Mario - My Portfolio",
        bomDia: "Good morning! ☀️",
        boaTarde: "Good afternoon! 🌤️",
        boaNoite: "Good evening! 🌙",
        carrosselLabel: "Game images",
        anterior: "Previous image",
        proximo: "Next image",
        irPara: "Go to image",
        slideBowser: "Bowser's Fury",
        slideBrothership: "Mario & Luigi: Brothership",
        slideKart: "Mario Kart",
        slidePeach: "Princess Peach",
        slideYoshi: "Yoshi"
    },
    es: {
        titulo: "Mi Portafolio - Mario",
        logoAlt: "Logo de Mario: gorra roja con una M y bigote",
        fotoAlt: "Foto de Mario",
        ola: "¡Hola, soy Mario! 🍄",
        subtitulo: "Fontanero, aventurero y héroe del Reino Champiñón.",
        sobreTitulo: "Sobre mí",
        sobreTexto1: "Soy Mario, un aventurero apasionado por los desafíos y por salvar el Reino Champiñón. Junto a mi hermano Luigi, siempre estoy listo para enfrentar nuevos obstáculos y ayudar a mis amigos.",
        sobreTexto2: "Cuando no estoy en una misión, me gusta explorar nuevos mundos, coleccionar monedas y comer champiñones.",
        habilidadesTitulo: "Mis habilidades",
        habilidade1: "Saltos increíbles",
        habilidade2: "Dominio de los power-ups",
        habilidade3: "Conducción de karts",
        jogosTitulo: "Mis juegos",
        marioKartTexto: "Un emocionante juego de carreras contra grandes rivales y amigos.",
        marioWorldTexto: "Una gran aventura por el Reino Champiñón junto a mi amigo Yoshi.",
        verJogo: "Ver juego",
        contatoTitulo: "¿Jugamos?",
        contatoTexto: "¡Sigue mis aventuras y conoce más sobre mis juegos!",
        rodape: "© 2026 Mario - Mi Portafolio",
        bomDia: "¡Buenos días! ☀️",
        boaTarde: "¡Buenas tardes! 🌤️",
        boaNoite: "¡Buenas noches! 🌙",
        carrosselLabel: "Imágenes de los juegos",
        anterior: "Imagen anterior",
        proximo: "Imagen siguiente",
        irPara: "Ir a la imagen",
        slideBowser: "Bowser's Fury",
        slideBrothership: "Mario & Luigi: Brothership",
        slideKart: "Mario Kart",
        slidePeach: "Princesa Peach",
        slideYoshi: "Yoshi"
    }
};

// Valor do atributo lang do <html> para cada idioma
const codigosLang = { pt: "pt-br", en: "en", es: "es" };

function mudarIdioma(idioma) {
    const textos = traducoes[idioma];

    // Troca os textos
    document.querySelectorAll("[data-i18n]").forEach(function (elemento) {
        elemento.textContent = textos[elemento.dataset.i18n];
    });

    // Troca as descrições das imagens
    document.querySelectorAll("[data-i18n-alt]").forEach(function (elemento) {
        elemento.alt = textos[elemento.dataset.i18nAlt];
    });

    // Troca os rótulos de acessibilidade (botões do carrossel)
    document.querySelectorAll("[data-i18n-label]").forEach(function (elemento) {
        elemento.setAttribute("aria-label", textos[elemento.dataset.i18nLabel]);
    });

    // Rótulos dos indicadores do carrossel ("Ir para a imagem 1", ...)
    document.querySelectorAll(".carrossel-indicadores button").forEach(function (botao, i) {
        botao.setAttribute("aria-label", textos.irPara + " " + (i + 1));
    });

    document.documentElement.lang = codigosLang[idioma];

    // Traduz a saudação também
    document.getElementById("saudacao").textContent = textos[chaveSaudacao()];

    // Destaca o botão do idioma escolhido
    document.querySelectorAll("[data-idioma]").forEach(function (botao) {
        const ativo = botao.dataset.idioma === idioma;
        botao.classList.toggle("ativo", ativo);
        botao.setAttribute("aria-pressed", ativo);
    });

    // Lembra a escolha para a próxima visita
    localStorage.setItem("idioma", idioma);
}

document.querySelectorAll("[data-idioma]").forEach(function (botao) {
    botao.addEventListener("click", function () {
        mudarIdioma(botao.dataset.idioma);
    });
});

// Descobre a saudação pela hora local do usuário
function chaveSaudacao() {
    const hora = new Date().getHours();

    if (hora >= 5 && hora < 12) {
        return "bomDia";      // 05:00 às 11:59
    } else if (hora >= 12 && hora < 18) {
        return "boaTarde";    // 12:00 às 17:59
    } else {
        return "boaNoite";    // 18:00 às 04:59
    }
}

// ===== Carrossel de imagens =====
const trilho = document.querySelector(".carrossel-trilho");
const slides = document.querySelectorAll(".carrossel-slide");
const indicadores = document.querySelector(".carrossel-indicadores");
let slideAtual = 0;
let timerCarrossel;

// Cria uma bolinha para cada imagem
slides.forEach(function (slide, i) {
    const bolinha = document.createElement("button");
    bolinha.type = "button";
    bolinha.addEventListener("click", function () {
        irParaSlide(i);
    });
    indicadores.appendChild(bolinha);
});

function irParaSlide(indice) {
    // Volta ao início depois da última imagem (e vice-versa)
    slideAtual = (indice + slides.length) % slides.length;
    trilho.style.transform = "translateX(-" + slideAtual * 100 + "%)";

    indicadores.querySelectorAll("button").forEach(function (bolinha, i) {
        bolinha.classList.toggle("ativo", i === slideAtual);
        bolinha.setAttribute("aria-current", i === slideAtual);
    });

    reiniciarTimer();
}

// Troca de imagem sozinho a cada 4 segundos
function reiniciarTimer() {
    clearInterval(timerCarrossel);
    timerCarrossel = setInterval(function () {
        irParaSlide(slideAtual + 1);
    }, 4000);
}

document.querySelector(".carrossel-botao.anterior").addEventListener("click", function () {
    irParaSlide(slideAtual - 1);
});

document.querySelector(".carrossel-botao.proximo").addEventListener("click", function () {
    irParaSlide(slideAtual + 1);
});

irParaSlide(0);

mudarIdioma(localStorage.getItem("idioma") || "pt");

// Mostra a notificação e esconde depois de 5 segundos
const saudacao = document.getElementById("saudacao");
saudacao.classList.add("visivel");
setTimeout(function () {
    saudacao.classList.remove("visivel");
}, 5000);
