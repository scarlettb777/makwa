(function () {
  "use strict";

  var world = document.getElementById("world");
  var bear = document.getElementById("bear");
  var bearSprite = document.getElementById("bearSprite");
  var leftButton = document.getElementById("leftButton");
  var rightButton = document.getElementById("rightButton");
  var welcomeHint = document.getElementById("welcomeHint");
  var positionStatus = document.getElementById("positionStatus");
  var scoreElement = document.getElementById("score");
  var winMessage = document.getElementById("winMessage");
  var playAgain = document.getElementById("playAgain");
  var installButton = document.getElementById("installButton");
  var offlineBadge = document.getElementById("offlineBadge");
  var fireflies = document.querySelectorAll(".firefly");

  var keys = { left: false, right: false };
  var x = 0;
  var lastTime = 0;
  var started = false;
  var collected = [false, false, false];
  var score = 0;
  var lastRegion = "";
  var deferredInstallPrompt = null;
  var walkFrames = [
    "./assets/bear-walk-1.png",
    "./assets/bear-walk-2.png",
    "./assets/bear-walk-3.png",
    "./assets/bear-walk-4.png"
  ];
  var walkFrameIndex = 1;
  var walkElapsed = 0;
  var tapStepTimer = 0;
  var requestFrame = window.requestAnimationFrame || function (callback) {
    return window.setTimeout(function () { callback(Date.now()); }, 16);
  };

  function maxX() {
    return Math.max(0, world.clientWidth - bear.offsetWidth);
  }

  function showWalkFrame(index) {
    walkFrameIndex = index;
    bearSprite.src = walkFrames[walkFrameIndex];
  }

  function showTapStep() {
    window.clearTimeout(tapStepTimer);
    showWalkFrame((walkFrameIndex + 1) % walkFrames.length);
    bear.classList.add("walking");
    tapStepTimer = window.setTimeout(function () {
      tapStepTimer = 0;
      if (!keys.left && !keys.right) {
        bear.classList.remove("walking");
        showWalkFrame(1);
      }
    }, 135);
  }

  function clampPosition() {
    var maximum = maxX();
    if (!started) {
      x = maximum * 0.09;
    }
    x = Math.max(0, Math.min(maximum, x));
    bear.style.transform = "translate3d(" + x + "px, 0, 0)";
  }

  function setDirection(direction, active) {
    keys[direction] = active;
    var button = direction === "left" ? leftButton : rightButton;
    if (active) {
      button.classList.add("active");
      bear.classList.remove(direction === "left" ? "facing-right" : "facing-left");
      bear.classList.add(direction === "left" ? "facing-left" : "facing-right");
      if (!started) {
        started = true;
        welcomeHint.classList.add("dismissed");
      }
    } else {
      button.classList.remove("active");
    }
  }

  function stopAll() {
    setDirection("left", false);
    setDirection("right", false);
  }

  function bindControl(button, direction) {
    button.addEventListener("touchstart", function (event) {
      event.preventDefault();
      setDirection(direction, true);
      if (navigator.vibrate) { navigator.vibrate(10); }
    }, { passive: false });

    button.addEventListener("touchend", function (event) {
      event.preventDefault();
      setDirection(direction, false);
    }, { passive: false });

    button.addEventListener("touchcancel", function () {
      setDirection(direction, false);
    });

    button.addEventListener("mousedown", function (event) {
      event.preventDefault();
      setDirection(direction, true);
    });

    button.addEventListener("mouseup", function () {
      setDirection(direction, false);
    });

    button.addEventListener("mouseleave", function () {
      setDirection(direction, false);
    });

    button.addEventListener("click", function () {
      var step = Math.min(64, world.clientWidth * 0.06);
      x += direction === "left" ? -step : step;
      x = Math.max(0, Math.min(maxX(), x));
      bear.style.transform = "translate3d(" + x + "px, 0, 0)";
      showTapStep();
      announcePosition();
      collectNearbyFireflies();
    });
  }

  function directionForKey(key) {
    if (key === "ArrowLeft" || key === "a" || key === "A") { return "left"; }
    if (key === "ArrowRight" || key === "d" || key === "D") { return "right"; }
    return null;
  }

  function announcePosition() {
    var maximum = maxX();
    var ratio = maximum ? x / maximum : 0;
    var region = ratio < 0.33 ? "left side" : ratio > 0.66 ? "right side" : "middle";
    if (region !== lastRegion) {
      lastRegion = region;
      positionStatus.textContent = "Bear is near the " + region + " of the forest.";
    }
  }

  function collectNearbyFireflies() {
    var maximum = maxX();
    if (!maximum) { return; }
    var bearCenter = ((x + bear.offsetWidth * 0.5) / world.clientWidth) * 100;
    var threshold = Math.max(4.5, (bear.offsetWidth / world.clientWidth) * 38);

    for (var i = 0; i < fireflies.length; i += 1) {
      if (!collected[i]) {
        var target = parseFloat(fireflies[i].getAttribute("data-x"));
        if (Math.abs(bearCenter - target) < threshold) {
          collected[i] = true;
          score += 1;
          fireflies[i].classList.add("collected");
          scoreElement.textContent = String(score);
          positionStatus.textContent = "Firefly found. " + score + " of 3.";
          if (navigator.vibrate) { navigator.vibrate([18, 30, 18]); }
        }
      }
    }

    if (score === 3 && winMessage.hidden) {
      stopAll();
      winMessage.hidden = false;
    }
  }

  function resetGame() {
    score = 0;
    collected = [false, false, false];
    scoreElement.textContent = "0";
    winMessage.hidden = true;
    for (var i = 0; i < fireflies.length; i += 1) {
      fireflies[i].classList.remove("collected");
    }
    x = maxX() * 0.09;
    bear.style.transform = "translate3d(" + x + "px, 0, 0)";
    positionStatus.textContent = "New forest adventure started.";
  }

  function update(time) {
    var delta = Math.min(0.04, Math.max(0, (time - lastTime) / 1000));
    var movement = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    var speed = Math.max(145, world.clientWidth * 0.27);

    if (movement !== 0) {
      x += movement * speed * delta;
      x = Math.max(0, Math.min(maxX(), x));
      bear.style.transform = "translate3d(" + x + "px, 0, 0)";
      bear.classList.add("walking");
      walkElapsed += delta;
      if (walkElapsed >= 0.12) {
        walkElapsed -= 0.12;
        showWalkFrame((walkFrameIndex + 1) % walkFrames.length);
      }
      announcePosition();
      collectNearbyFireflies();
    } else {
      bear.classList.remove("walking");
      walkElapsed = 0;
      if (!tapStepTimer && walkFrameIndex !== 1) {
        showWalkFrame(1);
      }
    }

    lastTime = time;
    requestFrame(update);
  }

  bindControl(leftButton, "left");
  bindControl(rightButton, "right");

  document.addEventListener("keydown", function (event) {
    var direction = directionForKey(event.key);
    if (direction) {
      event.preventDefault();
      setDirection(direction, true);
    }
  });

  document.addEventListener("keyup", function (event) {
    var direction = directionForKey(event.key);
    if (direction) {
      event.preventDefault();
      setDirection(direction, false);
    }
  });

  window.addEventListener("blur", stopAll);
  window.addEventListener("resize", clampPosition);
  playAgain.addEventListener("click", resetGame);

  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredInstallPrompt = event;
    installButton.hidden = false;
  });

  installButton.addEventListener("click", function () {
    if (!deferredInstallPrompt) { return; }
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.then(function () {
      deferredInstallPrompt = null;
      installButton.hidden = true;
    });
  });

  function updateConnectionLabel() {
    offlineBadge.textContent = navigator.onLine ? "Works offline" : "Playing offline";
  }

  window.addEventListener("online", updateConnectionLabel);
  window.addEventListener("offline", updateConnectionLabel);
  updateConnectionLabel();
  clampPosition();
  requestFrame(update);

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () {
        offlineBadge.textContent = "Offline setup pending";
      });
    });
  }
}());
