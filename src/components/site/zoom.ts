/* On phones, screenshots are too small to read: tapping one opens it large, to pan around. */
import { t } from '../../i18n/runtime';

const SCREENS = '.il-screen img, .il-states img, .il-grid li img, .shot img';
const phone = matchMedia('(max-width: 759px)');

if (phone.matches) {
	const dialog = document.createElement('dialog');
	dialog.className = 'zoom';
	dialog.innerHTML = '<div class="zoom-scroll"><img alt="" /></div><button type="button">✕</button>';
	document.body.append(dialog);
	const big = dialog.querySelector('img')!;
	const scroller = dialog.querySelector<HTMLElement>('.zoom-scroll')!;
	const close = dialog.querySelector('button')!;
	close.setAttribute('aria-label', t('Close'));
	close.addEventListener('click', () => dialog.close());

	const open = (img: HTMLImageElement) => {
		big.alt = img.alt;
		big.classList.toggle('is-tall', img.naturalHeight > img.naturalWidth);
		big.onload = () => scroller.scrollTo((scroller.scrollWidth - scroller.clientWidth) / 2, 0);
		big.src = img.currentSrc || img.src;
		dialog.showModal();
	};

	document.querySelectorAll<HTMLImageElement>(SCREENS).forEach((img) => {
		img.dataset.zoom = '';
		img.tabIndex = 0;
		img.setAttribute('role', 'button');
		img.setAttribute('aria-label', `${img.alt} ${t('Tap to enlarge')}`.trim());
		img.addEventListener('click', () => open(img));
		img.addEventListener('keydown', (e) => e.key === 'Enter' && open(img));
	});
}
