// Local examples only. Keywords stand in for semantic and visual retrieval.
function createProductSearch(panel, t, icon, showTimelineEvent) {
    const memory = t('Memory','Μνήμη'), event = t('Event','Συμβάν'), content = t('Content','Περιεχόμενο');
    const records = [
        {title:t('Release notes · Atlas','Σημειώσεις έκδοσης · Atlas'), app:'Notes', start:915, age:0, type:content,
            excerpt:t('New sidebar, clearer labels and keyboard shortcuts.','Νέα πλευρική στήλη, σαφέστερες ετικέτες και συντομεύσεις πληκτρολογίου.'),
            keywords:'launch update navigation notes έκδοση ενημέρωση σημειώσεις', source:'Notes / Atlas', similarity:94},
        {title:t('Atlas · Preview','Atlas · Προεπισκόπηση'), app:'Safari', start:855, age:0, type:event,
            excerpt:t('Atlas dashboard with a blue navigation sidebar and project cards.','Πίνακας Atlas με μπλε πλευρική στήλη πλοήγησης και κάρτες έργων.'),
            keywords:'design website layout preview design review σχεδιασμός ιστοσελίδα', source:'https://atlas.example/preview', similarity:89},
        {title:'#atlas-release', app:'Slack', start:895, age:0, type:event,
            excerpt:t('All checks passed. Ready to share with the team.','Οι έλεγχοι ολοκληρώθηκαν. Έτοιμο για κοινοποίηση στην ομάδα.'),
            keywords:'launch testing release team έκδοση δοκιμές ομάδα', source:'Slack / Atlas'},
        {title:t('Design review','Αξιολόγηση σχεδιασμού'), app:'Notes', start:690, age:0, type:content,
            excerpt:t('Check keyboard navigation, contrast and focus states.','Έλεγχος πλοήγησης με πληκτρολόγιο, αντίθεσης και εστίασης.'),
            keywords:'atlas accessibility design keyboard προσβασιμότητα σχεδιασμός', source:'Notes / Atlas', similarity:82},
        {title:t('Athens trip · ferry options','Ταξίδι στην Αθήνα · δρομολόγια πλοίων'), app:'Safari', start:640, age:12, type:content,
            excerpt:t('Compare morning ferries from Piraeus to Naxos and hotels near the port.','Σύγκριση πρωινών δρομολογίων από Πειραιά προς Νάξο και ξενοδοχείων κοντά στο λιμάνι.'),
            keywords:'travel vacation trip athens ferry sea ταξίδι Αθήνα διακοπές πλοίο', source:'https://travel.example/naxos', similarity:91},
        {title:t('Atlas project kickoff','Έναρξη έργου Atlas'), age:19, start:570, type:memory,
            excerpt:t('The team decided to test the new sidebar before launch.','Η ομάδα αποφάσισε να δοκιμάσει τη νέα πλευρική στήλη πριν από την κυκλοφορία.'),
            keywords:'release plan meeting design συνάντηση πλάνο σχεδιασμός', source:'Atlas'},
        {title:t('Travel preferences','Ταξιδιωτικές προτιμήσεις'), age:46, start:810, type:memory,
            excerpt:t('For trips to the islands, prefer a morning ferry and a hotel near the port.','Για ταξίδια στα νησιά, προτίμηση σε πρωινό πλοίο και ξενοδοχείο κοντά στο λιμάνι.'),
            keywords:'athens travel trip vacation ferry Αθήνα ταξίδι διακοπές', source:t('Summer plans','Καλοκαιρινά σχέδια')}
    ];
    const categories = {Safari:[t('Web Browser','Περιηγητής'),'#F59E0B'], Notes:[t('Note Taking','Σημειώσεις'),'#84CC16'], Slack:[t('Messaging','Μηνύματα'),'#22C55E']};
    const filters = [t('All','Όλα'),t('Memories & events','Μνήμες και συμβάντα'),t('Snapshots','Στιγμιότυπα')];
    const hint = t('Search memories, events and snapshots','Αναζήτηση σε μνήμες, συμβάντα και στιγμιότυπα');
    const examples = ['Atlas',t('Design','Σχεδιασμός'),t('Travel','Ταξίδι')];
    const methods = [t('Words','Λέξεις'),t('Text meaning','Νόημα κειμένου'),t('Snapshot similarity','Ομοιότητα στιγμιότυπων')];
    panel.innerHTML = `<div class="pq-strip"><label>${icon('search')}<input type="search" placeholder="${hint}" aria-label="${hint}"></label>
        <div>${filters.map((label,i) => `<button type="button" data-filter="${i}" aria-pressed="${i === 0}">${label}</button>`).join('')}</div>
        <select aria-label="${t('Date range','Χρονικό διάστημα')}"><option value="0">${t('All time','Όλο το διάστημα')}</option><option value="7">${t('Past 7 days','Τελευταίες 7 ημέρες')}</option><option value="30">${t('Past 30 days','Τελευταίες 30 ημέρες')}</option></select>
        <label title="${t('Light search','Ελαφριά αναζήτηση')}">${t('Light','Ελαφριά')}<input type="checkbox" role="switch" checked></label></div>
        <div class="pq-status" role="status"></div><div class="pq-list"></div><div class="pq-view" hidden></div>`;
    const find = selector => panel.querySelector(selector);
    const query = find('[type=search]'), light = find('[type=checkbox]'), days = find('select');
    const status = find('.pq-status'), list = find('.pq-list'), viewer = find('.pq-view');
    let filter = 0, timer, results = [], opener;
    const normal = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/ς/g,'σ');
    function stamp(row) {
        const date = new Date();
        date.setDate(date.getDate()-row.age);
        date.setHours(Math.floor(row.start/60),row.start%60,0,0);
        return date.toLocaleDateString(t('en-US','el-GR'),{month:'short',day:'2-digit',year:'numeric'})+' · '+date.toTimeString().slice(0,5);
    }
    function snapshot(row) {
        return `<div class="pq-paper ${row.app === 'Safari' ? 'pq-web' : ''}"><small>● ● ●　${row.app}</small><b>${row.title}</b><span>${row.excerpt}</span><i></i><i></i><i></i></div>`;
    }
    function card({row,lanes},i) {
        const category = categories[row.app];
        const badges = lanes.map(l => `<span title="${methods[l]}">${['Aa','≈',row.similarity+'%'][l]}</span>`).join('');
        const image = row.app ? `<img alt="${row.app}" src="assets/timeline/${row.app.toLowerCase()}.png">` : icon('file-earmark-text');
        const thumb = row.similarity ? `<button type="button" class="pq-thumb" data-view="${i}" aria-label="${t('Open snapshot','Άνοιγμα στιγμιότυπου')}: ${row.title}">${snapshot(row)}</button>` : `<div class="pq-thumb">${icon(row.app ? 'window' : 'file-earmark-text')}</div>`;
        return `<div class="pq-card"><div class="pq-head"><small>${i+1}</small>${thumb}<div><div class="pq-title">${image}<b>${row.title}</b><time>${stamp(row)}</time></div>
            <div class="pq-tags">${category ? `<i style="background:${category[1]}"></i>${category[0]}` : ''}${badges}</div><div class="pq-tags"><span>${row.type}</span></div></div></div>
            <div class="pq-body">${t('Excerpt','Απόσπασμα')}: ${row.excerpt}<small>${t('Source','Πηγή')}: ${row.source}</small>
            ${!row.age ? `<button type="button" data-jump="${row.start}" title="${t('Show in Timeline','Εμφάνιση στο Χρονολόγιο')}" aria-label="${t('Show in Timeline','Εμφάνιση στο Χρονολόγιο')}">${icon('clock-history')}</button>` : ''}</div>
            <details><summary aria-label="${t('Show details','Εμφάνιση λεπτομερειών')}">${icon('chevron-down')}${icon('chevron-up')}</summary>
            <b>${t('Matched items','Αντιστοιχισμένα στοιχεία')} · 1</b><div>${row.type} · ${row.title}</div><small>${lanes.map(l => methods[l]).join(' · ')}</small>
            ${lanes.includes(2) ? t('Visual similarity is not verification.','Η οπτική ομοιότητα δεν αποτελεί επαλήθευση.') : ''}</details></div>`;
    }
    function search() {
        clearTimeout(timer);
        list.scrollTop = 0;
        const text = normal(query.value.trim());
        if (!text) {
            status.textContent = t('Find words, remembered activity, or visually similar snapshots. The All filter always includes snapshot search.','Βρες λέξεις, αποθηκευμένη δραστηριότητα ή οπτικά παρόμοια στιγμιότυπα. Το φίλτρο «Όλα» περιλαμβάνει πάντα αναζήτηση στιγμιότυπων.');
            list.innerHTML = `<div class="pq-examples">${t('Try','Δοκίμασε')}: ${examples.map((label,i) => `<button type="button" data-example="${i}">${label}</button>`).join('')}</div>`;
            return;
        }
        const words = text.split(/\s+/);
        results = [];
        for (const row of records) {
            if (+days.value && row.age >= +days.value) continue;
            const indexed = normal([row.title,row.app,row.excerpt,row.source].join(' '));
            const context = indexed+' '+normal(row.keywords);
            const exact = words.every(w => indexed.includes(w));
            const related = words.every(w => context.includes(w));
            const lanes = [];
            if (filter !== 2 && exact) lanes.push(0);
            if (filter !== 2 && related && (!light.checked || !exact)) lanes.push(1);
            if (filter !== 1 && row.similarity && related) lanes.push(2);
            if (lanes.length) results.push({row,lanes,score:(normal(row.title).includes(text) ? 4 : 0)+(exact ? 2 : 0)+(lanes.includes(2) ? row.similarity/100 : 0)});
        }
        results.sort((a,b) => b.score-a.score || a.row.age-b.row.age);
        const counts = methods.map((label,i) => `${label} (${results.filter(r => r.lanes.includes(i)).length})`).filter((_,i) => filter === 0 || (filter === 2 ? i === 2 : i !== 2));
        status.textContent = results.length ? `${results.length} ${t('ranked results','ταξινομημένα αποτελέσματα')} · ${counts.join(' · ')}` : t('No matches. Try different words or a wider date range.','Δεν βρέθηκαν αποτελέσματα. Δοκίμασε άλλες λέξεις ή μεγαλύτερο χρονικό διάστημα.');
        list.innerHTML = results.map(card).join('');
    }
    function close() {
        viewer.hidden = true;
        list.inert = find('.pq-strip').inert = false;
        viewer.replaceChildren();
        opener?.focus({preventScroll:true});
    }
    function preview(row,button) {
        opener = button;
        viewer.innerHTML = `<div>${icon('image')}${row.title} · ${stamp(row)}<button type="button" data-dismiss aria-label="${t('Close','Κλείσιμο')}">${icon('x-lg')}</button></div><div class="pq-canvas">${snapshot(row)}</div><small>${t('Scroll to zoom · Drag to pan · Visual similarity is not verification','Κύλιση για μεγέθυνση · Σύρε για μετακίνηση · Η οπτική ομοιότητα δεν αποτελεί επαλήθευση')}</small>`;
        list.inert = find('.pq-strip').inert = true;
        viewer.hidden = false;
        viewer.querySelector('button').focus({preventScroll:true});
        const canvas = find('.pq-canvas');
        let zoom = 1;
        canvas.onwheel = e => {
            e.preventDefault();
            zoom = Math.max(1,Math.min(3,zoom-Math.sign(e.deltaY)*0.25));
            canvas.firstElementChild.style.width = `${zoom*100}%`;
            canvas.firstElementChild.style.fontSize = `${zoom*2.8}cqw`;
        };
        canvas.onpointerdown = e => canvas.setPointerCapture(e.pointerId);
        canvas.onpointermove = e => {
            if (canvas.hasPointerCapture(e.pointerId)) canvas.scrollBy(-e.movementX,-e.movementY);
        };
    }
    query.oninput = () => {
        clearTimeout(timer);
        if (!query.value.trim()) return search();
        list.replaceChildren();
        status.textContent = t('Searching…','Αναζήτηση…');
        timer = setTimeout(search,225);
    };
    light.onchange = days.onchange = search;
    list.addEventListener('toggle',e => {
        e.target.querySelector('summary').setAttribute('aria-label',e.target.open ? t('Hide details','Απόκρυψη λεπτομερειών') : t('Show details','Εμφάνιση λεπτομερειών'));
        if (e.target.open) list.querySelectorAll('details[open]').forEach(other => { if (other !== e.target) other.open = false; });
    },true);
    panel.onkeydown = e => {
        if (e.key === 'Escape' && !viewer.hidden) close();
        else if (e.metaKey && e.key === 'f') { e.preventDefault(); query.focus(); }
        else if (e.target === query && e.key === 'Enter' && !e.isComposing) search();
    };
    panel.onclick = e => {
        const button = e.target.closest('button');
        if (!button) return;
        const data = button.dataset;
        if ('dismiss' in data) return close();
        if (data.jump) return showTimelineEvent(Number(data.jump));
        if (data.view) return preview(results[data.view].row,button);
        if (data.example) query.value = examples[data.example];
        if (data.filter) {
            filter = Number(data.filter);
            panel.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed',b === button));
        }
        search();
    };
    search();
}
