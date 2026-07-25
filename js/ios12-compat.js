(function () {
  "use strict";

  var ua = navigator.userAgent || "";
  var iosMatch = ua.match(/OS (\d+)[_\.](\d+)/i);
  var iosMajor = iosMatch ? parseInt(iosMatch[1], 10) : 0;
  var isIOS = /iP(hone|ad|od)/i.test(ua);
  var isIOS12 = isIOS && iosMajor > 0 && iosMajor <= 12;
  var root = document.documentElement;

  root.classList.add("js");
  if (isIOS) root.classList.add("ios");
  if (isIOS12) root.classList.add("ios12");

  window.LITTLE_BEAR_DEVICE = {
    isIOS: isIOS,
    isIOS12: isIOS12,
    iosMajor: iosMajor,
    standalone: window.navigator.standalone === true
  };

  if (!Object.fromEntries) {
    Object.fromEntries = function (entries) {
      var output = {};
      for (var i = 0; i < entries.length; i += 1) {
        output[entries[i][0]] = entries[i][1];
      }
      return output;
    };
  }

  if (!Promise.allSettled) {
    Promise.allSettled = function (promises) {
      return Promise.all(Array.prototype.map.call(promises, function (promise) {
        return Promise.resolve(promise).then(function (value) {
          return { status: "fulfilled", value: value };
        }, function (reason) {
          return { status: "rejected", reason: reason };
        });
      }));
    };
  }

  if (window.NodeList && !NodeList.prototype.forEach) {
    NodeList.prototype.forEach = Array.prototype.forEach;
  }

  if (window.HTMLCollection && !HTMLCollection.prototype.forEach) {
    HTMLCollection.prototype.forEach = Array.prototype.forEach;
  }

  if (window.Element && !Element.prototype.append) {
    Element.prototype.append = function () {
      var fragment = document.createDocumentFragment();
      for (var i = 0; i < arguments.length; i += 1) {
        var item = arguments[i];
        fragment.appendChild(item instanceof Node ? item : document.createTextNode(String(item)));
      }
      this.appendChild(fragment);
    };
  }

  if (window.Element && !Element.prototype.replaceChildren) {
    Element.prototype.replaceChildren = function () {
      while (this.firstChild) this.removeChild(this.firstChild);
      this.append.apply(this, arguments);
    };
  }

  if (!window.performance) window.performance = {};
  if (!window.performance.now) {
    var startedAt = Date.now();
    window.performance.now = function () { return Date.now() - startedAt; };
  }

  function setViewportSize() {
    var width = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
    var height = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);
    root.style.setProperty("--app-width", width + "px");
    root.style.setProperty("--app-height", height + "px");
  }

  setViewportSize();
  window.addEventListener("resize", setViewportSize, false);
  window.addEventListener("orientationchange", function () {
    setTimeout(setViewportSize, 60);
    setTimeout(setViewportSize, 300);
  }, false);
  window.addEventListener("pageshow", setViewportSize, false);

  document.addEventListener("touchmove", function (event) {
    if (document.body && document.body.getAttribute("data-game-mode") === "play") {
      event.preventDefault();
    }
  }, { passive: false });
})();
