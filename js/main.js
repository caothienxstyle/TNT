const FORM_URL = 'https://formspree.io/f/xwlbapjo';
// ===== 2. Dark / Light mode =====
document.getElementById('theme-toggle').addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) {}
});

// ===== 3. Menu mobile =====
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuIcon = document.getElementById('mobile-menu-icon');

document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    const isHidden = mobileMenu.classList.toggle('hidden');
    mobileMenuIcon.className = isHidden ? 'fa-solid fa-bars' : 'fa-solid fa-xmark';
});
document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuIcon.className = 'fa-solid fa-bars';
    });
});

// ===== 4. Lọc dự án =====
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const filter = btn.dataset.filter;
        projectCards.forEach(card => {
            card.classList.toggle('hidden', !(filter === 'all' || card.dataset.category === filter));
        });
    });
});

// ===== 5. Modal chi tiết dự án =====
const modal = document.getElementById('project-modal');

function setLink(el, url) {
    el.classList.toggle('hidden', !url);
    if (url) el.href = url;
}

function openProjectModal(index) {
    const p = projectsData[index];
    if (!p) return;
    document.getElementById('modal-image').src = p.image;
    document.getElementById('modal-category').textContent = p.category;
    document.getElementById('modal-year').textContent = p.year;
    document.getElementById('modal-title').textContent = p.title;
    document.getElementById('modal-challenge').textContent = p.challenge;
    document.getElementById('modal-solution').textContent = p.solution;
    document.getElementById('modal-impact').textContent = p.impact;
    setLink(document.getElementById('modal-demo-link'), p.demoUrl);
    setLink(document.getElementById('modal-code-link'), p.codeUrl);
    // Cả hai đều không có link thì ẩn luôn khung nút
    document.getElementById('modal-links').classList.toggle('hidden', !p.demoUrl && !p.codeUrl);
    document.getElementById('modal-tags').innerHTML = p.tags.map(t => `<span class="chip">${t}</span>`).join('');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    modal.classList.remove('flex');
    document.body.style.overflow = '';
}

document.querySelectorAll('.detail-btn').forEach(btn => {
    btn.addEventListener('click', () => openProjectModal(Number(btn.dataset.project)));
});
document.getElementById('modal-close').addEventListener('click', closeProjectModal);
modal.addEventListener('click', e => { if (e.target === modal) closeProjectModal(); });
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('flex')) closeProjectModal();
});

// ===== 6. Toast thông báo =====
let toastTimeout;
function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-message').textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('is-visible'), 3000);
}

// ===== 7. Sao chép email =====
document.querySelector('[data-copy-email]').addEventListener('click', () => {
    const tempInput = document.createElement('textarea');
    tempInput.value = document.getElementById('contact-email').textContent;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
        document.execCommand('copy');
        showToast('Đã sao chép địa chỉ email vào bộ nhớ tạm!');
    } catch (err) {
        showToast('Không thể sao chép tự động, vui lòng bôi đen email.');
    }
    document.body.removeChild(tempInput);
});

// ===== 8. Gửi biểu mẫu liên hệ =====
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

if (contactForm) {
    contactForm.addEventListener('submit', async e => {
        e.preventDefault();
        const submitBtn = document.getElementById('submit-btn');
        const originalHTML = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i><span>Đang gửi...</span>';

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                contactForm.reset();
                formFeedback.classList.remove('hidden');
                showToast('Cảm ơn bạn! Tin nhắn đã được gửi thành công.');
            } else {
                showToast('Gửi thất bại! Vui lòng kiểm tra lại và thử sau.');
            }
        } catch (error) {
            showToast('Lỗi kết nối mạng! Vui lòng thử lại sau.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalHTML;
        }
    });
}

// ===== 9. Album ảnh xếp chồng =====
// Đổi src thành đường dẫn ảnh thật của bạn. Thêm hoặc bớt dòng tùy ý.
const albumPhotos = [
    { src: 'images/anh_3.jpg', cap: 'Buổi học cuối cùng môn GDTC' },
    { src: 'images/anh_4.jpg', cap: 'Team đánh giải liên quân' },
    { src: 'images/anh_5.jpg', cap: 'Anh em cây khế' },
    { src: 'images/anh_6.jpg', cap: 'Ngày ra quân' }
];

(function () {
    const stage = document.getElementById('deck-stage');
    const wrap = document.getElementById('deck-wrap');
    const album = document.getElementById('deck-album');
    const grid = document.getElementById('album-grid');
    const count = document.getElementById('deck-count');
    const total = albumPhotos.length;
    const rotations = [0, -3, 3, -5];
    let current = 0;

    stage.innerHTML = albumPhotos.map(p => `
        <span class="deck-card">
            <img src="${p.src}" alt="${p.cap}">
            <span class="deck-caption">${p.cap}</span>
        </span>
    `).join('');
    const cards = stage.querySelectorAll('.deck-card');

    function layout() {
        cards.forEach((card, i) => {
            const pos = i - current;
            if (pos < 0) {
                card.style.transform = 'translateX(130%) rotate(18deg)';
                card.style.opacity = '0';
            } else {
                const q = Math.min(pos, 3);
                card.style.transform = `translateY(${q * 10}px) scale(${1 - q * 0.05}) rotate(${rotations[q]}deg)`;
                card.style.opacity = pos > 3 ? '0' : '1';
            }
            card.style.zIndex = String(total - i);
        });
        count.textContent = `${Math.min(current + 1, total)} / ${total}`;
    }

    function showAlbum() {
        wrap.classList.add('hidden');
        album.classList.remove('hidden');
        document.querySelector('.about-grid').classList.add('is-album');
        grid.innerHTML = albumPhotos.map((p, i) => `
            <div class="album-tile" style="transition-delay:${i * 0.1}s">
                <img src="${p.src}" alt="${p.cap}">
                <span class="deck-caption">${p.cap}</span>
            </div>
        `).join('');
        requestAnimationFrame(() => requestAnimationFrame(() => {
            grid.querySelectorAll('.album-tile').forEach(tile => tile.classList.add('is-in'));
        }));
    }

    stage.addEventListener('click', () => {
        if (current >= total) return;
        current++;
        layout();
        if (current === total) setTimeout(showAlbum, 550);
    });

    document.getElementById('deck-reset').addEventListener('click', () => {
        current = 0;
        album.classList.add('hidden');
        document.querySelector('.about-grid').classList.remove('is-album');
        wrap.classList.remove('hidden');
        layout();
    });
    layout();
})();
// ===== 10. Ảnh từng giai đoạn: bấm để xem ảnh tiếp theo =====
document.querySelectorAll('.stage-photos').forEach(box => {
    const imgs = box.querySelectorAll('img');
    if (imgs.length === 0) { box.classList.add('hidden'); return; }   // khung chưa có ảnh thì ẩn đi

    const cap = box.querySelector('.stage-cap');
    const count = box.querySelector('.stage-count');
    let index = 0;

    function show() {
        box.classList.add('is-ready');
        imgs.forEach((img, i) => img.classList.toggle('is-active', i === index));
        cap.textContent = imgs[index].alt;
        count.textContent = imgs.length > 1 ? `${index + 1} / ${imgs.length} · Bấm để xem tiếp` : '';
    }

    box.disabled = imgs.length < 2;           // chỉ có 1 ảnh thì không cần bấm
    box.addEventListener('click', () => {
        index = (index + 1) % imgs.length;    // hết ảnh thì quay lại ảnh đầu
        show();
    });
    show();
});