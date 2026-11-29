/* Builds the contact address in the browser and places a mailto link inside
   every [data-contact] element. The address is stored as character codes so
   that it does not appear in plain text in the page. Without JavaScript the
   element keeps its fallback sentence. */
(function () {
  "use strict";
  var fragments = [[104, 105], [64], [118, 97, 114, 100, 101, 118, 101, 114, 107], [46, 110, 111]];
  var address = "";
  for (var i = 0; i < fragments.length; i++) {
    address += String.fromCharCode.apply(null, fragments[i]);
  }
  var nodes = document.querySelectorAll("[data-contact]");
  for (var j = 0; j < nodes.length; j++) {
    var link = document.createElement("a");
    link.href = "mailto:" + address;
    link.textContent = address;
    nodes[j].textContent = "";
    nodes[j].appendChild(link);
  }
})();
