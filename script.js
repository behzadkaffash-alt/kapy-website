const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('copyMint').addEventListener('click', async () => {
  const address = document.getElementById('mintAddress').textContent.trim();
  const message = document.getElementById('copyMessage');
  try {
    await navigator.clipboard.writeText(address);
    message.textContent = 'Address copied.';
  } catch {
    message.textContent = 'Please select and copy the address manually.';
  }
});
