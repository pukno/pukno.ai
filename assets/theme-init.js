const systemThemeQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
let preferredTheme;
try {
    const saved = localStorage.getItem('pukno-theme');
    if (saved === 'dark' || saved === 'light') preferredTheme = saved;
} catch (_) { /* System detection still works without storage. */ }

const resolveTheme = () => preferredTheme || (systemThemeQuery?.matches ? 'dark' : 'light');
document.documentElement.dataset.theme = resolveTheme();
document.querySelector('meta[name="theme-color"]').content = resolveTheme() === 'dark' ? '#090909' : '#ffffff';
