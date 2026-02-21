// ==UserScript==
// @name         blindspot
// @namespace    http://tampermonkey.net/
// @version      2.0
// @description  Disables BlurSpy-based anti-cheating detection mechanisms
// @author       Gratian Sekulski
// @match        https://www.testportal.pl/*
// @match        https://*.testportal.pl/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
  "use strict";

  var DummyBlurSpy = function () {
    this.start = function () {};
    this.getBlursCount = function () {
      return 0;
    };
  };

  Object.defineProperty(window, "BlurSpy", {
    value: DummyBlurSpy,
    writable: false,
    configurable: false,
  });

  var originalAddEventListener = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (type, listener, options) {
    if (type === "blur" || type === "focus" || type === "visibilitychange") {
      console.log("Blocked event listener:", type);
      return;
    }
    return originalAddEventListener.call(this, type, listener, options);
  };

  Object.defineProperty(document, "hidden", {
    get: function () {
      return false;
    },
  });
  Object.defineProperty(document, "visibilityState", {
    get: function () {
      return "visible";
    },
  });

  console.log("disabled");
})();
