// Scripts do site Carga Certa

// Menu mobile
const botaoMenu = document.querySelector('.nav__toggle');
const menu = document.querySelector('#menu-principal');

function definirMenu(aberto) {
    botaoMenu.setAttribute('aria-expanded', String(aberto));
    botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    menu.classList.toggle('nav__menu--aberto', aberto);
}

botaoMenu.addEventListener('click', () => {
    const estaAberto = botaoMenu.getAttribute('aria-expanded') == 'true';
    definirMenu(!estaAberto);
});

//Fecha o menu ao clicar em qualquer link dentro dele
menu.addEventListener('click', (evento) => {
    if (evento.target.closest('a')) {
        definirMenu(false);
    }
});

// Fecha o menu com a tecla Esc
document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && botaoMenu.getAttribute('aria-expanded') === 'true') {
        definirMenu(false);
        botaoMenu.focus();
    }
});


// Botões de WhatsApp
function configurarWhatsapp() {
    if (!CONFIG.whatsappNumero) return;

    const mensagem = encodeURIComponent(CONFIG.whatsappMensagem);
    const link = `https://wa.me/${CONFIG.whatsappNumero}?text=${mensagem}`;

    document.querySelectorAll('[data-whatsapp]').forEach((botao) => {
        botao.href = link;
        botao.target = '_blank';
        botao.rel = 'noopener noreferrer';
    });
}

// Reinicia o menu ao passar para o layout de desktop
window.matchMedia('(min-width: 80rem)').addEventListener('change', (evento) => {
    if (evento.matches) definirMenu(false);
});

// Ano do rodapé
document.querySelector('#ano-atual').textContent = new Date().getFullYear();

configurarWhatsapp();