import { sections } from '@params';
import { initSectionNavigation, initSectionToggles } from './navigation/sections.mjs';
import { syncSidebarFade } from './navigation/reading-fade.mjs';

// Run beside the rendered sidebar, before deferred scripts and the first paint.
initSectionToggles(sections.storageKey);
initSectionNavigation();
syncSidebarFade();

// The outline follows the sidebar in the HTML and narrows the article, so breadcrumbs can
// still rewrap. Measure them once the layout is complete, at the marker the first paint
// waits for, rather than waiting for the deferred site bundle.
function includeContextHeader() {
    if (!document.getElementById('site-render-ready') && document.readyState === 'loading') {
        requestAnimationFrame(includeContextHeader);
        return;
    }
    const breadcrumb = document.querySelector('.breadcrumb');
    const height = breadcrumb?.getBoundingClientRect().height;
    if (height) document.documentElement.style.setProperty('--site-breadcrumb-card-height', `${height}px`);
    initSectionNavigation();
}
requestAnimationFrame(includeContextHeader);
