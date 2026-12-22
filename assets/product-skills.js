// A page-local catalogue. Folder names are display text only.
function createProductSkills(panel, t, icon, tryInChat) {
    const agents = ['Lead','Memory','Research','Connectors','Work'];
    const filters = [t('All','Όλα'), t('Built-in','Ενσωματωμένα'), 'PUKNO', t('Shared','Κοινόχρηστα'), t('⚠ Problems','⚠ Προβλήματα')];
    const groups = ['', filters[1].toUpperCase(), t('PUKNO FOLDER','ΦΑΚΕΛΟΣ PUKNO'), t('SHARED','ΚΟΙΝΟΧΡΗΣΤΑ')+' (~/.agents/skills)'];
    const skills = [
        {name:'compare-documents', group:1, agents:[0,1], description:t('Compare attached documents or versions of a draft.','Σύγκρινε συνημμένα έγγραφα ή εκδόσεις ενός προσχεδίου.'), body:t('# Compare documents\n1. Label each attachment by name.\n2. Match sections by topic, not page number.\n3. List changes and omissions with page references.','# Σύγκριση εγγράφων\n1. Δώσε σε κάθε συνημμένο το όνομά του.\n2. Αντιστοίχισε ενότητες ανά θέμα, όχι ανά σελίδα.\n3. Κατάγραψε αλλαγές και παραλείψεις με αναφορές στις σελίδες.')},
        {name:'create-skill', group:1, agents:[0], description:t('Draft a reusable skill for review.','Ετοίμασε μια επαναχρησιμοποιήσιμη δεξιότητα για έλεγχο.'), body:t('# Create a skill\nDescribe when to use the skill. Write clear steps and show the draft for approval.','# Δημιουργία δεξιότητας\nΠεριέγραψε πότε χρησιμοποιείται. Γράψε σαφή βήματα και δείξε το προσχέδιο για έγκριση.')},
        {name:'summarise-document', group:1, agents:[0,1], description:t('Summarise long documents section by section.','Συνόψισε μεγάλα έγγραφα ανά ενότητα.'), body:t('# Summarise a document\nIdentify the headings. Summarise each section and cite the page or slide.','# Σύνοψη εγγράφου\nΕντόπισε τις επικεφαλίδες. Συνόψισε κάθε ενότητα και παράθεσε τη σελίδα ή τη διαφάνεια.')},
        {name:'meeting-notes', group:2, agents:[1], description:t('Turn meeting transcripts into action items.','Μετέτρεψε απομαγνητοφωνήσεις συσκέψεων σε εργασίες.'), body:t('# Meeting notes\n1. List decisions.\n2. Group tasks by owner and include agreed deadlines.','# Σημειώσεις σύσκεψης\n1. Κατάγραψε τις αποφάσεις.\n2. Ομαδοποίησε τις εργασίες ανά υπεύθυνο με τις συμφωνημένες προθεσμίες.')},
        {name:'weekly-review', group:2, agents:[], off:true, description:t('Review the past week.','Κάνε ανασκόπηση της εβδομάδας.'), body:t('# Weekly review\nList milestones, blockers and next steps.','# Εβδομαδιαία ανασκόπηση\nΚατάγραψε ορόσημα, εμπόδια και επόμενα βήματα.')},
        {name:'research-brief', group:3, agents:[2], warning:true, description:t('Prepare a brief with citations.','Ετοίμασε μια αναφορά με παραπομπές.'), body:t('# Research brief\nCompare sources and flag conflicting evidence.','# Ερευνητική αναφορά\nΣύγκρινε πηγές και επισήμανε αντιφατικά στοιχεία.')}
    ];
    const search = t('Search skills…','Αναζήτηση δεξιοτήτων…');
    const cancel = t('Cancel','Ακύρωση'), edit = t('Edit','Επεξεργασία'), add = t('New skill','Νέα δεξιότητα');
    const instructions = t('Instructions','Οδηγίες'), agentLabel = t('Agents','Πράκτορες');
    let selected = skills[0], filter = 0, source = false;
    panel.innerHTML = `<div class="pk-bar"></div><div class="pk-layout"><div class="pk-list"><input type="search" placeholder="${search}" aria-label="${search}"><div class="pk-filters"></div><div class="pk-rows"></div><small>${t('● ok   ⚠ warnings   ○ off   ⊘ shadowed   ✕ not loaded','● εντάξει   ⚠ προειδοποιήσεις   ○ ανενεργό   ⊘ επισκιασμένο   ✕ δεν φορτώθηκε')}</small></div><div class="pk-detail"></div></div>`;
    const find = selector => panel.querySelector(selector);
    const list = find('.pk-list'), query = find('input'), detail = find('.pk-detail'), bar = find('.pk-bar');
    const matches = (s,i) => !i || (i === 4 ? s.warning && !s.off : s.group === i);
    const dot = s => s.off ? '○' : s.warning ? '⚠' : '●';
    const button = (key,label,image,pressed) => `<button type="button" data-skill="${key}" ${pressed == null ? '' : `aria-pressed="${pressed}"`} title="${label}" aria-label="${label}">${image ? icon(image) : label}</button>`;
    function rows() {
        const term = query.value.trim().toLowerCase();
        find('.pk-filters').innerHTML = filters.map((label,i) => button('filter'+i,`${label} (${skills.filter(s => matches(s,i)).length})`,null,i === filter)).join('');
        find('.pk-rows').innerHTML = groups.map((group,i) => {
            const entries = skills.filter(s => s.group === i && matches(s,filter) && `${s.name} ${s.description}`.toLowerCase().includes(term));
            return entries.length ? `<small>${group}</small>` + entries.map(s => `<button type="button" data-skill="${skills.indexOf(s)}" aria-pressed="${s === selected}">${dot(s)} ${s.name}<small>${s.off ? t('(off)','(ανενεργό)') : s.agents.map(a => agents[a]).join(' · ') || t('all','όλοι')}</small></button>`).join('') : '';
        }).join('') || t('No skills match','Δεν βρέθηκαν δεξιότητες');
    }
    function render(notice = '') {
        rows();
        const s = selected, own = s.group === 2;
        const status = s.off ? t('Off','Ανενεργό') : s.warning ? t('1 warning','1 προειδοποίηση') : 'Ok';
        bar.innerHTML = button('list',list.hidden ? t('Show skills','Εμφάνιση δεξιοτήτων') : t('Hide skills','Απόκρυψη δεξιοτήτων'),'layout-sidebar') +
            `${icon('stars')} ${s.name} <small>${dot(s)} ${status} · ${filters[s.group]}</small><span></span>` +
            button('try',t('Try in chat','Δοκιμή στη συνομιλία'),'play') + (own ? button('edit',edit,'pencil') : '') +
            button('copy',own ? t('Duplicate','Αντιγραφή') : t('Duplicate to PUKNO','Αντιγραφή στο PUKNO'),'copy') +
            button('toggle',s.off ? t('Turn on','Ενεργοποίηση') : t('Turn off','Απενεργοποίηση'),s.off ? 'toggle-off' : 'toggle-on') +
            (own ? button('retire',t('Retire…','Απόσυρση…'),'trash') : '') + button('scan',t('Rescan','Νέα σάρωση'),'arrow-clockwise') +
            button('import',t('Import .skill / .zip','Εισαγωγή .skill / .zip'),'box-arrow-in-down') + button('new',add,'plus-lg');
        find('[data-skill=try]').disabled = !!s.off;
        detail.innerHTML = `<div role="status">${notice}</div><div class="pk-line"><strong>${s.name}</strong><small>${filters[s.group]}</small></div><p></p>
            ${s.warning ? `<p>⚠ ${t('Unknown agent ignored','Αγνοήθηκε άγνωστος πράκτορας')}: writer</p>` : ''}
            <div class="pk-line">${agentLabel} ${agents.map((a,i) => `<span>${!s.agents.length || s.agents.includes(i) ? '☑' : '☐'} ${a}</span>`).join('')}</div>
            <div class="pk-line">${t('Licence','Άδεια')}　${s.group === 1 ? t('Proprietary (PUKNO built-in)','Ιδιόκτητη (ενσωματωμένο στο PUKNO)') : '—'}　 ${t('Compatibility','Συμβατότητα')}　—</div>
            <div class="pk-line">${t('Folder','Φάκελος')}　${s.group === 1 ? t('compiled in','ενσωματωμένο') : `~/.${own ? 'pukno' : 'agents'}/skills/${s.name}`}</div>
            <div class="pk-line"><b>${instructions}</b>${button('preview',t('Preview','Προεπισκόπηση'),null,!source)}${button('source',t('Source','Πηγή'),null,source)}</div><div class="pk-body"></div>`;
        detail.querySelector('p').textContent = s.description;
        const body = find('.pk-body');
        if (source) body.textContent = s.body;
        else for (const line of s.body.split('\n')) {
            const node = document.createElement(line.startsWith('# ') ? 'strong' : 'div');
            node.textContent = line.replace(/^# /,'');
            body.append(node);
        }
        body.classList.toggle('pk-source',source);
        detail.scrollTop = 0;
    }
    function editor(mode) {
        const fresh = mode === 'new', editing = mode === 'edit';
        const title = fresh ? add : `${editing ? edit : t('Duplicate','Αντιγραφή')} ${selected.name}`;
        bar.innerHTML = `${icon('pencil-square')} ${title}<span></span>${button('cancel',cancel)}<button type="submit" form="pk-form">${t('Save','Αποθήκευση')}</button>`;
        list.inert = true;
        detail.innerHTML = `<form id="pk-form"><label>${t('Name','Όνομα')}<input name="skill" required maxlength="64" pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="meeting-notes" ${editing ? 'readonly' : ''}></label><small>${t('Lowercase letters, digits and hyphens; max 64 characters','Πεζά λατινικά γράμματα, ψηφία και παύλες· έως 64 χαρακτήρες')}</small>
            <label>${t('Description','Περιγραφή')}<textarea name="description" required maxlength="1024"></textarea></label>
            <div class="pk-line">${agentLabel} ${agents.map((a,i) => `<label><input type="checkbox" value="${i}" ${!fresh && selected.agents.includes(i) ? 'checked' : ''}>${a}</label>`).join('')} ${t('(none ticked = all agents)','(καμία επιλογή = όλοι)')}</div>
            <label>${instructions}<textarea name="body" required rows="9"></textarea></label></form>`;
        const form = find('form'), {skill,description,body} = form.elements;
        if (!fresh) {
            skill.value = selected.name + (editing ? '' : '-copy');
            description.value = selected.description;
            body.value = selected.body;
        }
        skill.oninput = () => skill.setCustomValidity('');
        form.onsubmit = event => {
            event.preventDefault();
            if (!editing && skills.some(s => s.name === skill.value)) {
                skill.setCustomValidity(t('Name already in use','Το όνομα χρησιμοποιείται ήδη'));
                return skill.reportValidity();
            }
            const draft = {name:skill.value, description:description.value.trim(), body:body.value.trim(), group:2, agents:Array.from(form.querySelectorAll(':checked'),a => Number(a.value))};
            if (editing) Object.assign(selected,draft);
            else { skills.push(draft); selected = draft; }
            query.value = ''; filter = 0; source = false; list.inert = false;
            render();
        };
        detail.scrollTop = 0;
        (editing ? description : skill).focus({preventScroll:true});
    }
    query.oninput = rows;
    panel.onclick = event => {
        const key = event.target.closest('button')?.dataset.skill;
        if (!key) return;
        if (key.startsWith('filter')) { filter = Number(key.slice(6)); return rows(); }
        switch (key) {
            case 'list': list.hidden = !list.hidden; break;
            case 'try': return tryInChat(selected.name);
            case 'toggle': selected.off = !selected.off; break;
            case 'source': case 'preview': source = key === 'source'; break;
            case 'new': case 'edit': case 'copy': return editor(key);
            case 'cancel': list.inert = false; break;
            case 'scan': return render(t('Rescanned sample skills.','Έγινε νέα σάρωση των δειγμάτων.'));
            case 'import': return render(t('Import is unavailable in this offline demo.','Η εισαγωγή δεν είναι διαθέσιμη σε αυτό το demo.'));
            case 'retire':
                detail.innerHTML = `<div class="pk-line">${t('Retire','Απόσυρση')} “${selected.name}”? ${button('cancel',cancel)}${button('confirm',t('Retire','Απόσυρση'))}</div>`;
                return;
            case 'confirm': skills.splice(skills.indexOf(selected),1); selected = skills[0]; break;
            default: selected = skills[Number(key)]; source = false;
        }
        render();
    };
    render();
}
