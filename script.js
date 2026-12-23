// Abrir imagen en el visor (Lightbox)
function openModal(imgSrc, captionText) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImg');
    const caption = document.getElementById('modalCaption');

    modal.style.display = 'flex';
    modalImg.src = imgSrc;
    caption.textContent = captionText;
}

// Cerrar visor
function closeModal() {
    const modal = document.getElementById('imageModal');
    modal.style.display = 'none';
}

// Cerrar con la tecla ESC
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Revelar el bloque de contacto cuando entra en el viewport.
const footerInner = document.querySelector('.footer-inner');

if (footerInner) {
    footerInner.classList.add('footer-motion-ready');

    if ('IntersectionObserver' in window) {
        const footerObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    footerInner.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.18 });

        footerObserver.observe(footerInner);
    } else {
        footerInner.classList.add('is-visible');
    }
}

// Typewriter continuo para el título de contacto.
const footerTitle = document.querySelector('.footer-heading h2');

if (footerTitle) {
    const fullTitle = footerTitle.textContent.trim();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        footerTitle.textContent = fullTitle;
    } else {
    let titleIndex = 0;
    let deleting = false;

    footerTitle.textContent = '';
    footerTitle.setAttribute('aria-label', fullTitle);
    footerTitle.classList.add('typewriter-title');

    const tickTitle = () => {
        if (!deleting) {
            footerTitle.textContent = fullTitle.slice(0, titleIndex + 1);
            titleIndex += 1;

            if (titleIndex === fullTitle.length) {
                deleting = true;
                window.setTimeout(tickTitle, 1200);
                return;
            }

            window.setTimeout(tickTitle, 38);
            return;
        }

        if (titleIndex > 0) {
            titleIndex -= 1;
            footerTitle.textContent = fullTitle.slice(0, titleIndex);
            window.setTimeout(tickTitle, 22);
            return;
        }

        deleting = false;
        window.setTimeout(tickTitle, 260);
    };

    window.setTimeout(tickTitle, 350);
    }
}