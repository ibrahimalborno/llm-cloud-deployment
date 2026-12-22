const panel = document.querySelector('section');
const heading = document.querySelector('h2');
const result = document.querySelector('#result');
const button = document.querySelector('button');

async function checkHealth() {
  button.disabled = true;
  panel.dataset.state = 'pending';
  heading.textContent = 'Checking service…';
  result.textContent = 'Waiting for Flask to respond.';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  const start = performance.now();
  try {
    const response = await fetch('health', {cache: 'no-store', signal: controller.signal});
    if (!response.ok || (await response.json()).status !== 'ok') {
      throw new Error('Unexpected health response');
    }
    const elapsed = (performance.now() - start).toFixed(1);
    heading.textContent = 'Service online';
    result.textContent = elapsed + ' ms round trip · Checked at ' + new Date().toLocaleTimeString();
    panel.dataset.state = 'ok';
  } catch {
    heading.textContent = 'Check failed';
    result.textContent = controller.signal.aborted
      ? 'The request timed out. Try again.'
      : 'I couldn’t verify the service. Try again.';
    panel.dataset.state = 'failed';
  } finally {
    clearTimeout(timeout);
    button.disabled = false;
  }
}

button.addEventListener('click', checkHealth);
checkHealth();
