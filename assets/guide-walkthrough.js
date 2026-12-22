// The guide supplies only the screens and fields not present in the product tour.
function createGuideWalkthrough(root, preferences) {
    const find = selector => root.querySelector(selector);
    const content = document.getElementById('walkthrough-fields').content;
    const guide = root.dataset.walkthrough;
    const panel = find('.pd-settings');
    const chat = find('.pd-main');
    const onboarding = guide === 'getting-started';
    const gateways = ['tinfoil', 'phala', 'chutes'];
    const gateway = gateways.indexOf(guide);
    const page = guide === 'google' ? 'connections' : guide === 'search-providers' ? 'search' : 'models';
    const provider = gateway >= 0 ? 1 : guide === 'chatgpt-plan' ? 2 : guide === 'on-this-mac' ? 0 : 3;

    if (onboarding) {
        content.querySelector('.onboarding').insertAdjacentHTML('afterbegin', `
<div class="page intro">
<div class="title">Create your password</div>
<div class="note">It encrypts everything Pukno stores on this Mac. Choose one you'll remember: without it, only your recovery key can open your memory.</div>
<div class="input" id="password">Password</div><div class="input" id="confirm">Confirm password</div>
<div class="rules"><div>At least 8 characters</div><div>Upper and lower case letters</div><div>A number</div><div>A symbol (e.g. !@#$)</div><div>Passwords match</div></div>
<div class="action off" id="create">Create password</div>
</div>
`);
        find('.pd-body').replaceChildren(content);
        find('.pd-chrome').append('PUKNO');
    } else {
        preferences.open(page, { provider, gateway: Math.max(0, gateway) });
        // Keep the product controls and their labels, but let the guide own all state.
        panel.onclick = panel.onchange = panel.oninput = null;
        find('.ps-notice').remove();
        find(`[data-pref="page:${page}"]`).id = { models: 'providers', search: 'web', connections: 'connections' }[page];
        const body = find('.ps-body');
        const groups = [find('.ps-heading')];
        function useChoices(key, ids) {
            const buttons = body.querySelectorAll(`[data-key="${key}"]`);
            buttons.forEach((button, i) => { if (ids[i]) button.id = ids[i]; });
            groups.push(buttons[0].closest('.ps-group'));
        }
        if (page === 'models') {
            useChoices('provider', ['local', 'confidential', 'plan', 'apiTile']);
            if (gateway >= 0) useChoices('gateway', gateways);
            if (provider === 0) useChoices('backend', ['embedded', 'managed']);
        }
        if (page === 'search') useChoices('source', ['auto', 'source']);
        body.replaceChildren(...groups, content);
        find('.ps-status').id = 'dirty';
        find('.ps-status').textContent = 'No unsaved changes';
        find('[data-pref="discard"]').hidden = true;
        find('[data-pref="save"]').id = 'save';
        find('.pd-side [data-action="settings"]').id = 'gear';
        find('.pd-side [data-action="home"]').id = 'ask';
        find('.pd-history').hidden = true;
        find('.pd-status').hidden = true;
        const picker = find('.pd-model');
        picker.id = 'picker';
        picker.textContent = root.dataset.model || 'Select a model ⌄';
        if (guide === 'on-this-mac') {
            picker.after(find('#start'));
            find('.pd-stage').prepend(find('#model'));
        }
        const message = document.createElement('span');
        message.id = 'message';
        message.textContent = 'Ask a question…';
        find('textarea').replaceWith(message);
        find('[data-action="send"]').id = 'send';
        find('.pd-help').textContent = 'Select the highlighted control or use Next.';
        const reply = find('.pd-answer');
        reply.id = 'reply';
        reply.innerHTML = '<strong>You</strong><p>What is 12 plus 7?</p><strong>PUKNO</strong><p>12 + 7 = 19.</p>';
    }

    const theme = matchMedia('(prefers-color-scheme: dark)');
    function syncTheme() {
        const preference = document.documentElement.dataset.theme;
        const dark = preference ? preference === 'dark' : theme.matches;
        root.classList.toggle('pd-dark', dark);
        find('[data-action="theme"]').setAttribute('aria-pressed', dark);
    }
    new MutationObserver(syncTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    theme.addEventListener('change', syncTheme);
    syncTheme();

    // The accessible controls live outside this visual replica. Never collect user input.
    root.querySelectorAll('button,input,select,a').forEach(item => item.tabIndex = -1);
    root.querySelectorAll('input').forEach(item => item.readOnly = true);
    root.onmousedown = event => event.preventDefault();
    root.onclick = event => {
        event.preventDefault();
        if (event.target.closest('.target')) document.getElementById('next').click();
    };
    root.showStep = target => {
        if (!onboarding) {
            const inChat = target.id === 'gear' || chat.contains(target);
            panel.hidden = inChat;
            chat.hidden = !inChat;
            find('#ask').setAttribute('aria-current', inChat ? 'page' : 'false');
            find('#gear').setAttribute('aria-current', inChat ? 'false' : 'page');
            find('#save').disabled = target.id !== 'save' && find('#dirty').textContent !== 'Unsaved changes';
            find('.pd-start').hidden = target.id === 'reply';
            find('#reply').hidden = target.id !== 'reply';
            for (const button of panel.querySelectorAll('[data-key="backend"], [data-key="source"]')) {
                button.setAttribute('aria-pressed', button.classList.contains('selected'));
            }
        }
        find('.target')?.classList.remove('target');
        target.classList.add('target');
        target.dataset.step = document.getElementById('step-progress').value;
        // Scroll only the demo, not the surrounding guide or its sticky sidebar.
        for (const scroller of root.querySelectorAll('.ps-nav,.ps-body,.pd-stage,.pd-side')) {
            scroller.scrollTop = 0;
            if (!scroller.contains(target)) continue;
            const box = target.getBoundingClientRect();
            const top = box.top - scroller.getBoundingClientRect().top;
            scroller.scrollTop = Math.max(0, top - Math.max(20, (scroller.clientHeight - box.height) / 3));
        }
    };
}

function showGuideStep(steps, index, target) {
    const get = id => document.getElementById(id);
    const step = steps[index];
    get('demo').hidden = false;
    get('count').textContent = `Step ${index + 1} of ${steps.length}`;
    get('step-progress').max = steps.length;
    get('step-progress').value = index + 1;
    let dots = get('step-dots');
    if (!dots) {
        dots = document.createElement('span');
        dots.id = 'step-dots';
        dots.setAttribute('aria-hidden', 'true');
        get('prev').after(dots);
    }
    if (dots.childElementCount !== steps.length) {
        dots.replaceChildren(...steps.map(() => document.createElement('span')));
    }
    dots.querySelector('.current')?.classList.remove('current');
    dots.children[index].classList.add('current');
    const instruction = step.cloneNode(true);
    const hint = instruction.querySelector('p');
    get('hint').textContent = hint.textContent;
    hint.remove();
    get('instruction').replaceChildren(...instruction.childNodes);
    get('prev').disabled = index === 0;
    get('next').textContent = index === steps.length - 1 ? 'Start again' : 'Next →';
    get('window').showStep(target);
}
