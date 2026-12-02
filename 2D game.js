// ==========================================
// MAGICAL BRIDGE - Phase 1 (Visual Foundation)
// ==========================================

// 1. Get the HTML5 Canvas and its 2D Rendering Context
const canvas = document.getElementById("gameCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;

// HUD DOM Elements
const healthBar = document.getElementById("healthBar");
const healthValue = document.getElementById("healthValue");
const energyBar = document.getElementById("energyBar");
const energyValue = document.getElementById("energyValue");
const scoreValue = document.getElementById("scoreValue");

// 2. Basic Game State for the HUD
const gameState = {
  health: 100,
  maxHealth: 100,
  energy: 100,
  maxEnergy: 100,
  score: 0
};

// Update the HTML HUD with current stats
function updateHUD() {
  if (healthBar && healthValue) {
    const healthPercent = (gameState.health / gameState.maxHealth) * 100;
    healthBar.style.width = healthPercent + "%";
    healthValue.textContent = gameState.health;
  }

  if (energyBar && energyValue) {
    const energyPercent = (gameState.energy / gameState.maxEnergy) * 100;
    energyBar.style.width = energyPercent + "%";
    energyValue.textContent = gameState.energy;
  }

  if (scoreValue) {
    scoreValue.textContent = gameState.score;
  }
}

// 3. Stars for the Dark Fantasy Sky
const stars = [];
const STAR_COUNT = 75;
const starColors = ["#d9b8ff", "#ff9be8", "#8fd3ff"];

for (let i = 0; i < STAR_COUNT; i++) {
  stars.push({
    x: Math.random() * 960,
    y: Math.random() * 380,
    radius: 0.8 + Math.random() * 1.8,
    twinkleOffset: Math.random() * Math.PI * 2,
    color: starColors[i % starColors.length]
  });
}

// 4. Floating Platforms (using Purple, Pink, and Blue magical themes)
const platforms = [
  {
    x: 80,
    baseY: 360,
    width: 190,
    height: 24,
    floatSpeed: 0.002,
    floatRange: 6,
    glowColor: "#b56eff", // Purple
    topColor: "#d9a8ff"
  },
  {
    x: 360,
    baseY: 300,
    width: 170,
    height: 22,
    floatSpeed: 0.0024,
    floatRange: 8,
    glowColor: "#ff6bd6", // Pink
    topColor: "#ffb3eb"
  },
  {
    x: 615,
    baseY: 345,
    width: 155,
    height: 22,
    floatSpeed: 0.0019,
    floatRange: 7,
    glowColor: "#58b4ff", // Blue
    topColor: "#a8dbff"
  },
  {
    x: 780,
    baseY: 235,
    width: 130,
    height: 20,
    floatSpeed: 0.0026,
    floatRange: 9,
    glowColor: "#b56eff", // Purple
    topColor: "#e2baff"
  }
];

// 5. Placeholder Player Character (placed on the first floating platform)
const player = {
  width: 34,
  height: 48,
  platformIndex: 0
};

// Helper: Calculate current floating Y position of a platform
function getPlatformY(platform, time) {
  return platform.baseY + Math.sin(time * platform.floatSpeed + platform.x) * platform.floatRange;
}

// 6. Draw Dark Fantasy Background
function drawBackground(time) {
  const width = canvas.width;
  const height = canvas.height;

  // Deep night fantasy gradient
  const skyGradient = ctx.createLinearGradient(0, 0, 0, height);
  skyGradient.addColorStop(0, "#090418");
  skyGradient.addColorStop(0.5, "#190b38");
  skyGradient.addColorStop(1, "#2a114b");
  ctx.fillStyle = skyGradient;
  ctx.fillRect(0, 0, width, height);

  // Magical nebula glow in purple, pink, and blue
  drawAura(210, 140, 200, "rgba(181, 110, 255, 0.16)");
  drawAura(520, 110, 220, "rgba(255, 107, 214, 0.12)");
  drawAura(790, 170, 210, "rgba(88, 180, 255, 0.15)");

  // Twinkling stars
  for (const star of stars) {
    const alpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * 0.002 + star.twinkleOffset));
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = star.color;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Glowing fantasy moon
  ctx.save();
  ctx.shadowColor = "#c78aff";
  ctx.shadowBlur = 35;
  const moonGradient = ctx.createRadialGradient(760, 95, 8, 760, 95, 42);
  moonGradient.addColorStop(0, "#fff0ff");
  moonGradient.addColorStop(0.6, "#d7a6ff");
  moonGradient.addColorStop(1, "#7b5cff");
  ctx.fillStyle = moonGradient;
  ctx.beginPath();
  ctx.arc(760, 95, 40, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Distant dark fantasy spires / mountains
  ctx.fillStyle = "#110726";
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, 445);
  ctx.lineTo(110, 395);
  ctx.lineTo(220, 450);
  ctx.lineTo(350, 380);
  ctx.lineTo(470, 455);
  ctx.lineTo(620, 405);
  ctx.lineTo(750, 460);
  ctx.lineTo(880, 390);
  ctx.lineTo(width, 435);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  // Bottom mist glow
  const mistGradient = ctx.createLinearGradient(0, 430, 0, height);
  mistGradient.addColorStop(0, "rgba(88, 180, 255, 0)");
  mistGradient.addColorStop(1, "rgba(181, 110, 255, 0.28)");
  ctx.fillStyle = mistGradient;
  ctx.fillRect(0, 430, width, height - 430);
}

// Helper: Draw soft magical glow circle
function drawAura(x, y, radius, color) {
  const aura = ctx.createRadialGradient(x, y, 10, x, y, radius);
  aura.addColorStop(0, color);
  aura.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

// Helper: Draw a rounded rectangle safely in any browser
function drawRoundedRect(x, y, width, height, radius) {
  if (typeof ctx.roundRect === "function") {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    return;
  }
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

// 7. Draw Floating Platforms
function drawPlatforms(time) {
  for (const platform of platforms) {
    const y = getPlatformY(platform, time);

    ctx.save();
    // Magical outer glow
    ctx.shadowColor = platform.glowColor;
    ctx.shadowBlur = 18;

    // Platform rock/crystal body
    const bodyGradient = ctx.createLinearGradient(0, y, 0, y + platform.height);
    bodyGradient.addColorStop(0, "#311a5c");
    bodyGradient.addColorStop(1, "#180b33");
    ctx.fillStyle = bodyGradient;

    drawRoundedRect(platform.x, y, platform.width, platform.height, 8);
    ctx.fill();

    // Glowing magical top rim
    ctx.fillStyle = platform.topColor;
    drawRoundedRect(platform.x + 2, y, platform.width - 4, 5, 4);
    ctx.fill();

    // Small glowing crystal beneath platform
    ctx.fillStyle = platform.glowColor;
    ctx.beginPath();
    ctx.moveTo(platform.x + platform.width / 2 - 10, y + platform.height);
    ctx.lineTo(platform.x + platform.width / 2 + 10, y + platform.height);
    ctx.lineTo(platform.x + platform.width / 2, y + platform.height + 14);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }
}

// 8. Draw Placeholder Player Character
function drawPlayer(time) {
  const homePlatform = platforms[player.platformIndex];
  const platformY = getPlatformY(homePlatform, time);

  // Center the player on the starting platform
  const x = homePlatform.x + homePlatform.width / 2 - player.width / 2;
  const y = platformY - player.height;

  ctx.save();

  // Soft magical aura around character
  ctx.shadowColor = "#ff6bd6";
  ctx.shadowBlur = 16;

  // Cloak / Body (purple to blue gradient)
  const cloakGradient = ctx.createLinearGradient(x, y + 16, x, y + player.height);
  cloakGradient.addColorStop(0, "#9b5de5");
  cloakGradient.addColorStop(1, "#3a86ff");
  ctx.fillStyle = cloakGradient;

  drawRoundedRect(x + 4, y + 18, player.width - 8, player.height - 18, 8);
  ctx.fill();

  // Head / Hood
  ctx.fillStyle = "#c77dff";
  ctx.beginPath();
  ctx.arc(x + player.width / 2, y + 12, 12, 0, Math.PI * 2);
  ctx.fill();

  // Glowing Visor / Eyes
  ctx.shadowColor = "#58b4ff";
  ctx.shadowBlur = 8;
  ctx.fillStyle = "#a8e6ff";
  ctx.beginPath();
  ctx.arc(x + player.width / 2 + 3, y + 12, 2.3, 0, Math.PI * 2);
  ctx.arc(x + player.width / 2 - 3, y + 12, 2.3, 0, Math.PI * 2);
  ctx.fill();

  // Floating Magical Orb beside the player
  const orbY = y + 20 + Math.sin(time * 0.005) * 4;
  ctx.shadowColor = "#ff6bd6";
  ctx.shadowBlur = 14;
  ctx.fillStyle = "#ff85e1";
  ctx.beginPath();
  ctx.arc(x + player.width + 8, orbY, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// 9. Main Render Loop
function gameLoop(time) {
  drawBackground(time);
  drawPlatforms(time);
  drawPlayer(time);

  requestAnimationFrame(gameLoop);
}

// 10. Start the Game Safely
if (ctx) {
  updateHUD();
  requestAnimationFrame(gameLoop);
} else {
  console.error("Could not initialize 2D canvas context.");
}
