/* Loads the chosen template for a project page.
   Template = data.js "template", or ?template=lotus|royal|minimal|silk|champa|romduol to preview another design. */
(function () {
  var TEMPLATES = ["lotus", "royal", "minimal", "silk", "champa", "romduol"];
  var base = document.currentScript.src.replace(/load\.js(\?.*)?$/, "");
  var asked = new URLSearchParams(location.search).get("template");
  var name = TEMPLATES.indexOf(asked) >= 0 ? asked : (window.INVITE && window.INVITE.template) || "lotus";
  document.write(
    '<link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />' +
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600&family=Marcellus&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Kantumruy+Pro:wght@400;500;600&family=Moul&family=Noto+Serif+Khmer:wght@400;500;700&family=Pinyon+Script&family=Gilda+Display&family=Playfair+Display:ital,wght@0,500;0,600;1,500&family=Fraunces:ital,wght@0,400;0,600;1,400&display=swap" />' +
    '<link rel="stylesheet" href="' + base + 'shared/tw.css" />' +
    '<link rel="stylesheet" href="' + base + 'shared/common.css" />' +
    '<link rel="stylesheet" href="' + base + name + '/style.css" />' +
    '<script src="' + base + name + '/template.js"><\/script>' +
    '<script src="' + base + 'core.js"><\/script>'
  );
})();
