// Builds the contact address in the browser so it isn't in the HTML for spam crawlers.
(function () {
  var a = ["hello", "hurah.us"].join(String.fromCharCode(64));
  document.querySelectorAll("a.contact").forEach(function (el) {
    el.href = "mailto:" + a;
    if (el.dataset.show !== undefined) el.textContent = a;
  });
})();
