'use strict';

(function () {
    let KEY = "jouer-scroll-y";

    try {
        let y = sessionStorage.getItem(KEY);
        if (y !== null) {
            sessionStorage.removeItem(KEY);
            let position = parseInt(y, 10) || 0;
            if ("scrollRestoration" in history) {
                history.scrollRestoration = "manual";
            }
            window.scrollTo(0, position);
            window.addEventListener("load", function () {
                window.scrollTo(0, position);
            });
        }
    } catch (e) { }

    document.querySelectorAll(".js-actualiser").forEach(function (bouton) {
        bouton.addEventListener("click", function () {
            try {
                sessionStorage.setItem(KEY, String(window.scrollY));
            } catch (e) { }
            window.location.reload();
        });
    });
})();