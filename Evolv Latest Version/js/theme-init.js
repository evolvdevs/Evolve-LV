/* Runs before the page paints, so the saved theme / language
   is applied with no flash. */
(function () {
    try {
        var root = document.documentElement;
        if (localStorage.getItem("evolv-theme") === "dark") {
            root.setAttribute("data-theme", "dark");
        }
        if (localStorage.getItem("evolv-lang") === "ar") {
            root.lang = "ar";
            root.dir = "rtl";
        }
    } catch (e) { /* storage blocked: fall back to defaults */ }
})();
