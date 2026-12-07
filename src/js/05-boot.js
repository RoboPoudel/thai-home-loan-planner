/* startup: modules call uiInit() when they are ready; the page is translated and drawn once, at the end (js/99-boot.js) */
window.BOOTING=true;
function uiInit(){ if(!window.BOOTING){ applyLang(); route(); } }
