const betaForm = document.querySelector('.beta-form');
const betaStatus = document.querySelector('.beta [role="status"]');
const betaButton = betaForm.querySelector('button');
const greek = document.documentElement.lang === 'el';
const downloadLink = document.querySelector('.beta-skip');

// A file:// preview has no web server to resolve a directory's index page.
if (location.protocol === 'file:') {
    downloadLink.pathname += 'index.html';
}

document.querySelectorAll('.beta-sticker, .nav .pill[href="#beta"], #early .btn[href="#beta"]').forEach(trigger => {
    trigger.addEventListener('click', event => {
        event.preventDefault();
        betaForm.elements.email.focus();
    });
});

function resetBetaForm() {
    betaButton.disabled = false;
    betaStatus.textContent = '';
}
window.addEventListener('pageshow', resetBetaForm);

betaForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (betaButton.disabled) return;
    betaButton.disabled = true;
    betaStatus.textContent = greek ? 'Αποστολή…' : 'Sending…';
    try {
        const data = new FormData(betaForm);
        data.delete('_redirect'); // Only native HTML posts need Ikiform to redirect.
        const response = await fetch(betaForm.action, {
            method: 'POST', headers: { Accept: 'application/json' }, body: data,
            signal: AbortSignal.timeout(15000)
        });
        const result = await response.json();
        if (response.status !== 201 || !result.ok) {
            betaButton.disabled = false;
            betaStatus.textContent = result.error?.fields?.email
                ? (greek ? 'Έλεγξε το email σου.' : 'Check your email address.')
                : (greek ? 'Η αποστολή απέτυχε. Δοκίμασε ξανά ή συνέχισε χωρίς email.' : result.error?.message || 'Submission failed. Retry or download without email.');
            return;
        }
        betaStatus.textContent = greek ? 'Ευχαριστούμε! Η λήψη ξεκινά…' : 'Thanks! Starting your download…';
        location.assign(downloadLink.href);
    } catch {
        betaButton.disabled = false;
        betaStatus.textContent = greek ? 'Δοκίμασε ξανά ή συνέχισε χωρίς email.' : 'Please try again or download without email.';
    }
});
