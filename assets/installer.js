const get = id => document.getElementById(id);
const desktop = get('window');
const steps = [...get('steps').children];
const scenes = desktop.querySelectorAll('.scene');
const app = get('package');
const folder = get('destination');
const captions = ['pukno.ai', 'Downloads', 'PUKNO', 'Finder', 'Applications', 'macOS', 'PUKNO'];
let index = 0;
let drag;
let flight;

function resetDrag() {
    drag = null;
    app.style.translate = '';
    folder.classList.remove('over');
}

desktop.showStep = target => {
    desktop.querySelector('.target')?.classList.remove('target');
    scenes.forEach((scene, i) => scene.hidden = i !== index);
    get('caption').textContent = captions[index];
    get('app-name').textContent = index === 0 ? 'Safari' : index === 6 ? 'PUKNO' : 'Finder';
    get('continue-setup').hidden = index !== steps.length - 1;
    get('dock-icon').hidden = index < 4;
    get('tray-icon').hidden = index < 6;
    if (target.id === 'complete') {
        get('password').classList.add('target');
        get('password').dataset.step = index + 1;
        desktop.querySelector('.onboarding').scrollTop = 0;
    } else {
        target.classList.add('target');
        target.dataset.step = index + 1;
    }
    get('copy-label').textContent = 'Copying…';
};
function render() {
    resetDrag();
    showGuideStep(steps, index, get(steps[index].dataset.target));
}
function advance(delta) {
    index = (index + delta + steps.length) % steps.length;
    render();
    if (get('instruction').getBoundingClientRect().top < 76) get('count').scrollIntoView();
}
function next() {
    if (flight) return;
    if (index !== 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return advance(1);
    const distance = folder.getBoundingClientRect().left - app.getBoundingClientRect().left;
    flight = app.animate([{ transform: 'none' }, { transform: `translateX(${distance}px) scale(.7)` }], { duration: 540, easing: 'ease-in-out' });
    flight.onfinish = () => { flight = null; advance(1); };
}
get('next').onclick = next;
get('prev').onclick = () => {
    flight?.cancel();
    flight = null;
    advance(-1);
};
desktop.onclick = event => {
    if (event.target.closest('.target') && !app.contains(event.target) && index < steps.length - 1) next();
};
get('copy-bar').onanimationend = () => {
    get('copy-label').textContent = 'Copy complete ✓';
    get('dock-icon').hidden = false;
};
app.onpointerdown = event => {
    if (flight || !event.isPrimary || event.button !== 0) return;
    app.setPointerCapture(event.pointerId);
    drag = { x: event.clientX, y: event.clientY };
};
function overFolder(event) {
    const rect = folder.getBoundingClientRect();
    return event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
}
app.onpointermove = event => {
    if (!drag || !event.isPrimary) return;
    app.style.translate = `${event.clientX - drag.x}px ${event.clientY - drag.y}px`;
    folder.classList.toggle('over', overFolder(event));
};
app.onpointerup = event => {
    if (!drag || !event.isPrimary) return;
    const tap = Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 7;
    resetDrag();
    if (tap) next();
    else if (overFolder(event)) advance(1);
};
app.onlostpointercapture = resetDrag;
