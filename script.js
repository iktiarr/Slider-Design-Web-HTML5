const slideWrapper = document.querySelector('.slide');

function getItems() {
    return document.querySelectorAll('.slide-item');
}

function updateCounter() {
    const items = Array.from(getItems());
    const activeItem = slideWrapper.querySelector('.slide-item:nth-child(2)');
    const idx = items.indexOf(activeItem) + 1;
    const pad = n => String(n).padStart(2, '0');
    const counterEl = document.getElementById('slide-counter');
    if (counterEl) counterEl.textContent = `${pad(idx)} / ${pad(items.length)}`;
}

function restartAnimations() {
    const active = slideWrapper.querySelector('.slide-item:nth-child(2) .slide-content');
    if (!active) return;
    const els = active.querySelectorAll('.name, .des, .see-more-btn');
    els.forEach(el => { el.style.animation = 'none'; });
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            els.forEach(el => { el.style.animation = ''; });
        });
    });
}

document.querySelector('.next').addEventListener('click', () => {
    const items = getItems();
    slideWrapper.appendChild(items[0]);
    restartAnimations();
    updateCounter();
});

document.querySelector('.prev').addEventListener('click', () => {
    const items = getItems();
    slideWrapper.prepend(items[items.length - 1]);
    restartAnimations();
    updateCounter();
});

updateCounter();

const itemDetails = {
    "Into the Wild": {
        img: "img1.jpg",
        description: "Venture deep into the pristine wilderness, where every corner holds a secret and nature dictates the flow of life. Experience the raw beauty of unfiltered landscapes — from towering ancient trees to cascading waterfalls — showcasing the true essence of our living earth. Let the wild capture your spirit and remind you of the profound interconnectedness of all living things."
    },
    "Rule With Courage": {
        img: "img2.jpg",
        description: "The tiger, a symbol of majesty and raw power, rules the dense forest with absolute confidence. Every step is deliberate, every glance commanding respect. To rule with courage is to stand tall in the face of adversity — leading with an unshakeable spirit that fears no shadow. Discover the extraordinary realm of this magnificent apex predator."
    },
    "The Giant Guardian": {
        img: "img3.jpg",
        description: "Elephants — the gentle giants of the savannah — carry the history of the earth in their very steps. They represent strength, deep family loyalty, and ancient ancestral wisdom. Walking across vast plains, they protect and nurture their herds with unparalleled compassion. Learn how these majestic creatures shape their environment and inspire awe."
    },
    "Speed in Silence": {
        img: "img4.jpg",
        description: "The leopard moves like a shadow: swift, precise, and completely silent. A master of stealth, it adapts to the dark and demonstrates that true power never needs to announce itself. Its focus is absolute, its execution flawless. Witness the incredible adaptability and instinct that makes the leopard one of nature's most elegant and deadly hunters."
    },
    "King of the Wild": {
        img: "img5.jpg",
        description: "The lion, with its golden mane and piercing gaze, embodies majesty and undeniable pride. As the guardian of the pride lands, its commanding presence maintains the delicate balance of life. It sits at the apex of the food chain — a powerful and regal reminder of nature's ancient hierarchy and timeless elegance."
    },
    "Wings of Freedom": {
        img: "img6.jpg",
        description: "Soaring high above the clouds, the eagle perceives the world from a perspective of absolute clarity and boundless freedom. Unbound by gravity, it embodies the ultimate pursuit of vision and the inner strength to rise above any storm. Discover the majestic life of birds of prey and their deep symbolic significance across human history."
    }
};

const modal       = document.getElementById('detail-modal');
const modalScrim  = document.getElementById('modal-scrim');
const modalImgCol = document.getElementById('modal-img-col');
const modalTitle  = document.getElementById('modal-title');
const modalDesc   = document.getElementById('modal-description');
const closeBtn    = document.getElementById('close-modal');
const contentAnim = document.querySelector('.modal-content-anim');

function showModal(name) {
    const details = itemDetails[name] || { img: 'img1.jpg', description: 'No description available.' };

    modalTitle.textContent = name;
    modalDesc.textContent  = details.description;
    modalImgCol.style.backgroundImage = `url(${details.img})`;

    contentAnim.style.transition = 'none';
    contentAnim.style.opacity    = '0';

    modal.classList.remove('closing');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
        contentAnim.style.transition = '';
        contentAnim.style.animation  = 'none';
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                contentAnim.style.animation = '';
            });
        });
    }, 360);
}

function hideModal() {
    modal.classList.add('closing');
    modal.classList.remove('open');
    contentAnim.style.animation = 'none';
    contentAnim.style.opacity   = '0';
    setTimeout(() => {
        modal.classList.remove('closing');
        document.body.style.overflow = '';
    }, 520);
}

document.addEventListener('click', e => {
    if (e.target && (e.target.classList.contains('see-more-btn') || e.target.closest('.see-more-btn'))) {
        const activeItem = slideWrapper.querySelector('.slide-item:nth-child(2)');
        if (activeItem) {
            const nameEl = activeItem.querySelector('.name');
            if (nameEl) showModal(nameEl.innerText.trim());
        }
    }
});

closeBtn.addEventListener('click', hideModal);
modalScrim.addEventListener('click', hideModal);
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) hideModal();
});
