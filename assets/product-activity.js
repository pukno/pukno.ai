function createProductActivity(panel, t, icon) {
    const apps = [
        {name:'Safari', kind:t('Web Browser','Περιηγητής'), color:'#F59E0B', events:4862, minutes:3855},
        {name:'Zed', kind:t('Code Editor','Επεξεργαστής κώδικα'), color:'#3B82F6', events:3510, minutes:5230},
        {name:'Slack', kind:t('Messaging','Μηνύματα'), color:'#22C55E', events:2198, minutes:1140},
        {name:'Mail', kind:t('Mail','Αλληλογραφία'), color:'#6366F1', events:1642, minutes:875},
        {name:'Notes', kind:t('Note Taking','Σημειώσεις'), color:'#84CC16', events:1026, minutes:1650}
    ];
    const days = 42, sessions = 375;
    const sum = key => apps.reduce((total,app) => total + app[key],0);
    const minutes = sum('minutes'), events = sum('events');
    const ranked = key => [...apps].sort((a,b) => b[key]-a[key]);
    const top = ranked('events')[0];
    const locale = t('en-US','el-GR');
    const number = n => n.toLocaleString(locale);
    const duration = m => [m >= 60 && `${Math.floor(m/60)}${t('h','ω')}`, m%60 && `${m%60}${t('m','λ')}`].filter(Boolean).join(' ');
    const image = app => `<img alt="" src="assets/timeline/${app.name.toLowerCase()}.png">`;
    const category = app => `<small class="pd-kind"><i style="background:${app.color}"></i>${app.kind}</small>`;
    const metric = value => value.replace(/\d+/g, digits => `<b>${digits}</b>`);
    const card = (symbol,label,value,detail) => `<div class="pd-metric"><div><span>${icon(symbol)}</span>${label}</div><div>${value}</div><small>${detail}</small></div>`;
    const stat = (symbol,label,value) => `<div><span>${icon(symbol)}</span><div><small>${label}</small>${value}</div></div>`;
    const daily = (events/days).toLocaleString(locale,{minimumFractionDigits:1,maximumFractionDigits:1});
    const share = app => `${app.kind} · ${duration(app.minutes)} · ${Math.round(100*app.minutes/minutes)}%`;
    const categories = ranked('minutes');
    const labels = {events:t('Events','Συμβάντα'), minutes:t('Time','Χρόνος')};
    panel.innerHTML = `<div class="pd-metrics">
        ${card('stopwatch',t('Total active time','Συνολικός ενεργός χρόνος'),metric(duration(minutes)),t('Time spent in active sessions','Χρόνος σε ενεργές συνεδρίες'))}
        ${card('calendar',t('Active days','Ημέρες δραστηριότητας'),metric(days+t(' days',' ημέρες')),t('Days with captured activity','Ημέρες με καταγεγραμμένη δραστηριότητα'))}
        ${card('graph-up-arrow',t('Average session','Μέση διάρκεια συνεδρίας'),metric(duration(Math.round(minutes/sessions))),t('Typical active session length','Τυπική διάρκεια ενεργής συνεδρίας'))}
        ${card('trophy',t('Most used application','Εφαρμογή με τη μεγαλύτερη χρήση'),`${image(top)}${top.name}${category(top)}`,t('Ranked by captured events','Με βάση τα καταγεγραμμένα συμβάντα'))}
        <div class="pd-stats">${stat('laptop',t('Captured events','Καταγεγραμμένα συμβάντα'),number(events))}${stat('graph-up-arrow',t('Average per day','Μέσος όρος ανά ημέρα'),daily+t(' events',' συμβάντα'))}</div>
        <div class="pd-breakdown"><small>${t('Time by category','Χρόνος ανά κατηγορία')}</small>
            <div class="pd-shares">${categories.map(a => `<i style="flex:${a.minutes};background:${a.color}" title="${share(a)}"></i>`).join('')}</div>
            <div class="pd-legend">${categories.map(a => `<span title="${share(a)}">${category(a)}<time>${duration(a.minutes)}</time></span>`).join('')}</div>
        </div></div>
        <div class="pd-ranking"><div class="pd-rank-title">${t('Top applications','Κορυφαίες εφαρμογές')}<div>${Object.entries(labels).map(([key,label]) => `<button type="button" data-rank="${key}">${label}</button>`).join('')}</div></div>
        <div class="pd-rank-list" aria-live="polite"></div></div>`;
    function render(key) {
        const rows = ranked(key);
        panel.querySelectorAll('[data-rank]').forEach(button => button.setAttribute('aria-pressed',button.dataset.rank === key));
        panel.querySelector('.pd-rank-list').innerHTML = `<div><small>#</small><small>${t('Application','Εφαρμογή')}</small><small>${t('Relative activity','Σχετική δραστηριότητα')}</small><small>${labels[key]}</small></div>` + rows.map((app,i) => {
            const percent = 100*app[key]/rows[0][key];
            return `<div><small>${i+1}</small><div>${image(app)}<div>${app.name}${category(app)}</div></div>
                <div class="pd-relative"><i style="width:${percent}%;background:${app.color}"></i></div>
                <time>${key === 'events' ? number(app.events) : duration(app.minutes)}</time></div>`;
        }).join('');
    }
    panel.onclick = event => {
        const button = event.target.closest('[data-rank]');
        if (button) render(button.dataset.rank);
    };
    render('events');
}
