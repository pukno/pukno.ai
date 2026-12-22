function createProductTimeline(panel, t, icon) {
    const kinds = {
        Idle: [t('Idle','Αδράνεια'),'#CBD5E1'], Code: [t('Code Editor','Επεξεργαστής κώδικα'),'#3B82F6'],
        Mail: [t('Mail','Αλληλογραφία'),'#6366F1'], Chat: [t('Messaging','Μηνύματα'),'#22C55E'],
        Notes: [t('Note Taking','Σημειώσεις'),'#84CC16'], Private: [t('Private','Ιδιωτικό'),'#CBD5E1'],
        Web: [t('Web Browser','Περιηγητής'),'#F59E0B']
    };
    const apps = {Zed:'Code', Safari:'Web', Slack:'Chat', Notes:'Notes', Mail:'Mail', Idle:'Idle'};
    const appIcon = app => app === 'Idle' ? icon('clock') : `<img alt="" src="assets/timeline/${app.toLowerCase()}.png">`;
    const events = [
        [540,25,'Mail',t('Launch checklist','Λίστα ελέγχου κυκλοφορίας'),t('Confirm the release date and review the final copy.','Επιβεβαίωση ημερομηνίας και τελικός έλεγχος κειμένων.')],
        [565,40,'Safari',t('Accessibility guidelines','Οδηγίες προσβασιμότητας'),'','https://design.example/accessibility'],
        [605,70,'Zed','navigation.ts · Atlas','export const navigation = ["Home", "Projects", "Library"];'],
        [675,15,'Slack','#atlas-design',t('The new navigation is ready for review.','Η νέα πλοήγηση είναι έτοιμη για έλεγχο.')],
        [690,35,'Notes',t('Design review','Αξιολόγηση σχεδιασμού'),t('Check keyboard navigation, contrast and focus states.','Έλεγχος πλοήγησης με πληκτρολόγιο, αντίθεσης και εστίασης.')],
        [725,45,'Idle',kinds.Idle[0]],
        [770,20,'Safari',t('Personal appointments','Προσωπικά ραντεβού'),'','',true],
        [790,65,'Zed','sidebar.css · Atlas','.sidebar { display: flex; flex-direction: column; }'],
        [855,40,'Safari',t('Atlas · Preview','Atlas · Προεπισκόπηση'),'','https://atlas.example/preview'],
        [895,20,'Slack','#atlas-release',t('All checks passed. Ready to share with the team.','Οι έλεγχοι ολοκληρώθηκαν. Έτοιμο για κοινοποίηση στην ομάδα.')],
        [915,35,'Notes',t('Release notes · Atlas','Σημειώσεις έκδοσης · Atlas'),t('New sidebar, clearer labels and keyboard shortcuts.','Νέα πλευρική στήλη, σαφέστερες ετικέτες και συντομεύσεις πληκτρολογίου.')],
        [950,15,'Mail',t('Weekly update','Εβδομαδιαία ενημέρωση'),t('Atlas is ready for the next round of testing.','Το Atlas είναι έτοιμο για τον επόμενο κύκλο δοκιμών.')]
    ].map(([start,minutes,app,title,text,url,privateMode],id) => ({id,start,end:start+minutes,minutes,app,title,text,url,privateMode,kind:apps[app]}));
    const pad = n => String(n).padStart(2,'0');
    const time = m => `${pad(Math.floor(m/60))}:${pad(Math.floor(m%60))}`;
    const duration = m => [m >= 60 && `${Math.floor(m/60)}${t('h','ω')}`,m%60 && `${m%60}${t('m','λ')}`].filter(Boolean).join(' ');
    const iso = date => date.toISOString().slice(0,10);
    const now = new Date();
    const today = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
    const zooms = {active:t('Active hours','Ώρες δραστηριότητας'),full:t('Full day','Ολόκληρη μέρα'),'12h':'12h','4h':'4h','2h':'2h','1h':'1h','30m':'30m'};
    const widths = {'12h':720,'4h':240,'2h':120,'1h':60,'30m':30};
    const options = obj => Object.entries(obj).map(([key,label]) => `<option value="${key}">${label}</option>`).join('');
    const tool = (key,label,image) => `<button type="button" data-time="${key}" title="${label}" aria-label="${label}">${image ? icon(image) : label}</button>`;
    const searchLabel = t('Search titles, apps, URLs…  ⌘F','Αναζήτηση τίτλων, εφαρμογών, URL…  ⌘F');
    const allKinds = t('All kinds','Όλοι οι τύποι'), allApps = t('All apps','Όλες οι εφαρμογές');
    const zoomLabel = t('Zoom','Μεγέθυνση');
    panel.innerHTML = `<small class="pt-hints">${t('⌘← ⌘→ day　 ⌘T today　 ⌘+ ⌘− zoom　 ⌘0 active hours　 ⌘F search','⌘← ⌘→ μέρα　 ⌘T σήμερα　 ⌘+ ⌘− μεγέθυνση　 ⌘0 ώρες δραστηριότητας　 ⌘F αναζήτηση')}</small>
        <div class="pt-box pt-tools"><div class="pt-line">
            <div class="pt-line">${tool('prev',t('Previous day','Προηγούμενη μέρα'),'chevron-left')}<input type="date" aria-label="${t('Date','Ημερομηνία')}" value="${today}">${tool('next',t('Next day','Επόμενη μέρα'),'chevron-right')}${tool('today',t('Today','Σήμερα'))}</div>
            <div class="pt-line pt-window" hidden>${tool('earlier',t('Move time window backward','Νωρίτερα'),'chevron-left')}<span></span>${tool('later',t('Move time window forward','Αργότερα'),'chevron-right')}</div>
            <div class="pt-line">${zoomLabel}${tool('minus',t('Zoom out','Σμίκρυνση'))}<select class="pt-zoom" aria-label="${zoomLabel}">${options(zooms)}</select>${tool('plus',t('Zoom in','Μεγέθυνση'))}${tool('keys',t('Keyboard shortcuts','Συντομεύσεις πληκτρολογίου'),'keyboard')}</div></div>
            <small class="pt-keys" hidden>${t('↑ ↓ Previous / next row　 Esc Close details','↑ ↓ Προηγούμενη / επόμενη γραμμή　 Esc Κλείσιμο λεπτομερειών')}</small>
            <div class="pt-line pt-filters"><label>${icon('search')}<input type="search" aria-label="${searchLabel}" placeholder="${searchLabel}"></label>
            <label>${icon('tag')}<select class="pt-kind" aria-label="${allKinds}"></select></label><label>${icon('grid')}<select class="pt-app" aria-label="${allApps}"></select></label>
            ${tool('private',t('Only Private Mode events','Μόνο συμβάντα ιδιωτικής λειτουργίας'),'lock')}${tool('clear',t('Clear','Καθαρισμός'))}</div></div>
        <div class="pt-summary"></div><div class="pt-box pt-strip"></div>
        <div class="pt-work"><div class="pt-feed"></div><div class="pt-box pt-detail" hidden></div></div>`;
    const find = selector => panel.querySelector(selector);
    const control = key => find(`[data-time="${key}"]`);
    const date = find('[type=date]'), query = find('[type=search]'), kind = find('.pt-kind'), app = find('.pt-app'), zoom = find('.pt-zoom');
    const feed = find('.pt-feed'), detail = find('.pt-detail');
    control('plus').textContent = '+';
    control('minus').textContent = '−';
    let day, matches, selected, privateOnly = false, first, last, from, to;
    const categories = rows => Object.keys(kinds).filter(k => rows.some(e => k === 'Private' ? e.privateMode : e.kind === k));
    const byKind = e => (!privateOnly || e.privateMode) && (!kind.value || (kind.value === 'Private' ? e.privateMode : kind.value === e.kind));
    function changeDay(value) {
        date.value = value || today;
        const offset = (Date.parse(today)-date.valueAsNumber)/86400000;
        day = offset === 0 ? events : offset === 1 ? events.slice(0,9) : offset === 2 ? events.slice(2,7) : [];
        first = day.length ? Math.floor(day[0].start/60)*60 : 0;
        last = day.length ? Math.ceil(day[day.length-1].end/60)*60 : 1440;
        kind.innerHTML = options({'':allKinds,...Object.fromEntries(categories(day).map(k => [k,kinds[k][0]]))});
        zoom.value = 'active'; from = first; to = last;
        clear();
    }
    function clear() {
        query.value = kind.value = app.value = '';
        privateOnly = false;
        filter();
    }
    function filter() {
        const previous = app.value;
        const names = [...new Set(day.filter(byKind).map(e => e.app))].filter(a => a !== 'Idle').sort();
        app.innerHTML = options({'':allApps,...Object.fromEntries(names.map(a => [a,a]))});
        if (names.includes(previous)) app.value = previous;
        app.disabled = !names.length;
        const term = query.value.trim().toLowerCase();
        matches = day.filter(e => byKind(e) && (!app.value || app.value === e.app) && [e.title,e.app,e.url].join(' ').toLowerCase().includes(term)).reverse();
        selected = null;
        control('private').setAttribute('aria-pressed',privateOnly);
        control('private').innerHTML = icon(privateOnly ? 'lock-fill' : 'lock');
        control('clear').disabled = !(privateOnly || term || app.value || kind.value);
        summary(); strip(); list();
    }
    function summary() {
        const active = day.filter(e => e.kind !== 'Idle');
        const totals = key => {
            const counts = {};
            for (const e of active) counts[e[key]] = (counts[e[key]] || 0) + e.minutes;
            return Object.entries(counts).sort((a,b) => b[1]-a[1]);
        };
        const total = active.reduce((sum,e) => sum+e.minutes,0);
        const bars = totals('kind').map(([k,m]) => `<i style="flex:${m};background:${kinds[k][1]}" title="${kinds[k][0]} · ${duration(m)} · ${Math.round(m/total*100)}%"></i>`).join('');
        const chips = totals('app').slice(0,5).map(([a,m]) => `<button type="button" data-app="${a}" aria-pressed="${app.value === a}">${appIcon(a)}${a} <small>${duration(m)}</small></button>`).join('');
        find('.pt-summary').innerHTML = total ? `<div class="pt-line">${t('Active','Ενεργός χρόνος')} <b>${duration(total)}</b><div class="pt-bar">${bars}</div></div><div class="pt-line">${chips}</div>` : '';
    }
    function setZoom(level,anchor) {
        zoom.value = level;
        const width = widths[level];
        if (width) {
            const at = anchor ?? selected?.start ?? from;
            from = Math.max(first,Math.min(last-width,Math.floor(at/width)*width));
            to = Math.min(last,from+width);
        } else {
            from = level === 'full' ? 0 : first;
            to = level === 'full' ? 1440 : last;
        }
        strip();
    }
    function step(inward) {
        const levels = ['full','active',...Object.keys(widths).filter(k => k === zoom.value || widths[k] < last-first)];
        const next = levels[levels.indexOf(zoom.value)+(inward ? 1 : -1)];
        if (next) setZoom(next);
    }
    function strip() {
        const span = to-from;
        find('.pt-window').hidden = !widths[zoom.value];
        find('.pt-window span').textContent = `${time(from)} – ${time(to)}`;
        control('earlier').disabled = from <= first;
        control('later').disabled = to >= last;
        control('minus').disabled = zoom.value === 'full';
        control('plus').disabled = zoom.value === '30m';
        const visible = day.filter(e => e.start < to && e.end > from);
        const blocks = visible.map(e => {
            const start = Math.max(e.start,from), end = Math.min(e.end,to);
            const label = `${time(e.start)} – ${time(e.end)} · ${e.app === 'Idle' ? kinds.Idle[0] : e.app} · ${e.title}`;
            return `<button type="button" data-event="${e.id}" title="${label}" aria-label="${label}" aria-pressed="${selected === e}" ${matches.includes(e) ? '' : 'disabled'} class="${e.privateMode ? 'pt-private' : ''}" style="left:${100*(start-from)/span}%;width:${100*(end-start)/span}%;background:${kinds[e.kind][1]}"><span>${e.privateMode ? '🔒 ' : ''}${e.title}</span></button>`;
        }).join('');
        const ruler = [0,1,2,3,4].map(i => `<span>${time(from+span*i/4)}</span>`).join('');
        const legend = categories(visible).map(k => `<button type="button" data-kind="${k}" aria-pressed="${kind.value === k}"><i style="--dot:${kinds[k][1]}"></i>${kinds[k][0]}</button>`).join('');
        find('.pt-strip').innerHTML = `<div class="pt-track">${blocks || t('No activity for this day.','Καμία δραστηριότητα αυτή τη μέρα.')}</div><div class="pt-ruler">${ruler}</div><div class="pt-legend">${legend}</div><small>${visible.length} ${t('intervals','διαστήματα')}</small>`;
    }
    function list() {
        let hour = -1;
        const rows = matches.map(e => {
            const h = Math.floor(e.start/60);
            const heading = h !== hour ? `<small class="pt-hour">${time(h*60)}</small>` : '';
            hour = h;
            const meta = e.kind === 'Idle' ? t('Away from the computer','Μακριά από τον υπολογιστή') : `${e.app} · ${kinds[e.kind][0]}`;
            return `${heading}<button type="button" data-event="${e.id}" aria-pressed="false"><time>${time(e.start)}</time>${appIcon(e.app)}<span>${e.title}<small><i style="--dot:${kinds[e.kind][1]}"></i>${meta} ${e.privateMode ? icon('lock') : e.text ? icon('file-earmark-text') : ''}</small></span><time>${duration(e.minutes)}</time>${icon('chevron-right')}</button>`;
        }).join('');
        const count = control('clear').disabled ? '' : `${matches.length} ${t('of','από')} `;
        const empty = day.length ? t('No events on this day match the filters.','Δεν βρέθηκαν συμβάντα με αυτά τα φίλτρα.') + tool('clear',t('Clear filters','Καθαρισμός φίλτρων')) : t('No activity captured on this date.','Δεν καταγράφηκε δραστηριότητα αυτή τη μέρα.') + tool('prev',t('‹ Previous day','‹ Προηγούμενη μέρα'));
        feed.innerHTML = `<div class="pt-line"><strong>${t('Events','Συμβάντα')}</strong><small aria-live="polite">${count}${day.length} ${t('events','συμβάντα')}</small></div>${rows || empty}`;
        feed.scrollTop = 0;
        detail.hidden = true;
    }
    function inspect(e) {
        selected = e;
        panel.querySelectorAll('[data-event]').forEach(b => b.setAttribute('aria-pressed',Number(b.dataset.event) === e?.id));
        detail.hidden = !e;
        if (!e) return;
        if (e.start >= to || e.end <= from) setZoom(zoom.value,e.start);
        const info = e.privateMode ? t('Private Mode: only the app, window title and time are captured for this app.','Ιδιωτική λειτουργία: καταγράφονται μόνο η εφαρμογή, ο τίτλος παραθύρου και η ώρα.') : e.text ? `<b>${t('Extracted content','Περιεχόμενο που εξήχθη')}</b><div class="pt-box">${e.text}</div>` : e.url ? `${icon('link-45deg')} ${e.url}` : t('Away from the computer','Μακριά από τον υπολογιστή');
        detail.innerHTML = `<div class="pt-line">${appIcon(e.app)}<b>${e.kind === 'Idle' ? kinds.Idle[0] : e.app}</b>${tool('close',t('Close details','Κλείσιμο λεπτομερειών'),'x-lg')}</div><strong>${e.title}</strong><div>${icon('calendar')} ${date.value}</div><div>${icon('stopwatch')} ${time(e.start)}:00 → ${time(e.end)}:00 · ${duration(e.minutes)}</div><div>${info}</div>`;
        detail.scrollTop = 0;
        if (getComputedStyle(feed).overflow === 'visible') {
                    panel.scrollTop += detail.getBoundingClientRect().top-panel.getBoundingClientRect().top;
                    return;
                }
                const row = feed.querySelector('[aria-pressed=true]');
        const top = row.getBoundingClientRect().top-feed.getBoundingClientRect().top;
        if (top < 0 || top+row.offsetHeight > feed.clientHeight) feed.scrollTop += top;
    }
    function shift(days) {
        const next = new Date(date.valueAsNumber+days*86400000);
        if (next.getUTCFullYear() > 0 && next.getUTCFullYear() <= 9999) changeDay(iso(next));
    }
    date.onchange = () => changeDay(date.value);
    zoom.onchange = () => setZoom(zoom.value);
    query.oninput = kind.onchange = app.onchange = filter;
    panel.onclick = event => {
        const button = event.target.closest('button');
        if (!button || button.disabled) return;
        const data = button.dataset;
        if (data.event) return inspect(events[Number(data.event)]);
        if (data.kind) { kind.value = kind.value === data.kind ? '' : data.kind; return filter(); }
        if (data.app) {
            const target = app.value === data.app ? '' : data.app;
            if (target && !day.some(e => e.app === target && byKind(e))) {
                kind.value = '';
                if (!day.some(e => e.app === target && byKind(e))) privateOnly = false;
                filter();
            }
            app.value = target;
            return filter();
        }
        switch (data.time) {
            case 'prev': case 'next': return shift(data.time === 'prev' ? -1 : 1);
            case 'today': return changeDay(today);
            case 'clear': return clear();
            case 'private': privateOnly = !privateOnly; return filter();
            case 'close': return inspect(null);
            case 'keys': find('.pt-keys').hidden = !find('.pt-keys').hidden; break;
            case 'plus': case 'minus': return step(data.time === 'plus');
            case 'earlier': case 'later': {
                const width = widths[zoom.value];
                from = Math.max(first,Math.min(last-width,from+(data.time === 'later' ? width : -width)));
                to = from+width;
                strip();
            }
        }
    };
    panel.onkeydown = event => {
        const key = event.key;
        if (event.metaKey) {
            const actions = {ArrowLeft:()=>shift(-1),ArrowRight:()=>shift(1),t:()=>changeDay(today),f:()=>query.focus(),'+':()=>step(true),'=':()=>step(true),'-':()=>step(false),'0':()=>setZoom('active')};
            if (!Object.hasOwn(actions,key)) return;
            event.preventDefault();
            actions[key]();
        } else if (key === 'Escape') inspect(null);
        else if (matches.length && !event.target.matches('input,select') && ['ArrowDown','ArrowUp'].includes(key)) {
            event.preventDefault();
            const index = matches.indexOf(selected)+(key === 'ArrowDown' ? 1 : -1);
            inspect(matches[Math.max(0,Math.min(matches.length-1,index))]);
        }
    };
    changeDay(today);
    return start => {
        changeDay(today);
        inspect(day.find(event => event.start === start));
    };
}
