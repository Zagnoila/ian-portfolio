// Every thumbnail links to its full image when the dialog isn't available.
const viewer = document.querySelector('dialog');
const pictures = Array.from(document.querySelectorAll('a.zoom'));
if (viewer && typeof viewer.showModal === 'function') {
  const image = viewer.querySelector('img');
  const label = viewer.querySelector('p');
  const full = viewer.querySelector('a');
  const zoom = viewer.querySelector('[data-zoom]');
  const inspection = viewer.querySelector('.inspection');
  let index = 0;

  function setZoom(zoomed) {
    zoom.setAttribute('aria-pressed', String(zoomed));
    zoom.textContent = zoomed ? 'Fit image −' : 'Zoom in +';
    inspection.classList.toggle('zoomed', zoomed);
    if (zoomed) {
      inspection.tabIndex = 0;
      inspection.scrollLeft = (inspection.scrollWidth - inspection.clientWidth) / 2;
      inspection.scrollTop = (inspection.scrollHeight - inspection.clientHeight) / 2;
      inspection.focus({preventScroll: true});
    } else {
      inspection.removeAttribute('tabindex');
    }
  }
  zoom.addEventListener('click', () => setZoom(!inspection.classList.contains('zoomed')));

  function showPicture(position) {
    setZoom(false);
    index = (position + pictures.length) % pictures.length;
    const selected = pictures[index];
    const caption = selected.parentElement.querySelector('figcaption');
    image.alt = selected.querySelector('img').alt;
    image.src = full.href = selected.href;
    label.textContent = caption.textContent;
  }
  pictures.forEach((item, i) => item.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showPicture(i);
    viewer.showModal();
  }));
  viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
  viewer.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => showPicture(index + Number(button.dataset.step)));
  });
  viewer.addEventListener('keydown', event => {
    if (inspection.classList.contains('zoomed')) return;
    if (event.key === 'ArrowLeft') showPicture(index - 1);
    if (event.key === 'ArrowRight') showPicture(index + 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
