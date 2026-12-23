const canvas = document.getElementById("game-canvas");
const context = canvas.getContext("2d");

function roundedRect(x, y, width, height, radius, fill, stroke) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
  if (fill) {
    context.fillStyle = fill;
    context.fill();
  }
  if (stroke) {
    context.strokeStyle = stroke;
    context.lineWidth = 3;
    context.stroke();
  }
}

function roomFloor(x, y, width, height, color) {
  context.fillStyle = color;
  context.fillRect(x, y, width, height);

  context.save();
  context.globalAlpha = 0.16;
  context.strokeStyle = "#ffffff";
  context.lineWidth = 2;
  for (let tileY = y + 32; tileY < y + height; tileY += 32) {
    context.beginPath();
    context.moveTo(x, tileY);
    context.lineTo(x + width, tileY);
    context.stroke();
  }
  for (let tileX = x + 32; tileX < x + width; tileX += 32) {
    context.beginPath();
    context.moveTo(tileX, y);
    context.lineTo(tileX, y + height);
    context.stroke();
  }
  context.restore();
}

function wall(x, y, width, height) {
  context.fillStyle = "#86aebb";
  context.fillRect(x, y, width, height);
  context.fillStyle = "#dff1f3";
  context.fillRect(x + 3, y + 3, Math.max(0, width - 6), 4);
  context.fillStyle = "#628c9c";
  context.fillRect(x, y + height - 5, width, 5);
}

function roomLabel(text, x, y, color = "#31566a") {
  context.fillStyle = "rgba(255,255,255,0.92)";
  roundedRect(x - 65, y - 24, 130, 32, 16, "rgba(255,255,255,0.92)");
  context.fillStyle = color;
  context.font = "700 15px Segoe UI, Arial";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(text, x, y - 8);
  context.textBaseline = "alphabetic";
}

function plant(x, y) {
  context.fillStyle = "#cf916a";
  context.beginPath();
  context.moveTo(x - 13, y);
  context.lineTo(x + 13, y);
  context.lineTo(x + 9, y + 24);
  context.lineTo(x - 9, y + 24);
  context.closePath();
  context.fill();

  context.fillStyle = "#48a878";
  [-18, -9, 0, 9, 18].forEach((offset, index) => {
    context.beginPath();
    context.ellipse(x + offset, y - 6 - (index % 2) * 5, 7, 15, offset / 18, 0, Math.PI * 2);
    context.fill();
  });
}

function chair(x, y, color) {
  roundedRect(x, y, 38, 30, 8, color, "#ffffff");
  roundedRect(x + 3, y - 13, 32, 17, 7, color, "#ffffff");
  context.fillStyle = "#6d8794";
  context.fillRect(x + 5, y + 28, 5, 8);
  context.fillRect(x + 28, y + 28, 5, 8);
}

function bed(x, y, blanketColor) {
  roundedRect(x, y, 86, 42, 7, "#ffffff", "#789baa");
  roundedRect(x + 8, y + 7, 25, 28, 5, "#b9dce8");
  roundedRect(x + 37, y + 7, 41, 28, 5, blanketColor);
  context.fillStyle = "#789baa";
  context.fillRect(x - 4, y + 9, 5, 24);
  context.fillRect(x + 85, y + 9, 5, 24);
}

function cabinet(x, y, color) {
  roundedRect(x, y, 62, 34, 5, color, "#ffffff");
  context.fillStyle = "rgba(49,86,106,0.35)";
  context.fillRect(x + 30, y + 5, 2, 24);
  context.fillRect(x + 7, y + 16, 48, 2);
}

function poster(x, y, color, symbol) {
  context.fillStyle = "#ffffff";
  context.fillRect(x - 21, y - 25, 42, 50);
  context.fillStyle = color;
  context.fillRect(x - 17, y - 21, 34, 42);
  context.fillStyle = "#ffffff";
  context.font = "700 22px Arial";
  context.textAlign = "center";
  context.fillText(symbol, x, y + 8);
}

function drawWaitingPatient(x, y, patient) {
  context.save();
  context.translate(x, y);

  if (patient.selected) {
    context.strokeStyle = "#377fa4";
    context.lineWidth = 4;
    context.setLineDash([7, 5]);
    context.beginPath();
    context.ellipse(0, -7, 39, 55, 0, 0, Math.PI * 2);
    context.stroke();
    context.setLineDash([]);
  }

  const urgencyColors = {
    High: "#dc3545",
    Medium: "#f0a500",
    Low: "#39a96b"
  };
  const urgencyColor = urgencyColors[patient.urgency];

  if (patient.urgency === "High") {
    context.strokeStyle = "#dc3545";
    context.lineWidth = 4;
    context.beginPath();
    context.ellipse(0, -7, 30, 46, 0, 0, Math.PI * 2);
    context.stroke();
    context.strokeStyle = "rgba(220,53,69,0.45)";
    context.lineWidth = 2;
    context.beginPath();
    context.ellipse(0, -7, 35, 51, 0, 0, Math.PI * 2);
    context.stroke();
  }

  context.fillStyle = "rgba(49,86,106,0.16)";
  context.beginPath();
  context.ellipse(0, 25, 21, 6, 0, 0, Math.PI * 2);
  context.fill();

  // Seated legs.
  context.fillStyle = patient.pants;
  context.fillRect(-13, 4, 10, 21);
  context.fillRect(3, 4, 10, 21);
  context.fillStyle = "#384d59";
  context.fillRect(-16, 22, 14, 5);
  context.fillRect(2, 22, 14, 5);

  // Torso.
  roundedRect(-17, -19, 34, 28, 7, patient.shirt);
  context.fillStyle = patient.shirt;
  context.fillRect(-18, -11, 36, 18);

  // Arms.
  context.strokeStyle = patient.skin;
  context.lineWidth = 7;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(-15, -12);
  context.lineTo(-23, 2);
  context.moveTo(15, -12);
  context.lineTo(23, 2);
  context.stroke();
  context.lineCap = "butt";

  // Head.
  context.fillStyle = patient.skin;
  context.beginPath();
  context.arc(0, -31, 14, 0, Math.PI * 2);
  context.fill();

  // Hair or headwear.
  context.fillStyle = patient.hair;
  if (patient.style === "bun") {
    context.beginPath();
    context.arc(0, -44, 6, 0, Math.PI * 2);
    context.fill();
    context.beginPath();
    context.arc(0, -38, 14, Math.PI, Math.PI * 2);
    context.fill();
  } else if (patient.style === "cap") {
    context.beginPath();
    context.arc(0, -38, 14, Math.PI, Math.PI * 2);
    context.fill();
    context.fillRect(-14, -39, 29, 5);
  } else if (patient.style === "curly") {
    [[-10,-40],[0,-43],[10,-40],[-14,-35],[14,-35]].forEach(([hx, hy]) => {
      context.beginPath();
      context.arc(hx, hy, 7, 0, Math.PI * 2);
      context.fill();
    });
  } else {
    context.beginPath();
    context.arc(0, -38, 14, Math.PI, Math.PI * 2);
    context.fill();
  }

  // Face details.
  context.fillStyle = "#31566a";
  context.beginPath();
  context.arc(-5, -31, 1.3, 0, Math.PI * 2);
  context.arc(5, -31, 1.3, 0, Math.PI * 2);
  context.fill();

  if (patient.glasses) {
    context.strokeStyle = "#31566a";
    context.lineWidth = 1.5;
    context.beginPath();
    context.arc(-5, -31, 4.5, 0, Math.PI * 2);
    context.arc(5, -31, 4.5, 0, Math.PI * 2);
    context.moveTo(-0.5, -31);
    context.lineTo(0.5, -31);
    context.stroke();
  }

  context.strokeStyle = "#a85f67";
  context.lineWidth = 1.3;
  context.beginPath();
  context.arc(0, -27, 4, 0.15 * Math.PI, 0.85 * Math.PI);
  context.stroke();

  if (patient.accessory === "scarf") {
    context.fillStyle = "#f4c44e";
    context.fillRect(-15, -19, 30, 6);
  }
  if (patient.accessory === "bag") {
    roundedRect(18, -7, 15, 18, 3, "#b87950");
  }
  if (patient.accessory === "cane") {
    context.strokeStyle = "#6d8794";
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(24, 4);
    context.lineTo(24, 28);
    context.stroke();
  }

  context.fillStyle = urgencyColor;
  roundedRect(-35, -67, 70, 18, 9, urgencyColor);
  context.fillStyle = "#ffffff";
  context.font = "700 8px Segoe UI, Arial";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(
    patient.urgency === "High" ? "!!! HIGH URGENCY" : `${patient.urgency.toUpperCase()} URGENCY`,
    0,
    -58
  );

  context.fillStyle = patient.assigned ? "#31566a" : "#758793";
  roundedRect(-38, -51, 76, 15, 7, patient.assigned ? "#31566a" : "#758793");
  context.fillStyle = "#ffffff";
  context.font = "700 8px Segoe UI, Arial";
  context.fillText(patient.assigned || "Unassigned", 0, -43);

  if (patient.treatment) {
    const progress = Math.max(0, Math.min(1, patient.treatment.progress));
    context.fillStyle = "#dce5ea";
    roundedRect(-38, 35, 76, 8, 4, "#dce5ea");
    if (progress > 0) {
      context.fillStyle = "#48a878";
      roundedRect(-38, 35, 76 * progress, 8, 4, "#48a878");
    }
    context.fillStyle = "#31566a";
    context.font = "700 8px Segoe UI, Arial";
    context.fillText(`${Math.round(progress * 100)}%`, 0, 53);
  }
  context.textBaseline = "alphabetic";

  context.restore();
}

function desk(x, y) {
  roundedRect(x, y, 145, 43, 8, "#f7f1dc", "#789baa");
  roundedRect(x + 12, y + 8, 56, 27, 5, "#69b7c9");
  context.fillStyle = "#31566a";
  context.fillRect(x + 68, y + 16, 62, 4);
  context.fillStyle = "#ffffff";
  context.fillRect(x + 82, y + 24, 36, 7);
}

const staff = [
  { id: "dr-morgan", name: "Dr. Morgan", shortName: "Dr. Morgan", role: "Doctor" },
  { id: "dr-lee", name: "Dr. Lee", shortName: "Dr. Lee", role: "Doctor" },
  { id: "nurse-avery", name: "Nurse Avery", shortName: "Nurse Avery", role: "Nurse" },
  { id: "nurse-jules", name: "Nurse Jules", shortName: "Nurse Jules", role: "Nurse" }
];

const staffById = Object.fromEntries(staff.map((member) => [member.id, member]));
const assignments = {
  high: null,
  "high-2": null,
  "medium-a": null,
  "medium-b": null,
  low: null,
  "low-2": null
};
let selectedPatient = null;
const treatments = {};
const treatmentDurations = {
  high: 3,
  "high-2": 3,
  "medium-a": 3,
  "medium-b": 3,
  low: 3,
  "low-2": 3
};
const patientUrgencies = {
  high: "High",
  "high-2": "High",
  "medium-a": "Medium",
  "medium-b": "Medium",
  low: "Low",
  "low-2": "Low"
};
const baseTreatmentPoints = 100;
const urgencyBonuses = {
  High: 50,
  Medium: 25,
  Low: 0
};
let score = 0;
const rewardedPatients = new Set();
let treatedPatients = 0;
let timeRemaining = 120;
let timerRunning = false;
let timerStartedAt = performance.now();
let isPaused = false;
let pausedElapsed = 0;
let pausedAt = 0;
let tutorialStep = 0;
let tutorialComplete = false;
let levelState = "tutorial";
let objectiveFailures = 0;
const objectiveFailureLimit = 3;
let currentLevel = 1;
let requiredPatients = ["high", "medium-a", "low"];

const levelTwoPatientIds = ["high", "high-2", "medium-a", "medium-b", "low", "low-2"];
const facilitySwitches = {
  lighting: true,
  pharmacy: true,
  treatment: true
};

const hospitalResources = {
  beds: 3,
  maxBeds: 3,
  equipment: 2,
  maxEquipment: 2,
  medicine: 8
};

let audioContext = null;
let ambientNodes = [];
let isMuted = false;

function ensureAudio() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioContext = new AudioContextClass();
  }
  if (audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

function playTone(frequencies, duration = 0.12, volume = 0.06, delay = 0) {
  if (isMuted) return;
  const audio = ensureAudio();
  if (!audio) return;

  frequencies.forEach((frequency, index) => {
    const start = audio.currentTime + delay + index * 0.04;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  });
}

function playClickSound() {
  playTone([520], 0.07, 0.035);
}

function playTreatmentCompleteSound() {
  playTone([660, 880], 0.18, 0.055);
}

function playLevelCompleteSound() {
  playTone([523, 659, 784, 1047], 0.28, 0.055);
}

function startAmbientMusic() {
  if (isMuted || ambientNodes.length) return;
  const audio = ensureAudio();
  if (!audio) return;

  const master = audio.createGain();
  master.gain.value = 0.018;
  master.connect(audio.destination);

  [130.81, 196].forEach((frequency, index) => {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = index === 0 ? "sine" : "triangle";
    oscillator.frequency.value = frequency;
    gain.gain.value = index === 0 ? 0.55 : 0.22;
    oscillator.connect(gain);
    gain.connect(master);
    oscillator.start();
    ambientNodes.push(oscillator, gain);
  });
  ambientNodes.push(master);
}

function stopAmbientMusic() {
  ambientNodes.forEach((node) => {
    if (typeof node.stop === "function") {
      try { node.stop(); } catch (_) {}
    }
    if (typeof node.disconnect === "function") node.disconnect();
  });
  ambientNodes = [];
}

document.getElementById("mute-toggle").addEventListener("click", (event) => {
  ensureAudio();
  isMuted = !isMuted;
  event.currentTarget.setAttribute("aria-pressed", String(isMuted));
  event.currentTarget.textContent = isMuted ? "Sound muted" : "Sound on";
  if (isMuted) stopAmbientMusic();
  else startAmbientMusic();
  playClickSound();
});

function resourceNeeds(patientId) {
  if (patientId === "high" || patientId === "high-2") {
    return { beds: 1, equipment: 1, medicine: 2 };
  }
  if (patientId === "medium-a" || patientId === "medium-b") {
    return { beds: 1, equipment: 1, medicine: 1 };
  }
  return { beds: 1, equipment: 0, medicine: 1 };
}

function resourcesAvailable(patientId) {
  const needs = resourceNeeds(patientId);
  return hospitalResources.beds >= needs.beds &&
    hospitalResources.equipment >= needs.equipment &&
    hospitalResources.medicine >= needs.medicine;
}

function reserveResources(patientId) {
  if (!resourcesAvailable(patientId)) return false;
  const needs = resourceNeeds(patientId);
  hospitalResources.beds -= needs.beds;
  hospitalResources.equipment -= needs.equipment;
  hospitalResources.medicine -= needs.medicine;
  updateResourceUI();
  return true;
}

function releaseResources(patientId) {
  const needs = resourceNeeds(patientId);
  hospitalResources.beds = Math.min(hospitalResources.maxBeds, hospitalResources.beds + needs.beds);
  hospitalResources.equipment =
    Math.min(hospitalResources.maxEquipment, hospitalResources.equipment + needs.equipment);
  hospitalResources.medicine =
    Math.min(8, hospitalResources.medicine + needs.medicine);
  updateResourceUI();
}

function updateResourceUI() {
  if (!document.getElementById("resource-beds")) return;
  document.getElementById("resource-beds").textContent =
    `${hospitalResources.beds} / ${hospitalResources.maxBeds}`;
  document.getElementById("resource-equipment").textContent =
    `${hospitalResources.equipment} / ${hospitalResources.maxEquipment}`;
  document.getElementById("resource-medicine").textContent = hospitalResources.medicine;
}

function resetHospitalResources() {
  hospitalResources.beds = hospitalResources.maxBeds;
  hospitalResources.equipment = hospitalResources.maxEquipment;
  hospitalResources.medicine = 8;
  updateResourceUI();
}

function showLevelResult(outcome, reason) {
  if (levelState === "won" || levelState === "lost") return;
  levelState = outcome === "win" ? "won" : "lost";
  timerRunning = false;
  Object.keys(treatments).forEach((patientId) => delete treatments[patientId]);
  if (outcome === "win") playLevelCompleteSound();
  document.getElementById("level-result").hidden = false;
  document.getElementById("level-result-title").textContent =
    outcome === "win" ? `Level ${currentLevel} Complete!` : `Level ${currentLevel} Failed`;
  document.getElementById("level-result-kicker").textContent =
    outcome === "win" ? "You win" : "You lose";
  document.getElementById("level-result-text").textContent = reason;
  document.getElementById("level-two-start").hidden =
    !(outcome === "win" && currentLevel === 1);
  document.getElementById("level-restart").textContent =
    `Restart Level ${currentLevel}`;
}

function checkLevelWin() {
  if (levelState === "playing" &&
      requiredPatients.every((patientId) => rewardedPatients.has(patientId))) {
    showLevelResult("win", `All required patients were treated. Final score: ${score}.`);
  }
}

document.getElementById("level-restart").addEventListener("click", () => {
  playClickSound();
  restartCurrentLevel();
});

function setPaused(paused) {
  if (paused === isPaused) return;
  isPaused = paused;

  if (isPaused) {
    pausedAt = performance.now();
    document.getElementById("pause-status").textContent = "Paused";
  } else {
    const pauseDuration = performance.now() - pausedAt;
    pausedElapsed += pauseDuration;
    if (timerRunning) timerStartedAt += pauseDuration;
    document.getElementById("pause-status").textContent = "Running";
  }

  document.getElementById("pause-button").disabled = isPaused;
  document.getElementById("resume-button").disabled = !isPaused;
  pressedKeys.clear();
  playClickSound();
}

document.getElementById("pause-button").addEventListener("click", () => setPaused(true));
document.getElementById("resume-button").addEventListener("click", () => setPaused(false));

document.getElementById("restart-button").addEventListener("click", () => {
  playClickSound();
  restartCurrentLevel();
});

function restartCurrentLevel() {
  isPaused = false;
  pausedElapsed = 0;
  pausedAt = 0;
  score = 0;
  treatedPatients = 0;
  objectiveFailures = 0;
  rewardedPatients.clear();
  Object.keys(treatments).forEach((patientId) => delete treatments[patientId]);
  Object.keys(assignments).forEach((patientId) => {
    assignments[patientId] = null;
  });
  resetHospitalResources();
  pressedKeys.clear();

  document.getElementById("level-result").hidden = true;
  document.getElementById("pause-status").textContent = "Running";
  document.getElementById("pause-button").disabled = false;
  document.getElementById("resume-button").disabled = true;
  document.getElementById("score-value").textContent = "0";
  document.getElementById("header-score").textContent = "0";
  document.getElementById("hud-score").textContent = "0";

  if (currentLevel === 1) {
    if (tutorialComplete) {
      levelState = "playing";
      timerRunning = true;
      timeRemaining = 120;
      timerStartedAt = performance.now();
    } else {
      levelState = "tutorial";
      timerRunning = false;
      timeRemaining = 120;
      tutorialStep = 0;
      updateTutorialUI();
    }
  } else {
    levelState = "playing";
    timerRunning = true;
    timeRemaining = 90;
    timerStartedAt = performance.now();
  }

  document.getElementById("assignment-feedback").textContent = "Level restarted.";
  updateAssignmentUI();
  updateLiveHud();
}

document.getElementById("level-two-start").addEventListener("click", () => {
  isPaused = false;
  pausedElapsed = 0;
  pausedAt = 0;
  currentLevel = 2;
  levelState = "playing";
  requiredPatients = levelTwoPatientIds;
  objectiveFailures = 0;
  rewardedPatients.clear();
  treatedPatients = 0;
  score = 0;
  timeRemaining = 90;
  timerRunning = true;
  timerStartedAt = performance.now();
  Object.keys(assignments).forEach((patientId) => {
    assignments[patientId] = null;
  });
  Object.keys(treatments).forEach((patientId) => delete treatments[patientId]);
  resetHospitalResources();
  treatmentDurations.high = 5;
  treatmentDurations["high-2"] = 6;
  treatmentDurations["medium-a"] = 5;
  treatmentDurations["medium-b"] = 6;
  treatmentDurations.low = 5;
  treatmentDurations["low-2"] = 6;
  document.getElementById("level-result").hidden = true;
  document.getElementById("pause-status").textContent = "Running";
  document.getElementById("pause-button").disabled = false;
  document.getElementById("resume-button").disabled = true;
  document.getElementById("tutorial-panel").classList.add("tutorial-complete");
  document.getElementById("tutorial-title").textContent = "Level 2: Urgent Wave";
  document.getElementById("tutorial-text").textContent =
    "Six patients are waiting. Prioritize High cases, but keep the limited staff assigned efficiently.";
  document.getElementById("tutorial-progress").textContent = "Level 2 · 90 seconds";
  document.getElementById("tutorial-next").hidden = true;
  document.querySelectorAll(".level-two-control").forEach((label) => {
    label.hidden = false;
  });
  document.querySelector('[data-patient="medium-b"]')?.closest("label").classList.remove("tutorial-hidden");
  document.getElementById("score-value").textContent = "0";
  document.getElementById("header-score").textContent = "0";
  document.getElementById("hud-score").textContent = "0";
  updateAssignmentUI();
  updateLiveHud();
});

function formatTime(seconds) {
  const wholeSeconds = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(wholeSeconds / 60);
  const remainder = wholeSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

function updateLiveHud() {
  const assignedIds = new Set(Object.values(assignments).filter(Boolean));
  const availableStaff = staff.filter((member) => !assignedIds.has(member.id)).length;

  document.getElementById("hud-score").textContent = score;
  document.getElementById("hud-timer").textContent = formatTime(timeRemaining);
  document.getElementById("hud-staff").textContent = `${availableStaff} / ${staff.length}`;
  document.getElementById("hud-treated").textContent = treatedPatients;
  document.getElementById("hud-level").textContent = currentLevel;
  document.querySelector(".timer-item").classList.toggle("urgent", timeRemaining <= 30);
}

function drawFacilitySwitch(x, y, switchId) {
  const active = facilitySwitches[switchId];
  context.fillStyle = "#ffffff";
  roundedRect(x - 24, y - 15, 48, 30, 6, "#ffffff", "#789baa");
  context.fillStyle = active ? "#48a878" : "#758793";
  context.beginPath();
  context.arc(active ? x + 10 : x - 10, y, 9, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#31566a";
  context.font = "700 9px Segoe UI, Arial";
  context.textAlign = "center";
  context.fillText(active ? "ON" : "OFF", x, y + 28);
}

const facilitySwitchPositions = {
  lighting: { x: 905, y: 205 },
  pharmacy: { x: 905, y: 90 },
  treatment: { x: 905, y: 390 }
};

function updateFacilitySwitchUI() {
  Object.keys(facilitySwitches).forEach((switchId) => {
    const active = facilitySwitches[switchId];
    const button = document.querySelector(`[data-switch="${switchId}"]`);
    const status = document.getElementById(`switch-${switchId}-status`);
    button.classList.toggle("off", !active);
    status.textContent = active ? "ON" : "OFF";
  });
}

document.querySelectorAll("[data-switch]").forEach((button) => {
  button.addEventListener("click", () => {
    playClickSound();
    const switchId = button.dataset.switch;
    facilitySwitches[switchId] = !facilitySwitches[switchId];
    updateFacilitySwitchUI();
  });
});

updateFacilitySwitchUI();

const waitingPatientPositions = {
  high: { x: 363, y: 113 },
  "medium-a": { x: 428, y: 113 },
  low: { x: 558, y: 113 }
};

const levelTwoWaitingPositions = {
  high: { x: 320, y: 113 },
  "high-2": { x: 376, y: 113 },
  "medium-a": { x: 432, y: 113 },
  "medium-b": { x: 488, y: 113 },
  low: { x: 544, y: 113 },
  "low-2": { x: 600, y: 113 }
};

function drawHospitalLayout() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = facilitySwitches.lighting ? "#b7dbe3" : "#78909c";
  context.fillRect(0, 0, canvas.width, canvas.height);

  // Room floor areas.
  roomFloor(20, 20, 278, 155, "#fff0d8");
  roomFloor(298, 20, 364, 155, "#dff3ed");
  roomFloor(662, 20, 278, 155, "#eee0f5");
  roomFloor(20, 335, 278, 185, "#ddeffa");
  roomFloor(298, 335, 364, 185, "#ffe3e7");
  roomFloor(662, 335, 278, 185, "#dff0d9");
  roomFloor(20, 175, 920, 160, "#d3e9ed");
  if (!facilitySwitches.lighting) {
    context.fillStyle = "rgba(30,45,57,0.28)";
    context.fillRect(20, 20, 920, 500);
  }
  if (!facilitySwitches.pharmacy) {
    context.fillStyle = "rgba(91,72,107,0.22)";
    context.fillRect(662, 20, 278, 155);
  }
  drawFacilitySwitch(905, 205, "lighting");
  drawFacilitySwitch(905, 90, "pharmacy");
  drawFacilitySwitch(905, 390, "treatment");

  // Outer walls.
  wall(20, 20, 920, 12);
  wall(20, 508, 920, 12);
  wall(20, 20, 12, 500);
  wall(928, 20, 12, 500);

  // Room dividers with door openings.
  wall(298, 20, 10, 155);
  wall(652, 20, 10, 155);
  wall(298, 335, 10, 185);
  wall(652, 335, 10, 185);
  wall(20, 175, 920, 10);
  wall(20, 325, 920, 10);
  context.fillStyle = "#d3e9ed";
  context.fillRect(145, 175, 48, 10);
  context.fillRect(470, 175, 48, 10);
  context.fillRect(790, 175, 48, 10);
  context.fillRect(145, 325, 48, 10);
  context.fillRect(470, 325, 48, 10);
  context.fillRect(790, 325, 48, 10);

  roomLabel("RECEPTION", 159, 61, "#765a38");
  roomLabel("WAITING AREA", 480, 38, "#3e7568");
  roomLabel("PHARMACY", 801, 61, "#73527d");
  roomLabel("TREATMENT 1", 159, 366, "#4e7190");
  roomLabel("TREATMENT 2", 480, 366, "#95606a");
  roomLabel("RECOVERY", 801, 366, "#55784c");

  // Reception furniture and wall decorations.
  desk(82, 112);
  poster(44, 55, "#69b7c9", "+");
  context.fillStyle = "#557785";
  context.font = "700 12px Segoe UI, Arial";
  context.textAlign = "center";
  context.fillText("WELCOME", 159, 96);
  plant(263, 128);

  // Waiting area.
  chair(345, 105, "#64b5a7");
  chair(410, 105, "#64b5a7");
  chair(475, 105, "#f2a65a");
  chair(540, 105, "#f2a65a");
  if (currentLevel !== 2) {
    drawWaitingPatient(363, 113, {
    skin: "#f0bd94",
    hair: "#553a31",
    shirt: "#55a7c4",
    pants: "#476b87",
    style: "bun",
    accessory: "scarf",
    urgency: "High",
    assigned: assignments.high ? staffById[assignments.high].shortName : null,
    selected: selectedPatient === "high",
    treatment: treatments.high
    });
    drawWaitingPatient(428, 113, {
    skin: "#9b684d",
    hair: "#30241f",
    shirt: "#ef8a79",
    pants: "#657b70",
    style: "curly",
    glasses: true,
    accessory: "bag",
    urgency: "Medium",
    assigned: assignments["medium-a"] ? staffById[assignments["medium-a"]].shortName : null,
    selected: selectedPatient === "medium-a",
    treatment: treatments["medium-a"]
    });
    drawWaitingPatient(558, 113, {
    skin: "#754b3d",
    hair: "#241714",
    shirt: "#c87bb2",
    pants: "#775d91",
    style: "short",
    urgency: "Low",
    assigned: assignments.low ? staffById[assignments.low].shortName : null,
    selected: selectedPatient === "low",
    treatment: treatments.low
    });
  }
  if (currentLevel === 2) {
    drawWaitingPatient(320, 113, {
      skin: "#f0bd94", hair: "#553a31", shirt: "#55a7c4", pants: "#476b87",
      style: "bun", accessory: "scarf", urgency: "High",
      assigned: assignments.high ? staffById[assignments.high].shortName : null,
      selected: selectedPatient === "high", treatment: treatments.high
    });
    drawWaitingPatient(376, 113, {
      skin: "#9b684d", hair: "#30241f", shirt: "#ef6d73", pants: "#657b70",
      style: "curly", glasses: true, accessory: "bag", urgency: "High",
      assigned: assignments["high-2"] ? staffById[assignments["high-2"]].shortName : null,
      selected: selectedPatient === "high-2", treatment: treatments["high-2"]
    });
    drawWaitingPatient(432, 113, {
      skin: "#9b684d", hair: "#30241f", shirt: "#ef8a79", pants: "#657b70",
      style: "curly", glasses: true, accessory: "bag", urgency: "Medium",
      assigned: assignments["medium-a"] ? staffById[assignments["medium-a"]].shortName : null,
      selected: selectedPatient === "medium-a", treatment: treatments["medium-a"]
    });
    drawWaitingPatient(488, 113, {
      skin: "#d69a72", hair: "#263f50", shirt: "#79bd73", pants: "#5a7087",
      style: "cap", accessory: "cane", urgency: "Medium",
      assigned: assignments["medium-b"] ? staffById[assignments["medium-b"]].shortName : null,
      selected: selectedPatient === "medium-b", treatment: treatments["medium-b"]
    });
    drawWaitingPatient(544, 113, {
      skin: "#754b3d", hair: "#241714", shirt: "#c87bb2", pants: "#775d91",
      style: "short", urgency: "Low",
      assigned: assignments.low ? staffById[assignments.low].shortName : null,
      selected: selectedPatient === "low", treatment: treatments.low
    });
    drawWaitingPatient(600, 113, {
      skin: "#754b3d", hair: "#241714", shirt: "#58b79b", pants: "#775d91",
      style: "bun", urgency: "Low",
      assigned: assignments["low-2"] ? staffById[assignments["low-2"]].shortName : null,
      selected: selectedPatient === "low-2", treatment: treatments["low-2"]
    });
  }
  roundedRect(397, 145, 180, 18, 8, "#ffffff", "#789baa");
  poster(610, 53, "#67b7b3", "♥");
  plant(630, 132);

  // Pharmacy.
  cabinet(690, 85, "#b98cc8");
  cabinet(760, 85, "#8db8d8");
  cabinet(830, 85, "#efaa79");
  for (let i = 0; i < 3; i++) {
    context.fillStyle = ["#ec6a70", "#58b79b", "#efb44d"][i];
    context.fillRect(701 + i * 70, 97, 10, 17);
  }
  poster(801, 43, "#86bca8", "Rx");

  // Corridor.
  for (let x = 55; x < 900; x += 64) {
    context.fillStyle = "#ffffff";
    context.globalAlpha = 0.45;
    context.beginPath();
    context.arc(x, 250, 5, 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1;
  roundedRect(421, 220, 118, 42, 21, "#ffffff", "#73aabb");
  context.fillStyle = "#4d7385";
  context.font = "700 13px Segoe UI, Arial";
  context.textAlign = "center";
  context.fillText("MAIN CORRIDOR", 480, 246);

  // Treatment rooms.
  bed(72, 405, "#72b7d8");
  bed(190, 405, "#72b7d8");
  cabinet(80, 468, "#75a9c7");
  poster(265, 386, "#70b5d2", "+");
  plant(266, 487);

  bed(335, 405, "#ef8998");
  bed(455, 405, "#ef8998");
  cabinet(560, 468, "#dd9aaa");
  poster(625, 386, "#e6929d", "+");

  bed(695, 405, "#75bb78");
  bed(814, 405, "#75bb78");
  poster(918, 390, "#72ad72", "+");
  plant(918, 487);

  // Subtle corridor side decorations.
  plant(55, 287);
  plant(895, 287);

  // Colorful ceiling lights.
  context.fillStyle = "#fff7b8";
  [220, 480, 740].forEach((x) => {
    context.beginPath();
    context.ellipse(x, 205, 27, 7, 0, 0, Math.PI * 2);
    context.fill();
  });
}

function drawDoctor(doctor) {
  context.save();
  context.translate(doctor.x, doctor.y);

  context.fillStyle = "rgba(49,86,106,0.18)";
  context.beginPath();
  context.ellipse(0, 23, 18, 7, 0, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#31566a";
  context.fillRect(-11, 8, 8, 18);
  context.fillRect(3, 8, 8, 18);
  context.fillStyle = "#263f50";
  context.fillRect(-13, 23, 12, 5);
  context.fillRect(1, 23, 12, 5);

  context.fillStyle = "#ffffff";
  context.beginPath();
  context.moveTo(-17, -10);
  context.quadraticCurveTo(-20, 8, -12, 13);
  context.lineTo(12, 13);
  context.quadraticCurveTo(20, 8, 17, -10);
  context.closePath();
  context.fill();
  context.strokeStyle = "#789baa";
  context.lineWidth = 2;
  context.stroke();

  context.fillStyle = "#73b9ce";
  context.beginPath();
  context.moveTo(-5, -10);
  context.lineTo(0, 2);
  context.lineTo(5, -10);
  context.closePath();
  context.fill();

  context.fillStyle = "#f0bd94";
  context.beginPath();
  context.arc(0, -18, 13, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#553a31";
  context.beginPath();
  context.arc(0, -21, 13, Math.PI, Math.PI * 2);
  context.fill();
  context.fillRect(-13, -21, 26, 5);

  context.strokeStyle = "#31566a";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(-6, -2);
  context.quadraticCurveTo(-13, 8, -7, 12);
  context.moveTo(6, -2);
  context.quadraticCurveTo(13, 8, 7, 12);
  context.stroke();

  context.restore();
}

const doctor = {
  x: 480,
  y: 270,
  speed: 190,
  radius: 20
};

const hospitalBounds = { left: 32, top: 32, right: 928, bottom: 508 };

const hospitalWalls = [
  { x: 20, y: 20, width: 920, height: 12 },
  { x: 20, y: 508, width: 920, height: 12 },
  { x: 20, y: 20, width: 12, height: 500 },
  { x: 928, y: 20, width: 12, height: 500 },
  { x: 298, y: 20, width: 10, height: 155 },
  { x: 652, y: 20, width: 10, height: 155 },
  { x: 298, y: 335, width: 10, height: 185 },
  { x: 652, y: 335, width: 10, height: 185 },
  { x: 20, y: 175, width: 125, height: 10 },
  { x: 193, y: 175, width: 277, height: 10 },
  { x: 518, y: 175, width: 272, height: 10 },
  { x: 838, y: 175, width: 102, height: 10 },
  { x: 20, y: 325, width: 125, height: 10 },
  { x: 193, y: 325, width: 277, height: 10 },
  { x: 518, y: 325, width: 272, height: 10 },
  { x: 838, y: 325, width: 102, height: 10 }
];

const hospitalObjects = [
  { x: 82, y: 112, width: 145, height: 43 },
  { x: 690, y: 85, width: 62, height: 34 },
  { x: 760, y: 85, width: 62, height: 34 },
  { x: 830, y: 85, width: 62, height: 34 },
  { x: 72, y: 405, width: 86, height: 42 },
  { x: 190, y: 405, width: 86, height: 42 },
  { x: 335, y: 405, width: 86, height: 42 },
  { x: 455, y: 405, width: 86, height: 42 },
  { x: 695, y: 405, width: 86, height: 42 },
  { x: 814, y: 405, width: 86, height: 42 }
];

function circleIntersectsRect(circle, rect, padding = 0) {
  const nearestX = Math.max(rect.x - padding, Math.min(circle.x, rect.x + rect.width + padding));
  const nearestY = Math.max(rect.y - padding, Math.min(circle.y, rect.y + rect.height + padding));
  const dx = circle.x - nearestX;
  const dy = circle.y - nearestY;
  return dx * dx + dy * dy < circle.radius * circle.radius;
}

function circleIntersectsCircle(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const radius = a.radius + b.radius;
  return dx * dx + dy * dy < radius * radius;
}

function doctorCanOccupy(x, y) {
  if (x - doctor.radius < hospitalBounds.left ||
      x + doctor.radius > hospitalBounds.right ||
      y - doctor.radius < hospitalBounds.top ||
      y + doctor.radius > hospitalBounds.bottom) {
    return false;
  }

  const doctorCircle = { x, y, radius: doctor.radius };
  if (hospitalWalls.some((wall) => circleIntersectsRect(doctorCircle, wall, 2)) ||
      hospitalObjects.some((object) => circleIntersectsRect(doctorCircle, object, 5))) {
    return false;
  }

  const positions = currentLevel === 2 ? levelTwoWaitingPositions : waitingPatientPositions;
  return !Object.values(positions).some((patient) =>
    circleIntersectsCircle(doctorCircle, { x: patient.x, y: patient.y, radius: 24 })
  );
}

const pressedKeys = new Set();

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (
    ["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(key)
  ) {
    event.preventDefault();
    pressedKeys.add(key);
  }
});

window.addEventListener("keyup", (event) => {
  pressedKeys.delete(event.key.toLowerCase());
});

window.addEventListener("blur", () => {
  pressedKeys.clear();
});

const patientLabels = {
  high: "High",
  "high-2": "High 2",
  "medium-a": "Medium A",
  "medium-b": "Medium B",
  low: "Low",
  "low-2": "Low 2"
};

const tutorialSteps = [
  {
    title: "Welcome to Mini Hospital",
    text: "Urgency labels help you decide who needs care first. Red is High, amber is Medium, and green is Low.",
    progress: "Step 1 of 4"
  },
  {
    title: "Assign the right staff",
    text: "Select the High patient, then assign a Doctor. High urgency patients require Doctors.",
    progress: "Step 2 of 4"
  },
  {
    title: "Practice the remaining roles",
    text: "Assign the Medium patient to either a Doctor or Nurse, and the Low patient to a Nurse.",
    progress: "Step 3 of 4"
  },
  {
    title: "Tutorial complete",
    text: "Treatments finish automatically. When all three tutorial patients are treated, start the 120-second challenge.",
    progress: "Step 4 of 4"
  }
];

function updateTutorialUI() {
  const step = tutorialComplete ? 3 : tutorialStep;
  const content = tutorialSteps[step];
  document.getElementById("tutorial-title").textContent = content.title;
  document.getElementById("tutorial-text").textContent = content.text;
  document.getElementById("tutorial-progress").textContent = content.progress;
  const nextButton = document.getElementById("tutorial-next");

  if (tutorialComplete) {
    nextButton.hidden = false;
    nextButton.textContent = "Start 120-second challenge";
  } else if (tutorialStep === 0) {
    nextButton.hidden = false;
    nextButton.textContent = "Learn staff assignment";
  } else {
    nextButton.hidden = true;
  }

  if (currentLevel !== 2) {
    document.querySelector('[data-patient="medium-b"]')?.closest("label").classList.add("tutorial-hidden");
  } else {
    document.querySelector('[data-patient="medium-b"]')?.closest("label").classList.remove("tutorial-hidden");
  }
  updateAssignmentUI();
}

document.getElementById("tutorial-next").addEventListener("click", () => {
  playClickSound();
  startAmbientMusic();
  if (tutorialComplete) {
    rewardedPatients.clear();
    treatedPatients = 0;
    score = 0;
    requiredPatients.forEach((patientId) => {
      assignments[patientId] = null;
    });
    objectiveFailures = 0;
    levelState = "playing";
    resetHospitalResources();
    timerRunning = true;
    timerStartedAt = performance.now();
    timeRemaining = 120;
    document.getElementById("tutorial-panel").classList.add("tutorial-complete");
    document.getElementById("tutorial-text").textContent =
      "Level 1 challenge started! Treat patients before time runs out.";
    document.getElementById("tutorial-next").hidden = true;
    document.getElementById("score-value").textContent = "0";
    document.getElementById("header-score").textContent = "0";
    document.getElementById("hud-score").textContent = "0";
    updateAssignmentUI();
    updateLiveHud();
    return;
  }

  if (tutorialStep === 0) {
    tutorialStep = 1;
    updateTutorialUI();
  }
});

function assignedPatient(staffId) {
  return Object.keys(assignments).find((patientId) => assignments[patientId] === staffId) || null;
}

function requiredRole(patientId) {
  if (patientId === "high" || patientId === "high-2") return "Doctor";
  if (patientId === "low" || patientId === "low-2") return "Nurse";
  return null;
}

function hasCorrectStaff(patientId) {
  const staffId = assignments[patientId];
  if (!staffId) return false;
  const role = requiredRole(patientId);
  return !role || staffById[staffId].role === role;
}

function reconcilePatientTreatment(patientId) {
  if (rewardedPatients.has(patientId)) {
    delete treatments[patientId];
    assignments[patientId] = null;
    return;
  }

  const staffId = assignments[patientId];
  const treatment = treatments[patientId];

  if (!staffId || !hasCorrectStaff(patientId)) {
    if (treatment) {
      releaseResources(patientId);
      delete treatments[patientId];
    }
    delete treatments[patientId];
    return;
  }

  if (treatment && treatment.staffId !== staffId) {
    releaseResources(patientId);
    delete treatments[patientId];
  }

  if (!treatments[patientId] && reserveResources(patientId)) {
    treatments[patientId] = {
      staffId,
      progress: 0,
      duration: treatmentDurations[patientId]
    };
  } else if (!treatments[patientId]) {
    assignments[patientId] = null;
  }
}

function updateTreatmentUI() {
  const activePatients = Object.keys(treatments);
  const container = document.getElementById("treatment-status");
  if (!activePatients.length) {
    container.textContent = "No active treatments.";
    return;
  }

  container.innerHTML = activePatients.map((patientId) => {
    const treatment = treatments[patientId];
    const percentage = Math.round(treatment.progress * 100);
    return `
      <div class="treatment-row">
        <div class="treatment-row-header">
          <span>${patientLabels[patientId]} · ${staffById[treatment.staffId].name}</span>
          <strong>${percentage}%</strong>
        </div>
        <div class="treatment-bar">
          <div class="treatment-bar-fill" style="width: ${percentage}%"></div>
        </div>
      </div>
    `;
  }).join("");
}

function updateAssignmentUI() {
  document.querySelectorAll(".assignments select").forEach((select) => {
    const patientId = select.dataset.patient;
    const alreadyRewarded = rewardedPatients.has(patientId);
    const activeTreatment = Boolean(treatments[patientId]);
    const canReserveResources = activeTreatment || resourcesAvailable(patientId);
    const tutorialAllowed =
      tutorialStep === 1 ? patientId === "high" :
      tutorialStep === 2 ? ["medium-a", "low"].includes(patientId) :
      false;
    select.disabled = alreadyRewarded ||
      (!tutorialComplete && !tutorialAllowed) ||
      (!canReserveResources && !activeTreatment);
    select.closest("label").classList.toggle("selected-patient", patientId === selectedPatient);
    const currentStaffId = assignments[patientId];
    select.replaceChildren();

    const unassignedOption = document.createElement("option");
    unassignedOption.value = "";
    unassignedOption.textContent = alreadyRewarded ? "Treatment complete" : "Unassigned";
    select.appendChild(unassignedOption);

    staff.forEach((member) => {
      const assignedTo = assignedPatient(member.id);
      const option = document.createElement("option");
      option.value = member.id;
      option.textContent = `${member.name} (${member.role})`;
      option.disabled =
        Boolean(assignedTo && assignedTo !== patientId) ||
        (!activeTreatment && !resourcesAvailable(patientId));
      select.appendChild(option);
    });

    select.value = currentStaffId || "";
  });
  updateResourceUI();

  const assignedIds = new Set(Object.values(assignments).filter(Boolean));
  const availableDoctors = staff.filter(
    (member) => member.role === "Doctor" && !assignedIds.has(member.id)
  ).length;
  const availableNurses = staff.filter(
    (member) => member.role === "Nurse" && !assignedIds.has(member.id)
  ).length;

  document.getElementById("available-doctors").textContent = availableDoctors;
  document.getElementById("available-nurses").textContent = availableNurses;
  document.getElementById("staff-roster").innerHTML = staff.map((member) => {
    const patientId = assignedPatient(member.id);
    return `
      <div class="staff-member ${patientId ? "assigned" : ""}">
        <span>${member.name}</span>
        <span class="staff-state">${patientId ? patientLabels[patientId] : "Available"}</span>
      </div>
    `;
  }).join("");

  if (selectedPatient) {
    document.getElementById("selection-status").textContent =
      `${patientLabels[selectedPatient]} patient selected. Choose an available staff member below.`;
  } else {
    document.getElementById("selection-status").textContent =
      "Select a patient in the waiting area.";
  }
  updateTreatmentUI();
  updateLiveHud();
}

function selectPatient(patientId) {
  selectedPatient = patientId;
  updateAssignmentUI();
  document.querySelector(`[data-patient="${patientId}"]`)?.focus();
}

document.querySelectorAll(".assignments select").forEach((select) => {
  select.addEventListener("change", () => {
    playClickSound();
    const patientId = select.dataset.patient;
    const staffId = select.value || null;
    const assignedTo = staffId ? assignedPatient(staffId) : null;

    if (assignedTo && assignedTo !== patientId) {
      select.value = assignments[patientId] || "";
      return;
    }

    if (staffId && !treatments[patientId] && !resourcesAvailable(patientId)) {
      select.value = assignments[patientId] || "";
      document.getElementById("assignment-feedback").textContent =
        `Cannot assign ${patientLabels[patientId]}: required beds, equipment, or medicine are unavailable.`;
      return;
    }

    assignments[patientId] = staffId;
    reconcilePatientTreatment(patientId);
    updateAssignmentUI();
    if (!tutorialComplete && staffId && treatments[patientId]) {
      if (tutorialStep === 1 && patientId === "high") {
        tutorialStep = 2;
        updateTutorialUI();
      }
    }
    const patientName = patientLabels[patientId];
    const feedback = document.getElementById("assignment-feedback");
    if (!staffId) {
      feedback.textContent = `${patientName} patient is now unassigned.`;
    } else if (treatments[patientId]) {
      feedback.textContent = `Treatment started: ${staffById[staffId].name} is treating ${patientName} patient.`;
    } else {
      const role = requiredRole(patientId);
      if (levelState === "playing") {
        objectiveFailures += 1;
        if (objectiveFailures >= objectiveFailureLimit) {
          showLevelResult("lose", "The hospital exceeded the treatment objective failure limit.");
        }
      }
      feedback.textContent = `${staffById[staffId].name} assigned, but ${role} staff is required; treatment not started.`;
    }
  });
});

canvas.addEventListener("click", (event) => {
  const bounds = canvas.getBoundingClientRect();
  const canvasX = (event.clientX - bounds.left) * (canvas.width / bounds.width);
  const canvasY = (event.clientY - bounds.top) * (canvas.height / bounds.height);

  const clickedSwitch = Object.entries(facilitySwitchPositions).find(([, position]) => (
    Math.abs(canvasX - position.x) <= 27 &&
    Math.abs(canvasY - position.y) <= 30
  ));
  if (clickedSwitch) {
    facilitySwitches[clickedSwitch[0]] = !facilitySwitches[clickedSwitch[0]];
    updateFacilitySwitchUI();
    return;
  }

  const positions = currentLevel === 2 ? levelTwoWaitingPositions : waitingPatientPositions;
  const selected = Object.entries(positions).find(([, position]) => (
    Math.abs(canvasX - position.x) <= 38 &&
    canvasY >= position.y - 65 &&
    canvasY <= position.y + 38
  ));

  if (selected) {
    selectPatient(selected[0]);
  }
});

Object.keys(assignments).forEach(reconcilePatientTreatment);
updateTutorialUI();
updateLiveHud();
updateResourceUI();

let previousTime = 0;

function gameLoop(currentTime) {
  if (isPaused) {
    drawHospitalLayout();
    drawDoctor(doctor);
    updateTreatmentUI();
    requestAnimationFrame(gameLoop);
    return;
  }

  const deltaTime = previousTime ? Math.min((currentTime - previousTime) / 1000, 0.05) : 0;
  previousTime = currentTime;

  if (timerRunning) {
    const levelDuration = currentLevel === 2 ? 90 : 120;
    timeRemaining = Math.max(0, levelDuration - (currentTime - timerStartedAt) / 1000);
    if (timeRemaining <= 0.001) {
      timeRemaining = 0;
      timerRunning = false;
      Object.keys(treatments).forEach((patientId) => delete treatments[patientId]);
      if (levelState === "playing") {
        showLevelResult("lose", `Time expired before all required patients were treated. Final score: ${score}.`);
      }
    }
  }
  updateLiveHud();

  let horizontal = 0;
  let vertical = 0;
  if (pressedKeys.has("arrowleft") || pressedKeys.has("a")) horizontal -= 1;
  if (pressedKeys.has("arrowright") || pressedKeys.has("d")) horizontal += 1;
  if (pressedKeys.has("arrowup") || pressedKeys.has("w")) vertical -= 1;
  if (pressedKeys.has("arrowdown") || pressedKeys.has("s")) vertical += 1;

  if (horizontal !== 0 || vertical !== 0) {
    const length = Math.hypot(horizontal, vertical);
    horizontal /= length;
    vertical /= length;
    const nextX = doctor.x + horizontal * doctor.speed * deltaTime;
    const nextY = doctor.y + vertical * doctor.speed * deltaTime;

    if (doctorCanOccupy(nextX, doctor.y)) doctor.x = nextX;
    if (doctorCanOccupy(doctor.x, nextY)) doctor.y = nextY;
  }

  doctor.x = Math.max(hospitalBounds.left + doctor.radius,
    Math.min(hospitalBounds.right - doctor.radius, doctor.x));
  doctor.y = Math.max(hospitalBounds.top + doctor.radius,
    Math.min(hospitalBounds.bottom - doctor.radius, doctor.y));

  if (deltaTime) {
    Object.keys(treatments).forEach((patientId) => {
      const treatment = treatments[patientId];
      const treatmentMultiplier = facilitySwitches.treatment ? 1 : 0.55;
      const pharmacyMultiplier =
        facilitySwitches.pharmacy || !["low", "low-2"].includes(patientId) ? 1 : 0.7;
      treatment.progress += (deltaTime * treatmentMultiplier * pharmacyMultiplier) / treatment.duration;
      if (treatment.progress >= 1) {
        if (rewardedPatients.has(patientId)) {
          releaseResources(patientId);
          delete treatments[patientId];
          assignments[patientId] = null;
          return;
        }

        rewardedPatients.add(patientId);
        treatedPatients += 1;
        const staffName = staffById[treatment.staffId].name;
        const urgency = patientUrgencies[patientId];
        const bonus = urgencyBonuses[urgency];
        const pointsEarned = baseTreatmentPoints + bonus;
        score += pointsEarned;
        releaseResources(patientId);
        delete treatments[patientId];
        assignments[patientId] = null;
        playTreatmentCompleteSound();
        const feedback = document.getElementById("assignment-feedback");
        const bonusText = bonus ? ` (+${bonus} urgency bonus)` : "";
        feedback.textContent = `Treatment complete: +${pointsEarned} points${bonusText}. ${staffName} is available.`;
        const scoreValue = document.getElementById("score-value");
        document.getElementById("header-score").textContent = score;
        scoreValue.textContent = score;
        scoreValue.classList.remove("score-gain");
        void scoreValue.offsetWidth;
        scoreValue.classList.add("score-gain");
        if (!timerRunning && !tutorialComplete && rewardedPatients.size >= 3) {
          tutorialComplete = true;
          tutorialStep = 3;
          updateTutorialUI();
        }
        checkLevelWin();
        updateAssignmentUI();
        updateLiveHud();
      }
    });
  }

  drawHospitalLayout();
  drawDoctor(doctor);
  updateTreatmentUI();
  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
