const themeLabels = JSON.parse(document.getElementById("ui-text").textContent);
const themeToggle = document.querySelector('.theme-toggle');
const applyTheme = theme => {
    document.documentElement.dataset.theme = theme;
    const label = theme === 'light' ? themeLabels.dark : themeLabels.light;
    themeToggle.setAttribute('aria-label', label);
    themeToggle.title = label;
    document.querySelector('meta[name="theme-color"]').content = theme === 'light' ? '#ffffff' : '#090909';
    document.querySelectorAll('img[data-light-src]').forEach(img => {
        img.src = theme === 'light' ? img.dataset.lightSrc : img.dataset.darkSrc;
    });
};
applyTheme(resolveTheme());
systemThemeQuery?.addEventListener('change', () => {
    if (!preferredTheme) applyTheme(resolveTheme());
});
themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    preferredTheme = theme;
    applyTheme(theme);
    try { localStorage.setItem('pukno-theme', theme); } catch (_) { /* The toggle still works without storage. */ }
});

