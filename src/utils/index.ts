/**
 * Smoothly scrolls the page from the current position to the bottom (or top).
 * @param direction 'down' | 'up'
 * @param duration Duration of the scroll in milliseconds
 */
export function smoothVerticalScroll(direction: 'down' | 'up' = 'down', duration: number = 2000) {
	const start = window.scrollY;
	const end = direction === 'down' ? document.body.scrollHeight - window.innerHeight : 0;
	const distance = end - start;
	const startTime = performance.now();

	function animateScroll(currentTime: number) {
		const elapsed = currentTime - startTime;
		const progress = Math.min(elapsed / duration, 1);
		const ease = progress < 0.5
			? 2 * progress * progress
			: -1 + (4 - 2 * progress) * progress;
		window.scrollTo(0, start + distance * ease);
		if (progress < 1) {
			requestAnimationFrame(animateScroll);
		}
	}
	requestAnimationFrame(animateScroll);
}

/**
 * Smoothly zooms in on a DOM element by scaling it up and centering it in the viewport.
 * @param selector CSS selector for the element to zoom in on
 * @param scale Zoom scale (e.g., 2 for 200%)
 * @param duration Duration of the zoom animation in ms
 */
export function zoomInOnElement(selector: string, scale: number = 2, duration: number = 1000) {
	const el = document.querySelector(selector) as HTMLElement;
	if (!el) return;
	const rect = el.getBoundingClientRect();
	const scrollX = window.scrollX || window.pageXOffset;
	const scrollY = window.scrollY || window.pageYOffset;
	// Center the element in the viewport
	const targetX = rect.left + rect.width / 2 + scrollX - window.innerWidth / 2;
	const targetY = rect.top + rect.height / 2 + scrollY - window.innerHeight / 2;
	window.scrollTo({ left: targetX, top: targetY, behavior: 'smooth' });
	// Animate scale
	el.style.transition = `transform ${duration}ms cubic-bezier(0.4,0,0.2,1)`;
	el.style.transformOrigin = 'center center';
	el.style.transform = `scale(${scale})`;
}

/**
 * Smoothly zooms out from a DOM element by resetting its scale.
 * @param selector CSS selector for the element to zoom out from
 * @param duration Duration of the zoom-out animation in ms
 */
export function zoomOutFromElement(selector: string, duration: number = 1000) {
	const el = document.querySelector(selector) as HTMLElement;
	if (!el) return;
	el.style.transition = `transform ${duration}ms cubic-bezier(0.4,0,0.2,1)`;
	el.style.transform = 'scale(1)';
}