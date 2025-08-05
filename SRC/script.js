document.addEventListener('DOMContentLoaded', function() {
    const buttomNav = document.querySelector(".buttom-nav");
    const navBar = document.querySelector("#navBar");
    const navButtom = document.querySelector(".navButtom");
    const body = document.querySelector("body");

    buttomNav.addEventListener("click", functionNav);
    navButtom.addEventListener("click", closeNavbar);


    function functionNav() {
    const computedStyle = window.getComputedStyle(navBar);
    const currentDisplay = computedStyle.display;
    

    if (currentDisplay === "none") {
        navBar.style.display = "flex";
    } else {
        navBar.style.display = "none";
    }
    }

    function closeNavbar() {
        const bodyStyle = window.getComputedStyle(navBar);
        const bodyDisplay = bodyStyle.width;
        const converBody = parseInt(bodyDisplay)
        
        
    
        if (converBody <= 720) {
            navBar.style.display = "none";
            
        }else{
            navBar.style.display = "flex";
        }
        }


    const carousel = document.querySelector('.testimonial-carousel');
    const items = document.querySelectorAll('.testimonial-item');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentIndex = 0;

    function showItem(index) {
        items.forEach((item, i) => {
            item.classList.remove('active');
            if (i === index) {
                item.classList.add('active');
            }
        });
        carousel.scrollLeft = items[index].offsetLeft;
    }

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % items.length;
        showItem(currentIndex);
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        showItem(currentIndex);
    });

    if (items.length > 0) {
        showItem(currentIndex);
    }

    const sendWhatsappBtn = document.getElementById('send-whatsapp');

    const whatsappNumber = ' ';

    sendWhatsappBtn.addEventListener('click', () => {
        const nome = document.getElementById('whatsapp-nome').value.trim();
        const email = document.getElementById('whatsapp-email').value.trim();
        const telefone = document.getElementById('whatsapp-telefone').value.trim();
        const peso = document.getElementById('whatsapp-peso').value.trim();
        const altura = document.getElementById('whatsapp-altura').value.trim();
        const objetivo = document.getElementById('whatsapp-objetivo').value.trim();
        const mensagemExtra = document.getElementById('whatsapp-mensagem-extra').value.trim();

        if (!nome || !email || !telefone || !objetivo) {
            alert('Por favor, preencha seu Nome, E-mail, Telefone e Objetivo para podermos te atender melhor!');
            return;
        }

        let message = `Olá, ${encodeURIComponent('Luma')}!%0A`;
        message += `Meu nome é *${encodeURIComponent(nome)}*.%0A`;
        message += `Meu e-mail é: ${encodeURIComponent(email)}%0A`;
        message += `Meu telefone é: ${encodeURIComponent(telefone)}%0A`;

        if (peso) {
            message += `Meu peso é: ${encodeURIComponent(peso)} kg%0A`;
        }
        if (altura) {
            message += `Minha altura é: ${encodeURIComponent(altura)} cm%0A`;
        }
        
        message += `Meu objetivo principal é: *${encodeURIComponent(objetivo)}*.%0A`;

        if (mensagemExtra) {
            message += `%0AObservação Adicional: ${encodeURIComponent(mensagemExtra)}`;
        }

        message += `%0AGostaria de saber mais sobre seus treinos e agendar uma consulta.`;

        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`;
        window.open(whatsappURL, '_blank');
    });
});