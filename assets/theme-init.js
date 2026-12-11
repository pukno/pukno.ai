// Restore a saved dark theme before painting; otherwise keep the light default.
try {
    if (localStorage.getItem('pukno-theme') === 'dark') {
        document.documentElement.dataset.theme = 'dark';
        document.querySelector('meta[name="theme-color"]').content = '#090909';
    }
} catch (_) { /* Storage may be unavailable in private or restricted contexts. */ }
