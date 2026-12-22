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
const groups = document.querySelectorAll('.kb-group');
const empty = document.querySelector('.kb [role="status"]');
function filterTopics() {
    const words = search.value.toLocaleLowerCase().trim().split(/\s+/);
    empty.hidden = false;
    for (const group of groups) {
        const heading = group.querySelector('h2').textContent.toLocaleLowerCase();
        group.hidden = true;
        for (const topic of group.querySelectorAll('article')) {
            const text = heading + ' ' + topic.textContent.toLocaleLowerCase();
            topic.hidden = !words.every(word => text.includes(word));
            if (!topic.hidden) group.hidden = false;
        }
        if (!group.hidden) empty.hidden = true;
    }
}
search.parentElement.hidden = false;
search.addEventListener('input', filterTopics);
filterTopics();
