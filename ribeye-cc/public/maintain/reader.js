const form = document.querySelector('#unlock');
const password = document.querySelector('#password');
const status = document.querySelector('#status');
const manual = document.querySelector('#manual');
const lock = document.querySelector('#lock');
const submit = form.querySelector('button');
let attempt = 0;

function lockManual() {
  attempt++;
  manual.replaceChildren();
  manual.hidden = lock.hidden = true;
  form.hidden = submit.disabled = false;
  password.value = status.textContent = '';
}

const bytes = value => Uint8Array.from(atob(value), character => character.charCodeAt(0));

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled) return;
  const pending = ++attempt;
  submit.disabled = true;
  status.textContent = '正在解鎖…';
  try {
    const keyMaterial = await crypto.subtle.importKey('raw', new TextEncoder().encode(password.value), 'PBKDF2', false, ['deriveKey']);
    const response = await fetch('/maintain/manual.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('download');
    const { salt, iv, ciphertext } = await response.json();
    const key = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', hash: 'SHA-256', salt: bytes(salt), iterations: 600000 },
      keyMaterial, { name: 'AES-GCM', length: 256 }, false, ['decrypt']
    );
    const plaintext = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(iv) }, key, bytes(ciphertext));
    if (pending !== attempt) return;
    // Authenticated HTML is rendered from the owner's Markdown by the offline publisher.
    manual.innerHTML = new TextDecoder().decode(plaintext);
    password.value = status.textContent = '';
    form.hidden = true;
    manual.hidden = lock.hidden = false;
    lock.focus();
  } catch (error) {
    if (pending !== attempt) return;
    status.textContent = error.name === 'OperationError' ? '解鎖失敗，請確認密碼後再試。' : '無法讀取加密手冊，請重新整理後再試。';
    password.select();
  } finally {
    if (pending === attempt) submit.disabled = false;
  }
});

lock.addEventListener('click', () => { lockManual(); password.focus(); });
window.addEventListener('pagehide', lockManual);
