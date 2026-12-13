/** Script inline para <head>: activa el modo "reveal" antes del primer pintado
    y lo desactiva a los 3 s si PageEffects no llegó a montarse (ver PageEffects.tsx). */
export const REVEAL_BOOT = `(function(){try{if(!('IntersectionObserver' in window))return;var d=document.documentElement;d.classList.add('js-reveal');setTimeout(function(){if(!window.__kcReveal)d.classList.remove('js-reveal')},3000)}catch(e){}})();`;
