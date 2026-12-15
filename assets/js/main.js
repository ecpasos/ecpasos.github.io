(function () {
  "use strict";

  var LAYER_READOUTS = {
    all: "All layers: 5 systems across PCB and FPGA hardware, MCU firmware, ROS 2 control, and vision.",
    hardware: "Hardware & PCB: 5 systems — 8-DoF hand mechanics, 3-ESP32 rover, STM32 Pyboard, OpenManipulator-X, Kria KV260 FPGA.",
    firmware: "Firmware & MCU: 3 systems — Feetech 1 Mbps sync-write, 20 kHz ESP32/ESP-NOW, 10 ms MicroPython FSM.",
    ros: "ROS 2 & Vision: 4 systems — ros2_control + MediaPipe/Foxglove, Nav2 frontier explorer, RealSense IK, KV260 720p camera pipeline."
  };

  function initLayerInspector() {
    var buttons = document.querySelectorAll(".layer-btn[data-layer]");
    var entries = document.querySelectorAll(".project-entry[data-layers]");
    var readout = document.querySelector(".inspector-readout");

    if (!buttons.length || !entries.length) {
      return;
    }

    function applyLayer(selectedLayer) {
      buttons.forEach(function (btn) {
        var isMatch = btn.getAttribute("data-layer") === selectedLayer;
        btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
      });

      entries.forEach(function (entry) {
        var rawLayers = entry.getAttribute("data-layers") || "";
        var layers = rawLayers.split(/\s+/).filter(Boolean);
        var specRows = entry.querySelectorAll(".spec-lines li[data-layer]");

        if (selectedLayer === "all") {
          entry.classList.remove("is-dimmed", "is-highlighted");
        } else if (layers.indexOf(selectedLayer) !== -1) {
          entry.classList.remove("is-dimmed");
          entry.classList.add("is-highlighted");
        } else {
          entry.classList.add("is-dimmed");
          entry.classList.remove("is-highlighted");
        }

        specRows.forEach(function (row) {
          var rowLayer = row.getAttribute("data-layer");
          if (selectedLayer !== "all" && rowLayer === selectedLayer) {
            row.classList.add("is-layer-match");
          } else {
            row.classList.remove("is-layer-match");
          }
        });
      });

      if (readout && LAYER_READOUTS[selectedLayer]) {
        readout.textContent = LAYER_READOUTS[selectedLayer];
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLayer(btn.getAttribute("data-layer"));
      });
    });
  }

  function copyTextFallback(text) {
    var input = document.createElement("input");
    input.type = "text";
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "absolute";
    input.style.left = "-9999px";
    document.body.appendChild(input);
    input.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(input);
    return ok;
  }

  function initCopyButtons() {
    var copyButtons = document.querySelectorAll("[data-copy-email]");
    if (!copyButtons.length) {
      return;
    }

    copyButtons.forEach(function (btn) {
      var defaultLabel = btn.textContent;
      var resetTimer = null;

      btn.addEventListener("click", function () {
        var email = btn.getAttribute("data-copy-email");
        if (!email) {
          return;
        }

        var showConfirmation = function (succeeded) {
          if (resetTimer) {
            window.clearTimeout(resetTimer);
          }
          btn.textContent = succeeded ? "Copied " + email : "Copy failed — use " + email;
          resetTimer = window.setTimeout(function () {
            btn.textContent = defaultLabel;
          }, 2400);
        };

        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(email).then(
            function () {
              showConfirmation(true);
            },
            function () {
              showConfirmation(copyTextFallback(email));
            }
          );
        } else {
          showConfirmation(copyTextFallback(email));
        }
      });
    });
  }

  function initPrintButtons() {
    var printButtons = document.querySelectorAll("[data-print-resume]");
    printButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.print();
      });
    });
  }

  initLayerInspector();
  initCopyButtons();
  initPrintButtons();
})();
