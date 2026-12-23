const toggle = document.querySelector('.theme-toggle');
function refreshTheme() {
    const theme = resolveTheme();
    document.documentElement.dataset.theme = theme;
    const light = theme === 'light';
    document.querySelector('meta[name="theme-color"]').content = light ? '#ffffff' : '#090909';
    toggle.title = light ? 'Switch to dark mode' : 'Switch to light mode';
    toggle.setAttribute('aria-label', toggle.title);
    document.querySelectorAll('[data-light-src]').forEach(img => {
        img.src = light ? img.dataset.lightSrc : img.dataset.darkSrc;
    });
}
refreshTheme();
systemThemeQuery?.addEventListener('change', refreshTheme);
toggle.addEventListener('click', () => {
    preferredTheme = resolveTheme() === 'light' ? 'dark' : 'light';
    refreshTheme();
    try { localStorage.setItem('pukno-theme', preferredTheme); } catch { /* Storage is optional. */ }
});

const search = document.querySelector('.kb-search input');
const menu = document.querySelector('.kb-menu');
const links = document.querySelector('#kb-links');
const empty = document.querySelector('.kb [role="status"]');
const all = document.createElement('button');
all.textContent = 'All guides';
all.setAttribute('aria-current', 'page');
links.append(all);
const groups = Array.from(document.querySelectorAll('.kb-group'), group => {
    const heading = document.createElement('strong');
    heading.textContent = group.querySelector('h2').textContent;
    links.append(heading);
    const cards = group.querySelectorAll('article');
    const topics = Array.from(cards, card => {
        const guide = card.querySelector('.kb-guide');
        const id = guide.pathname.split('/').pop().replace('.html', '');
        const { label, icon } = guideDirectory[id] || { label: guide.querySelector('h3').textContent, icon: 'book' };
        const link = document.createElement('a');
        link.href = guide.href;
        link.textContent = label;
        links.append(link);
        if (cards.length === 1) card.classList.add('kb-feature');
        if (guideVideos[id]) {
            const poster = document.createElement('a');
            poster.className = 'kb-video';
            poster.href = guide.href + '#video';
            poster.setAttribute('aria-label', 'Watch video: ' + label);
            poster.innerHTML = `<img src="${guideVideos[id].poster}" width="1280" height="720" alt=""><span>▶ Watch video</span>`;
            card.prepend(poster);
        } else {
            const art = document.createElement('div');
            art.className = 'kb-icon';
            art.setAttribute('aria-hidden', 'true');
            art.innerHTML = `<i class="fa-solid fa-${icon}"></i>`;
            card.prepend(art);
        }
        const text = [heading.textContent, label, card.textContent].join(' ').toLowerCase();
        return { card, link, text };
    });
    return { group, heading, topics };
});
function filterTopics() {
    const words = search.value.toLowerCase().trim().split(/\s+/);
    empty.hidden = false;
    for (const { group, heading, topics } of groups) {
        for (const { card, link, text } of topics) {
            card.hidden = link.hidden = !words.every(word => text.includes(word));
        }
        group.hidden = heading.hidden = topics.every(topic => topic.card.hidden);
        if (!group.hidden) empty.hidden = true;
    }
}
menu.onclick = () => menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
all.onclick = () => {
    search.value = '';
    filterTopics();
    menu.setAttribute('aria-expanded', 'false');
    window.scrollTo(0, 0);
};
search.parentElement.hidden = document.querySelector('.kb-sidebar').hidden = false;
search.addEventListener('input', filterTopics);
// Keep the directory position even when returning via the guide's own back link.
const stateKey = 'pukno-directory';
try {
    const saved = JSON.parse(sessionStorage.getItem(stateKey));
    if (saved && document.referrer.includes('/guides/')) {
        search.value = saved.query;
        requestAnimationFrame(() => window.scrollTo(0, saved.top));
    }
} catch { /* Storage is optional. */ }
window.addEventListener('pagehide', () => {
    try { sessionStorage.setItem(stateKey, JSON.stringify({ query: search.value, top: scrollY })); } catch {}
});
filterTopics();
