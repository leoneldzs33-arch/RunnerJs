import { fetchScores, postScore } from './api.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const W = canvas.width, H = canvas.height;

const GROUND_Y = H - 48;
const GRAVITY = 0.8;
const JUMP_VELOCITY = -13;
const START_SPEED = 6;

const COLORS = {
  sky1: '#0f0f16',
  ground: '#2a2620',
  player: '#c2b280',
  obstacle: '#7a5f2b',
};

const lblLevel = document.getElementById('lblLevel');
const lblScore = document.getElementById('lblScore');
const lblBest  = document.getElementById('lblBest');

const overlay = document.getElementById('overlay');
const ovTitle = document.getElementById('ovTitle');
const ovBody  = document.getElementById('ovBody');
const saveBox = document.getElementById('saveBox');
const btnSave = document.getElementById('btnSave');
const playerName = document.getElementById('playerName');
const btnRestart = document.getElementById('btnRestart');

const scoresSec = document.getElementById('scores');
const btnScores = document.getElementById('btnScores');
const btnCloseScores = document.getElementById('btnCloseScores');
const scoreList = document.getElementById('scoreList');

let running = false;
let speed = START_SPEED;
let level = 1;
let score = 0;
let best = Number(localStorage.getItem('runnerjs_best') || '0');
lblBest.textContent = `Best ${best}`;

const player = { x: 80, y: GROUND_Y-40, w: 30, h: 40, vy: 0, onGround: true, alive: true };
const obstacles = [];
let spawnTimer = 0;

window.addEventListener('keydown', (e)=>{
  if (e.code === 'Space' || e.code === 'ArrowUp' ) { e.preventDefault(); jump(); }
  if (!running && e.code === 'Space') startGame();
});
function startGame(){
  running = true;
  overlay.classList.add('hidden');
  reset();
  last = performance.now();
  requestAnimationFrame(loop);
}
function reset(){
  speed = START_SPEED; level = 1; score = 0;
  Object.assign(player, { y: GROUND_Y-40, vy:0, onGround:true, alive:true });
  obstacles.length = 0; spawnTimer = 0;
  updateHud();
}
function jump(){ if (player.onGround && player.alive) { player.vy = JUMP_VELOCITY; player.onGround = false; } }
function updateHud(){ lblLevel.textContent = `Lv ${level}`; lblScore.textContent = `Score ${score}`; lblBest.textContent  = `Best ${best}`; }

let last = performance.now();
function loop(now){
  if (!running) return;
  const dt = Math.min(32, now - last);
  last = now;
  step(dt);
  draw();
  requestAnimationFrame(loop);
}
function step(dt){
  score += Math.floor(speed * 0.2);
  if (score > 0 && score % 500 === 0) { level += 1; speed += 0.8; }
  updateHud();

  player.vy += 0.8; player.y += player.vy;
  if (player.y >= GROUND_Y - player.h) { player.y = GROUND_Y - player.h; player.vy = 0; player.onGround = true; }

  spawnTimer -= dt;
  if (spawnTimer <= 0) {
    const h = 30 + Math.floor(Math.random()*30);
    const obs = { x: W + 20, y: GROUND_Y - h, w: 24 + Math.random()*20, h, type: Math.random() < 0.5 ? 'spear' : 'pike' };
    obstacles.push(obs);
    const base = 1400 / speed;
    const jitter = 200 + Math.random()*300;
    spawnTimer = base + jitter;
  }
  for (const o of obstacles) o.x -= speed;
  while (obstacles.length && obstacles[0].x + obstacles[0].w < -20) obstacles.shift();
  for (const o of obstacles) if (aabb(player, o)) { die(); break; }
}
function die(){
  player.alive = false; running = false;
  best = Math.max(best, score);
  localStorage.setItem('runnerjs_best', String(best)); updateHud();
  ovTitle.textContent = '☠ Game Over';
  ovBody.innerHTML = `Llegaste al nivel <b>${level}</b> con <b>${score}</b> puntos.`;
  saveBox.classList.remove('hidden');
  btnRestart.classList.remove('hidden');
  overlay.classList.remove('hidden');
}
btnRestart.addEventListener('click', ()=> startGame());
btnSave.addEventListener('click', async ()=>{
  const name = (playerName.value || '').trim() || 'Anónimo';
  const entry = { name, score, level };
  try { await postScore(entry); saveBox.classList.add('hidden'); ovBody.innerHTML += '<br>✅ Puntuación guardada.'; }
  catch { ovBody.innerHTML += '<br>⚠ No se pudo guardar.'; }
});
btnScores.addEventListener('click', async (e)=>{
  e.preventDefault();
  const top = await fetchScores(20);
  scoreList.innerHTML = top.map((s,i)=>`<li>#${i+1} — <strong>${escapeHtml(s.name)}</strong> — ${s.score} pts — Lv ${s.level}</li>`).join('');
  scoresSec.classList.remove('hidden');
});
btnCloseScores.addEventListener('click', ()=> scoresSec.classList.add('hidden'));

function aabb(a,b){return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;}
function draw(){
  ctx.fillStyle = '#0f0f16'; ctx.fillRect(0,0,W,H);
  ctx.fillStyle = '#11131a';
  for (let i=0; i<10; i++){ const x = (i*140 - (performance.now()*0.02)%1400); ctx.fillRect(x, GROUND_Y-90, 40, 90); ctx.fillRect(x+6, GROUND_Y-100, 28, 10); }
  ctx.fillStyle = COLORS.ground; ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
  ctx.fillStyle = COLORS.player; ctx.fillRect(player.x, player.y, player.w, player.h);
  ctx.fillStyle = '#d2d2d6'; ctx.fillRect(player.x+6, player.y-8, player.w-12, 10);
  ctx.fillStyle = '#734c24'; ctx.fillRect(player.x-8, player.y+8, 8, 16);
  for (const o of obstacles) { ctx.fillStyle = COLORS.obstacle; ctx.fillRect(o.x, o.y, o.w, o.h); }
}
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }
overlay.classList.remove('hidden');
ovTitle.textContent = 'Pulsa ESPACIO para empezar';
ovBody.textContent  = 'Evita las lanzas y picas. Salta con ESPACIO o ↑.';
