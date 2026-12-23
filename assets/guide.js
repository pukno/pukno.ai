(() => {
    const sidebar = document.createElement('aside');
    sidebar.className = 'kb-sidebar';
    sidebar.innerHTML = `
        <label class="kb-search">
            <svg width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="8" r="6"/><path d="M13 13L19 19"/></svg>
            <input type="search" aria-label="Search guides" placeholder="Search guides">
        </label>
        <button type="button" class="kb-menu" aria-expanded="false" aria-controls="kb-links">Browse guides ☰</button>
        <nav id="kb-links" aria-label="Guide directory">
            <a href="../../../knowledge.html">All guides</a>
            <p role="status" hidden>No matching guides.</p>
        </nav>`;
    const links = sidebar.querySelector('nav');
    const menu = sidebar.querySelector('button');
    const search = sidebar.querySelector('input');
    const empty = sidebar.querySelector('[role=status]');
    const groups = new Map();
    for (const { category, path, title, label } of Object.values(guideDirectory)) {
        if (!groups.has(category)) {
            const heading = document.createElement('strong');
            heading.textContent = category;
            links.append(heading);
            groups.set(category, { heading, topics: [] });
        }
        const link = document.createElement('a');
        link.href = '../../../' + path;
        link.textContent = label;
        if (link.pathname === location.pathname) link.setAttribute('aria-current', 'page');
        links.append(link);
        groups.get(category).topics.push({ link, text: [category, title, label].join(' ').toLowerCase() });
    }
    menu.onclick = () => menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
    search.oninput = () => {
        menu.setAttribute('aria-expanded', 'true');
        const words = search.value.toLowerCase().trim().split(/\s+/);
        empty.hidden = false;
        for (const { heading, topics } of groups.values()) {
            for (const { link, text } of topics) link.hidden = !words.every(word => text.includes(word));
            heading.hidden = topics.every(topic => topic.link.hidden);
            if (!heading.hidden) empty.hidden = true;
        }
    };
    document.querySelector('main').before(sidebar);
})();

(() => {
    const root = document.documentElement;
    const appearance = document.getElementById('appearance');
    const logo = new Image(40, 40);
    logo.alt = '';
    document.querySelector('body > nav a:first-child').prepend(logo);
    const system = matchMedia('(prefers-color-scheme: dark)');
    function updateAppearance() {
        const dark = root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
        logo.src = dark ? '../../../assets/pukno-logo-darkmode.JPG' : '../../../assets/pukno-logo-lightmode.JPG';
        appearance.textContent = dark ? '☼' : '☾';
        appearance.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
        appearance.setAttribute('aria-label', appearance.title);
        appearance.onclick = () => {
            root.dataset.theme = dark ? 'light' : 'dark';
            try { localStorage.setItem('pukno-theme', root.dataset.theme); } catch {}
            updateAppearance();
        };
    }
    updateAppearance();
    system.addEventListener('change', updateAppearance);
    appearance.hidden = false;

    const modes = document.querySelector('.learning-modes');
    const demo = document.getElementById('demo');
    const written = document.getElementById('written');
    const watch = document.getElementById('watch');
    const guide = location.pathname.split('/').pop().replace('.html', '');
    const video = guideVideos[guide];
    if (video) document.getElementById('video').hidden = false;
    modes.hidden = false;

    function selectFormat() {
        const anchor = document.getElementById(location.hash.slice(1));
        const reading = anchor?.id === 'read' || written.contains(anchor);
        const watching = location.hash === '#video' && !!video;
        const selected = watching ? 'video' : reading ? 'read' : 'interactive';
        for (const link of modes.children) {
            if (link.id === selected) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        }
        const setupLink = document.querySelector('.setup-link');
        if (setupLink) setupLink.hidden = reading;
        written.hidden = !reading;
        watch.hidden = !watching;
        demo.hidden = reading || watching;
        if (watching && !watch.firstChild) {
            const player = document.createElement('video');
            player.setAttribute('aria-label', document.querySelector('h1').innerText);
            player.controls = true;
            player.playsInline = true;
            player.preload = 'none';
            player.poster = video.poster;
            player.src = video.src;
            watch.append(player);
            if (video.youtubeId) {
                const external = document.createElement('a');
                external.href = 'https://youtu.be/' + video.youtubeId;
                external.target = '_blank';
                external.rel = 'noopener';
                external.textContent = 'Watch on YouTube ↗';
                watch.append(external);
            }
        } else if (!watching) {
            watch.querySelector('video')?.pause();
            watch.replaceChildren();
        }
        if (!demo.hidden) render();
        if (anchor && (modes.contains(anchor) || written.contains(anchor))) {
            anchor.scrollIntoView({ block: 'start' });
        }
    }
    window.addEventListener('hashchange', selectFormat);
    selectFormat();
})();

