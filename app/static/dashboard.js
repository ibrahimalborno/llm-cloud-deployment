const stage = document.querySelector('.stage');
const time = document.querySelector('#time');
const result = document.querySelector('#result');
const button = document.querySelector('button');
const packet = document.querySelector('.packet');
const list = document.querySelector('#checks');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const slots = 10;
const checks = [];

function drawChecks() {
  const tallest = Math.max(20, ...checks.map(ms => ms ?? 0));
  list.replaceChildren(...Array.from({length: slots}, (_, i) => {
    const item = document.createElement('li');
    if (i >= checks.length) {
      item.setAttribute('aria-hidden', 'true');
      return item;
    }
    const ms = checks[i];
    if (ms === null) {
      item.textContent = 'Fail';
    } else {
      const bar = document.createElement('i');
      bar.style.height = Math.max(3, ms / tallest * 160) + 'px';
      item.append(ms.toFixed(0), bar);
    }
    if (i === checks.length - 1) item.className = 'latest';
    return item;
  }));
}

// The drawing shows the trip slowed down. The number is the measured time.
function sendPacket() {
  if (still.matches) return null;
  return packet.animate([
    {transform: 'none'},
    {transform: 'translate(-144.3px, -83.3px)', offset: .45},
    {transform: 'translate(-144.3px, -83.3px)', offset: .55},
    {transform: 'none'}
  ], {duration: 1400, easing: 'ease-in-out', iterations: Infinity});
}

async function checkHealth() {
  button.disabled = true;
  stage.dataset.state = 'pending';
  time.textContent = '…';
  result.textContent = 'Waiting for Flask to respond.';
  const trip = sendPacket();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  const start = performance.now();
  let elapsed = null;
  try {
    const response = await fetch('health', {cache: 'no-store', signal: controller.signal});
    if (!response.ok || (await response.json()).status !== 'ok') {
      throw new Error('Unexpected health response');
    }
    elapsed = performance.now() - start;
    const unit = document.createElement('small');
    unit.textContent = 'ms';
    time.replaceChildren(elapsed.toFixed(0), unit);
    result.textContent = 'Service online. Checked at ' + new Date().toLocaleTimeString() + '.';
    stage.dataset.state = 'ok';
  } catch {
    time.textContent = 'No reply';
    result.textContent = controller.signal.aborted
      ? 'The request timed out. Try again.'
      : 'I couldn’t verify the service. Try again.';
    stage.dataset.state = 'failed';
  } finally {
    clearTimeout(timeout);
    checks.push(elapsed);
    if (checks.length > slots) checks.shift();
    drawChecks();
    if (trip) trip.effect.updateTiming({iterations: Math.floor(trip.currentTime / 1400) + 1});
    button.disabled = false;
  }
}

button.addEventListener('click', checkHealth);
checkHealth();
