// A page-local simulation: no preferences, credentials or hardware are accessed.
function createProductSettings(root, panel, t, icon) {
    const groups = [t('APPLICATION','ΕΦΑΡΜΟΓΗ'),t('INTELLIGENCE','ΝΟΗΜΟΣΥΝΗ'),t('PRIVACY & DATA','ΑΠΟΡΡΗΤΟ ΚΑΙ ΔΕΔΟΜΕΝΑ'),t('INTEGRATIONS','ΕΝΣΩΜΑΤΩΣΕΙΣ'),t('ADVANCED','ΓΙΑ ΠΡΟΧΩΡΗΜΕΝΟΥΣ')];
    const pages = {
        general: [0,'sliders',t('General','Γενικά'),'shortcut keyboard spotlight login startup συντόμευση εκκίνηση'],
        themes: [0,'palette',t('Themes','Θέματα'),'theme dark light appearance colour χρώμα εμφάνιση'],
        orb: [0,'record-circle','PUKNO Orb','floating wake word size voice φωνή μέγεθος'],
        models: [1,'cpu',t('Models & Providers','Μοντέλα και πάροχοι'),'model api key tinfoil phala chutes chatgpt embedded server local'],
        chat: [1,'chat',t('Chat','Συνομιλία'),'thinking investigate response style depth context απάντηση σκέψη'],
        voice: [1,'mic',t('Voice','Φωνή'),'microphone audio speech read aloud tts stt μικρόφωνο ομιλία'],
        agents: [1,'robot',t('Agents & Skills','Πράκτορες και δεξιότητες'),'tools permissions approval commands εργαλεία'],
        memory: [1,'journal-bookmark',t('Memory','Μνήμη'),'active memory tasks knowledge review εργασίες'],
        capture: [2,'shield-lock',t('Capture & Privacy','Καταγραφή και απόρρητο'),'screenshots pause quality retention activity permissions στιγμιότυπα παύση'],
        apps: [2,'grid-3x3-gap',t('App Permissions','Δικαιώματα εφαρμογών'),'apps private mode screenshots bundle ιδιωτική'],
        storage: [2,'database',t('Storage','Αποθήκευση'),'disk files encrypted recovery backup keychain database ανάκτηση'],
        connections: [3,'plug',t('Connections','Συνδέσεις'),'accounts google github drive gmail calendar'],
        search: [3,'globe',t('Web Search','Αναζήτηση στον ιστό'),'searxng api key brave tavily exa research'],
        limits: [4,'speedometer2',t('Performance & Limits','Απόδοση και όρια'),'context tokens budget model memory allocation μνήμη']
    };
    const apps = ['Safari','Mail','Messages','Notes','Terminal'];
    const providers = [t('On this Mac','Σε αυτό το Mac'),t('Confidential','Εμπιστευτική εκτέλεση'),'ChatGPT Plan',t('API provider','Πάροχος API')];
    const gateways = ['Tinfoil','Phala','Chutes'];
    const themes = ['Monochrome Dark','Monochrome Light','Original Dark','Original Light'];
    let saved = {login:true,theme:1,floating:true,size:160,wake:false,provider:0,backend:0,gateway:0,protocol:0,
        thinking:true,investigate:false,style:1,priority:1,depth:1,stt:true,tts:false,mode:0,paused:false,
        detection:0,quality:75,source:0,searchAPI:0,context:8192};
    apps.forEach((app,i) => { saved[app] = i!==2; saved[app+'Shots'] = i!==2 && i!==4; });
    let draft = {...saved};
    let page = 'general';
    let themeFilter = 0;
    const find = selector => panel.querySelector(selector);
    const button = (action,label) => `<button type="button" data-pref="${action}">${label}</button>`;
    const link = key => button('page:'+key,pages[key][2]+' ›');
    const row = (label,control,note='') => `<div class="ps-row"><div>${label}${note ? `<small>${note}</small>` : ''}</div>${control}</div>`;
    const group = (title,body) => `<div class="ps-group"><b>${title}</b>${body}</div>`;
    const toggle = (key,label,disabled=false) => `<input type="checkbox" role="switch" aria-label="${label}" data-key="${key}" ${draft[key]?'checked':''} ${disabled?'disabled':''}>`;
    const check = (key,label,note) => row(label,toggle(key,label),note);
    const select = (key,label,options) => row(label,`<select aria-label="${label}" data-key="${key}">${options.map((name,i)=>`<option value="${i}" ${draft[key]===i?'selected':''}>${name}</option>`).join('')}</select>`);
    const slider = (key,label,min,max,step,unit,note) => row(label,`<label class="ps-range"><input aria-label="${label}" type="range" data-key="${key}" min="${min}" max="${max}" step="${step}" value="${draft[key]}"><output data-unit="${unit}">${draft[key]}${unit}</output></label>`,note);
    function choices(key,labels,notes) {
        return `<div class="${notes?'ps-cards':'ps-options'}">${labels.map((label,i)=>`<button type="button" data-key="${key}" value="${i}" aria-pressed="${draft[key]===i}">${label}${notes?`<small>${notes[i]}</small>`:''}</button>`).join('')}</div>`;
    }
    const balanced = t('Balanced','Ισορροπημένη');
    function responses() {
        return group(t('Response preferences','Προτιμήσεις απαντήσεων'),
            row(t('Response style','Ύφος απάντησης'),choices('style',[t('Concise','Σύντομη'),balanced,t('Detailed','Αναλυτική')]))+
            row(t('Context priority','Προτεραιότητα πλαισίου'),choices('priority',[t('More history','Περισσότερο ιστορικό'),balanced,t('More evidence','Περισσότερα στοιχεία')]))+
            row(t('Investigation depth','Βάθος έρευνας'),choices('depth',[t('Quick','Γρήγορη'),t('Standard','Κανονική'),t('Thorough','Διεξοδική')])));
    }
    function models() {
        const local = draft.provider===0;
        const confidential = draft.provider===1;
        const provider = t('Provider','Πάροχος');
        const sub = [
            group(t('On this Mac · how to run','Σε αυτό το Mac · τρόπος εκτέλεσης'),choices('backend',['Embedded',t('Managed server','Διαχειριζόμενος διακομιστής')],[t('Inside PUKNO','Μέσα στο PUKNO'),t('Local server PUKNO runs','Τοπικός διακομιστής του PUKNO')])),
            group(t('Confidential · provider','Εμπιστευτική εκτέλεση · πάροχος'),choices('gateway',gateways,[t('Confidential enclave','Απομονωμένο περιβάλλον'),t('Confidential gateway','Εμπιστευτική πύλη'),'E2EE'])),
            group('ChatGPT Plan',row('OpenAI',t('Not connected','Χωρίς σύνδεση'))),
            group('External API',select('protocol',t('Protocol','Πρωτόκολλο'),['Chat Completions','Responses'])+row('API key',t('Not configured','Δεν έχει ρυθμιστεί')))
        ];
        const destination = local ? (draft.backend ? t('Local server on this Mac · port 1234','Τοπικός διακομιστής · θύρα 1234') : t('Inside PUKNO on this Mac','Μέσα στο PUKNO σε αυτό το Mac')) : confidential ? gateways[draft.gateway] : draft.provider===2 ? 'OpenAI' : t('No endpoint entered','Δεν έχει οριστεί διεύθυνση');
        return group(provider,choices('provider',providers,[t('Run models on your device.','Εκτέλεση στη συσκευή σου.'),t('Run AI in secure enclaves.','Εκτέλεση σε ασφαλές περιβάλλον.'),t('Connect your ChatGPT account Plus/Pro','Σύνδεση ChatGPT Plus/Pro'),t('Connect your preferred AI service.','Σύνδεση υπηρεσίας AI.')]))+sub[draft.provider]+
            group(t('Execution & security','Εκτέλεση και ασφάλεια'),row(t('Requests go to','Προορισμός αιτημάτων'),destination)+row(t('Context and limits','Πλαίσιο και όρια'),link('limits')));
    }
    function appearance() {
        const filters = [t('All','Όλα'),t('Dark','Σκούρα'),t('Light','Ανοιχτά')];
        return group(t('Available themes','Διαθέσιμα θέματα'),`<div class="ps-options">${filters.map((name,i)=>`<button type="button" data-pref="filter:${i}" aria-pressed="${themeFilter===i}">${name}</button>`).join('')}</div>
            <small>${t('Colours for every PUKNO window. Applies when you save.','Χρώματα για όλα τα παράθυρα του PUKNO. Εφαρμόζονται με την αποθήκευση.')}</small>
            <div class="ps-cards">${themes.map((name,i)=>themeFilter && i%2!==themeFilter-1 ? '' : `<button type="button" data-key="theme" value="${i}" aria-pressed="${draft.theme===i}"><span class="ps-swatch ps-theme-${i}"><i></i><i></i><i></i></span>${name}</button>`).join('')}</div>`);
    }
    const bundles = {Safari:'com.apple.Safari',Mail:'com.apple.mail',Messages:'com.apple.MobileSMS',Notes:'com.apple.Notes',Terminal:'com.apple.Terminal'};
    function filterApps() {
        const query = find('.ps-app-search').value.trim().toLowerCase();
        const filter = find('.ps-app-filter').selectedIndex;
        let count = 0;
        panel.querySelectorAll('[data-app]').forEach(item => {
            const app = item.dataset.app;
            const shots = draft[app+'Shots'];
            const match = [true, !draft[app] || !shots, !draft[app], draft[app] && !shots][filter];
            item.hidden = !match || !(app+' '+bundles[app]).toLowerCase().includes(query);
            if (!item.hidden) count++;
        });
        find('.ps-app-empty').hidden = count>0;
    }
    function permissions() {
        const active = t('Active','Ενεργή');
        const shots = t('Screenshots','Στιγμιότυπα');
        const search = t('Search apps or bundle IDs','Αναζήτηση εφαρμογών ή αναγνωριστικών');
        return `<small>${t('Turning Active off puts an app in Private Mode: PUKNO keeps only its name, window title and time, with no content or screenshots.','Αν απενεργοποιήσεις μια εφαρμογή, το PUKNO κρατά μόνο όνομα, τίτλο παραθύρου και ώρα, χωρίς περιεχόμενο ή στιγμιότυπα.')}</small>
            <input type="search" class="ps-app-search" placeholder="${search}" aria-label="${search}">
            <select class="ps-app-filter" aria-label="${pages.apps[2]}">${[t('All','Όλες'),t('Changed','Τροποποιημένες'),t('Private','Ιδιωτικές'),t('No screenshots','Χωρίς στιγμιότυπα')].map(label=>`<option>${label}</option>`).join('')}</select>
            <small class="ps-app-empty" hidden>${t('No apps match this search and filter.','Δεν βρέθηκαν εφαρμογές.')}</small>
            <div class="ps-apps"><div><span>${t('Application','Εφαρμογή')}</span>${active}<span>${shots}</span></div>${apps.map(app=>`<div data-app="${app}"><span>${app}<small>${bundles[app]}</small></span>${toggle(app,app+' '+active)}${toggle(app+'Shots',app+' '+shots,!draft[app])}</div>`).join('')}</div>`;
    }
    const granted = t('Granted','Επιτρέπεται');
    const views = {
        general: () => group(t('Application','Εφαρμογή'),check('login',t('Launch at login','Εκκίνηση κατά τη σύνδεση'),t('Start PUKNO automatically.','Αυτόματη εκκίνηση του PUKNO.')))+
            group(t('Keyboard shortcuts','Συντομεύσεις πληκτρολογίου'),row(t('Spotlight shortcut','Συντόμευση Spotlight'),'Cmd+Shift+Space',t('Opens PUKNO from anywhere. Change it with ui.global_hotkey in config.toml.','Άνοιγμα του PUKNO από παντού. Ρύθμιση στο config.toml.'))),
        themes: appearance,
        orb: () => group(t('Floating orb','Αιωρούμενη σφαίρα'),check('floating',t('Show over every app','Εμφάνιση πάνω από κάθε εφαρμογή'),t('While chat records or plays audio.','Κατά την εγγραφή ή αναπαραγωγή ήχου.'))+slider('size',t('Size','Μέγεθος'),80,320,4,' pt')+check('wake',t('Wake word','Λέξη αφύπνισης'),t('In the app, “Hey PUKNO” starts recording while unlocked. Enabling this keeps the microphone open.','Στην εφαρμογή το “Hey PUKNO” ξεκινά εγγραφή όταν είναι ξεκλείδωτη. Το μικρόφωνο παραμένει ανοιχτό.')))+group(t('Preview','Προεπισκόπηση'),`<div class="ps-orb" style="width:${draft.size/2}px"></div>`),
        models,
        chat: () => group(t('Conversation defaults','Προεπιλογές συνομιλίας'),check('thinking',t('Thinking','Σκέψη'),t('Allow models that can reason to think before answering.','Σκέψη πριν από την απάντηση για μοντέλα που το υποστηρίζουν.'))+check('investigate',t('Investigate','Διερεύνηση'),t('Search memory step by step with tools: slower but more thorough.','Αναζήτηση στη μνήμη βήμα προς βήμα με εργαλεία.')))+responses(),
        voice: () => group(t('Provider','Πάροχος'),row(providers[draft.provider],link('models'),t('Voice uses the provider chosen in Models & Providers.','Η φωνή χρησιμοποιεί τον επιλεγμένο πάροχο μοντέλων.')))+(draft.provider===1 && draft.gateway!==0 ? t('Voice isn’t available with this provider.','Η φωνή δεν διατίθεται με αυτόν τον πάροχο.') : group(pages.voice[2],check('stt',t('Speech to text','Ομιλία σε κείμενο'),t('Transcribe your voice clips.','Μεταγραφή ηχογραφήσεων.'))+check('tts',t('Text to speech','Κείμενο σε ομιλία'),t('Offer Read aloud on answers.','Δυνατότητα ανάγνωσης απαντήσεων.')))),
        agents: () => group(t('Agents','Πράκτορες'),`<small>${t('Lead answers you and hands work to the agents below.','Ο Lead απαντά και αναθέτει εργασίες στους υπόλοιπους πράκτορες.')}</small>`+[
            ['Lead',t('Answers, draws a card, or hands off to an agent','Απαντά, δημιουργεί κάρτες ή αναθέτει σε πράκτορα')],
            ['Memory',t('Search what PUKNO remembers','Αναζήτηση στη μνήμη του PUKNO')],
            ['Research',t('Search the web','Αναζήτηση στον ιστό')],
            ['Connectors',t('Search your connected accounts (Drive, Gmail, Calendar); organise Drive','Αναζήτηση σε Drive, Gmail και Calendar και οργάνωση Drive')],
            ['Work',t('Run programs on this Mac in an isolated workspace (convert, process, script)','Εκτέλεση προγραμμάτων στο Mac σε απομονωμένο χώρο εργασίας')]
        ].map(([name,description])=>`<details><summary>${name}</summary>${description}</details>`).join(''))+group(t('Permissions','Δικαιώματα'),row(t('Always allowed','Πάντα επιτρεπτά'),t('None','Κανένα'),t('Tools you allow permanently from an approval card appear here.','Εδώ εμφανίζονται τα εργαλεία με μόνιμη έγκριση.'))),
        memory: () => group('Active Memory',row(t('Mode','Λειτουργία'),'',t('Applies immediately.','Εφαρμόζεται αμέσως.'))+choices('mode',[t('Automatic','Αυτόματη'),t('Review','Έλεγχος'),t('Read-only','Μόνο ανάγνωση')],[t('Agents save decisions, progress, tasks and a journal as they work.','Αποθήκευση αποφάσεων, προόδου, εργασιών και ημερολογίου.'),t('Agents read it and propose changes in their answers; nothing is written.','Οι πράκτορες προτείνουν αλλαγές χωρίς αποθήκευση.'),t('Agents consult saved memory but do not propose or save changes.','Ανάγνωση χωρίς προτάσεις ή αλλαγές.')])),
        capture: () => group(t('macOS permissions','Δικαιώματα macOS'),row(t('Accessibility','Προσβασιμότητα'),granted)+row(t('Screen Recording','Καταγραφή οθόνης'),granted))+
            group(t('Capture','Καταγραφή'),row(t('Screenshots','Στιγμιότυπα'),draft.paused?t('● Temporarily paused','● Προσωρινή παύση'):t('● Enabled','● Ενεργή'))+check('paused',t('Pause screenshots','Παύση στιγμιότυπων'),t('Applies immediately. Activity is still captured while paused. Screenshots resume when PUKNO restarts.','Ισχύει αμέσως. Η δραστηριότητα εξακολουθεί να καταγράφεται. Τα στιγμιότυπα συνεχίζονται μετά την επανεκκίνηση.'))+select('detection',t('Activity detection','Ανίχνευση δραστηριότητας'),['Polling',t('macOS notifications','Ειδοποιήσεις macOS')]))+
            group(t('Screenshot storage','Αποθήκευση στιγμιότυπων'),slider('quality',t('Screenshot quality','Ποιότητα στιγμιότυπων'),30,100,5,'%')+row(t('Keep screenshots','Διατήρηση στιγμιότυπων'),t('Forever','Για πάντα'))+row(t('Encryption','Κρυπτογράφηση'),t('Encrypted','Κρυπτογραφημένα')))+link('apps'),
        apps: permissions,
        storage: () => group(t('Data files','Αρχεία δεδομένων'),row(t('Activity database','Βάση δραστηριότητας'),'42 MB')+row(t('Screenshots database','Βάση στιγμιότυπων'),'1.2 GB')+row(t('Search index (rebuildable)','Ευρετήριο αναζήτησης'),'18 MB')+row(t('Settings file','Αρχείο ρυθμίσεων'),'8 KB'))+group(t('Recovery backup','Αντίγραφο ανάκτησης'),`<small>${t('Mac authentication is required. Keep a separate recovery file safe: anyone with it can open this database.','Απαιτείται έλεγχος ταυτότητας στο Mac. Φύλαξε το αρχείο ανάκτησης με ασφάλεια: όποιος το έχει μπορεί να ανοίξει τη βάση.')}</small>`),
        connections: () => group(t('Available services','Διαθέσιμες υπηρεσίες'),['Google','GitHub'].map((name,i)=>`<details><summary>${name} · ${t('Connect','Σύνδεση')}</summary>${i?'Repositories · Issues · Pull requests':'Drive · Gmail · Calendar'}<small>${i?t('Fine-grained personal access token (read only).','Προσωπικό διακριτικό πρόσβασης μόνο για ανάγνωση.'):t('Use my own Google app','Χρήση της δικής μου εφαρμογής Google')}</small></details>`).join('')),
        search: () => group(t('Search source','Πηγή αναζήτησης'),choices('source',[t('Auto','Αυτόματα'),'Search API','SearXNG'],[t('The search API when its key is saved, otherwise SearXNG.','API με αποθηκευμένο κλειδί, αλλιώς SearXNG.'),t('SearXNG only when the API fails.','SearXNG μόνο αν αποτύχει το API.'),t('SearXNG only; no key needed.','Μόνο SearXNG, χωρίς κλειδί.')]))+(draft.source===2?'':group('Search API',select('searchAPI',t('Provider','Πάροχος'),['Brave Search','Tavily','Exa'])))+group('SearXNG',row(t('Server URL','URL διακομιστή'),t('Public instances','Δημόσιοι διακομιστές'))),
        limits: () => group(t('Context configuration','Ρυθμίσεις πλαισίου'),slider('context',t('Context length','Μήκος πλαισίου'),1024,32768,1024,' tokens',t('A longer context keeps more of the conversation and evidence but needs more memory.','Μεγαλύτερο πλαίσιο διατηρεί περισσότερη συνομιλία και στοιχεία αλλά χρειάζεται περισσότερη μνήμη.')))+responses()
    };

    function updateBar() {
        const dirty = Object.keys(saved).some(key=>saved[key]!==draft[key]);
        find('.ps-status').textContent = dirty ? t('Unsaved changes','Μη αποθηκευμένες αλλαγές') : t('No unsaved changes','Δεν υπάρχουν αλλαγές');
        find('[data-pref="discard"]').hidden = !dirty;
        find('[data-pref="save"]').disabled = !dirty;
    }
    function applyTheme() {
        const dark = saved.theme%2===0;
        root.classList.toggle('pd-dark',dark);
        root.classList.toggle('pd-original',saved.theme>=2);
        root.querySelector('[data-action="theme"]').setAttribute('aria-pressed',dark);
    }
    function navigation() {
        const query = find('.ps-search').value.trim().toLowerCase();
        const matches = Object.entries(pages).filter(([id,[, ,label,keywords]])=>[id,label,keywords].join(' ').toLowerCase().includes(query));
        find('.ps-nav').innerHTML = groups.map((group,i)=>{
            const entries = matches.filter(([,data])=>data[0]===i);
            return entries.length ? `<small>${group}</small>`+entries.map(([id,[,glyph,label]])=>`<button type="button" data-pref="page:${id}" aria-current="${id===page?'page':'false'}">${icon(glyph)}${label}</button>`).join('') : '';
        }).join('') || t('No matches','Δεν βρέθηκαν αποτελέσματα');
    }
    function render() {
        find('.ps-body').innerHTML = `<div class="ps-heading">${pages[page][2]}</div>${views[page]()}`;
        updateBar();
    }
    function edit(key,value) {
        draft[key] = value;
        if (key==='mode' || key==='paused') saved[key] = value;
        if (apps.includes(key)) {
            const shots = find(`[data-key="${key}Shots"]`);
            shots.disabled = !value;
            if (!value) shots.checked = draft[key+'Shots'] = false;
        }
        if (['provider','backend','gateway','paused','source'].includes(key)) render();
        else {
            panel.querySelectorAll(`button[data-key="${key}"]`).forEach(item=>item.setAttribute('aria-pressed',Number(item.value)===value));
            updateBar();
        }
    }
    function open(initialPage = 'general', initialValues = {}) {
        if (panel.firstElementChild) return;
        page = initialPage;
        Object.assign(draft, initialValues);
        const search = t('Search settings','Αναζήτηση ρυθμίσεων');
        panel.innerHTML = `<div class="ps-menu"><b>${t('Settings','Ρυθμίσεις')}</b><input type="search" class="ps-search" aria-label="${search}" placeholder="${search}"><div class="ps-nav"></div></div>
            <div class="ps-main"><div class="ps-notice">${t('Preview only · Sample settings. No changes to your Mac or accounts.','Προεπισκόπηση · Ενδεικτικές ρυθμίσεις. Δεν αλλάζει τίποτα στο Mac ή στους λογαριασμούς σου.')}</div>
            <div class="ps-body"></div><div class="ps-bar"><span class="ps-status" role="status"></span>${button('discard',t('Discard preview changes','Απόρριψη αλλαγών προεπισκόπησης'))}${button('save',t('Save changes','Αποθήκευση αλλαγών'))}</div></div>`;
        panel.oninput = ({target}) => {
            if (target.matches('.ps-search')) navigation();
            if (target.matches('.ps-app-search')) filterApps();
            if (target.type==='range') {
                const output = target.nextElementSibling;
                output.textContent = target.value+output.dataset.unit;
                if (target.dataset.key==='size') find('.ps-orb').style.width = target.value/2+'px';
                edit(target.dataset.key,Number(target.value));
            }
        };
        panel.onchange = ({target}) => {
            if (target.type==='checkbox') edit(target.dataset.key,target.checked);
            if (page==='apps') return filterApps();
            if (target.matches('select')) edit(target.dataset.key,Number(target.value));
        };
        panel.onclick = event => {
            const item = event.target.closest('button');
            if (!item) return;
            if (item.dataset.key) return edit(item.dataset.key,Number(item.value));
            const [action,value] = item.dataset.pref.split(':');
            if (action==='page') {
                page = value;
                find('.ps-search').value = '';
                navigation();
                find('.ps-body').scrollTop = 0;
            }
            if (action==='filter') themeFilter = Number(value);
            if (action==='save') { saved = {...draft}; applyTheme(); }
            if (action==='discard') draft = {...saved};
            render();
        };
        navigation();
        render();
    }
    return {open, toggleTheme() {
        saved.theme ^= 1;
        draft.theme = saved.theme;
        applyTheme();
        if (panel.firstElementChild) render();
    }};
}
