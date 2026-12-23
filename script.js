const canvas = document.getElementById("game-canvas");
const context = canvas.getContext("2d");

function drawFloorRect(x, y, width, height, fill) {
  context.fillStyle = fill;
  context.fillRect(x, y, width, height);
}

function drawWall(x, y, width, height) {
  context.fillStyle = "#91a8b5";
  context.fillRect(x, y, width, height);
  context.fillStyle = "#c7d5dd";
  context.fillRect(x + 3, y + 3, Math.max(0, width - 6), 3);
}

function drawRoomLabel(text, x, y) {
  context.fillStyle = "#455d70";
  context.font = "700 16px Segoe UI, Arial";
  context.textAlign = "center";
  context.fillText(text, x, y);
}

function drawBed(x, y) {
  context.fillStyle = "#ffffff";
  context.fillRect(x, y, 76, 34);
  context.strokeStyle = "#7393a5";
  context.lineWidth = 3;
  context.strokeRect(x, y, 76, 34);
  context.fillStyle = "#79bed1";
  context.fillRect(x + 5, y + 5, 22, 24);
  context.fillStyle = "#7f95a4";
  context.fillRect(x - 4, y + 7, 4, 20);
  context.fillRect(x + 76, y + 7, 4, 20);
}

function drawReceptionDesk(x, y) {
  context.fillStyle = "#f7fbfd";
  context.fillRect(x, y, 155, 43);
  context.strokeStyle = "#7393a5";
  context.lineWidth = 3;
  context.strokeRect(x, y, 155, 43);
  context.fillStyle = "#73acc2";
  context.fillRect(x + 10, y + 8, 55, 27);
}

function drawHospitalLayout() {
  context.clearRect(0, 0, canvas.width, canvas.height);

  drawFloorRect(0, 0, canvas.width, canvas.height, "#edf5f7");

  // Reception and main corridor.
  drawFloorRect(20, 20, 920, 500, "#dfecef");
  drawFloorRect(20, 20, 920, 500, "#edf7f7");
  drawFloorRect(60, 205, 840, 112, "#d5e8ed");

  // Exterior and room walls.
  drawWall(20, 20, 920, 12);
  drawWall(20, 508, 920, 12);
  drawWall(20, 20, 12, 500);
  drawWall(928, 20, 12, 500);

  drawWall(20, 195, 920, 10);
  drawWall(20, 317, 920, 10);
  drawWall(300, 32, 10, 163);
  drawWall(640, 32, 10, 163);
  drawWall(300, 327, 10, 181);
  drawWall(640, 327, 10, 181);

  // Doors are represented by openings with small indicators.
  context.fillStyle = "#edf7f7";
  context.fillRect(445, 195, 70, 10);
  context.fillRect(445, 317, 70, 10);

  drawRoomLabel("Reception", 160, 86);
  drawRoomLabel("Waiting Area", 470, 86);
  drawRoomLabel("Pharmacy", 790, 86);
  drawRoomLabel("Examination", 160, 372);
  drawRoomLabel("Corridor", 470, 267);
  drawRoomLabel("Ward", 790, 372);

  drawReceptionDesk(95, 125);

  // Static furniture preview.
  drawBed(105, 405);
  drawBed(205, 405);
  drawBed(705, 405);
  drawBed(805, 405);

  // Decorative waiting chairs.
  context.fillStyle = "#79aabd";
  for (let x = 390; x <= 540; x += 75) {
    context.fillRect(x, 125, 48, 28);
  }

  // Simple sign.
  context.fillStyle = "#ffffff";
  context.fillRect(424, 225, 112, 38);
  context.strokeStyle = "#7393a5";
  context.lineWidth = 2;
  context.strokeRect(424, 225, 112, 38);
  context.fillStyle = "#455d70";
  context.font = "700 14px Segoe UI, Arial";
  context.textAlign = "center";
  context.fillText("MAIN CORRIDOR", 480, 249);
}

drawHospitalLayout();
