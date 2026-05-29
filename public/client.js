const editor  = document.getElementById('editor');
const preview = document.getElementById('preview');
const statusDot  = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');

const socket = io();

socket.on('connect', () => {
  statusDot.classList.add('online');
  statusText.textContent = 'connected';
});

socket.on('disconnect', () => {
  statusDot.classList.remove('online');
  statusText.textContent = 'disconnected';
});

socket.on('init', (text) => {
  editor.value = text;
  renderPreview(text);
});

socket.on('text-update', (text) => {
  editor.value = text;
  renderPreview(text);
});


editor.addEventListener('input', () => {
  const text = editor.value;

  renderPreview(text);

  socket.emit('text-change', text);
});

function renderPreview(text) {
  preview.innerHTML = marked.parse(text);
}
