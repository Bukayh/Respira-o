// Respiração guiada: fases em segundos e escala do círculo
// Nota: os 'Segure' devem manter a escala da fase anterior (sem movimento)
const phases = [
	{ name: 'Inspire', secs: 4, scale: 1.25 },
	{ name: 'Segure', secs: 4, scale: 1.25 },
	{ name: 'Expire', secs: 6, scale: 0.8 },
	{ name: 'Segure', secs: 4, scale: 0.8 }
];

const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const phaseEl = document.getElementById('phase');
const countdownEl = document.getElementById('countdown');
const circle = document.getElementById('breathCircle');

let running = false;
let current = 0;
let timeoutId = null;
let intervalId = null;
let timeLeft = 0;

function updateUIForPhase(p){
	phaseEl.textContent = p.name;
	countdownEl.textContent = timeLeft;

	// Se for um "Segure" (hold), não animar a transformação — manter posição
	const isHold = p.name.toLowerCase().includes('segur');
	if(isHold){
		circle.style.transition = 'transform 0s linear';
		circle.style.transform = `scale(${p.scale})`;
	} else {
		circle.style.transition = `transform ${p.secs}s ease-in-out`;
		// aplicar a transformação para iniciar a animação de in/expire
		// usar setTimeout 0 para garantir que a transição acima foi aplicada
		setTimeout(()=>{ circle.style.transform = `scale(${p.scale})`; }, 20);
	}
}

function startBreathing(){
	if(running) return;
	running = true;
	startBtn.hidden = true;
	stopBtn.hidden = false;
	current = 0;
	runPhase(current);
}

function stopBreathing(){
	running = false;
	startBtn.hidden = false;
	stopBtn.hidden = true;
	clearTimers();
	phaseEl.textContent = 'Pronto';
	countdownEl.textContent = '0';
	circle.style.transition = 'transform 0.5s ease-in-out';
	circle.style.transform = 'scale(1)';
}

function clearTimers(){
	if(timeoutId) { clearTimeout(timeoutId); timeoutId = null; }
	if(intervalId) { clearInterval(intervalId); intervalId = null; }
}

function runPhase(index){
	const p = phases[index];
	timeLeft = p.secs;
	updateUIForPhase(p);

	// Atualiza o contador a cada segundo
	intervalId = setInterval(()=>{
		timeLeft = Math.max(0, timeLeft - 1);
		countdownEl.textContent = timeLeft;
	},1000);

	// Ao fim da fase, passa para próxima
	timeoutId = setTimeout(()=>{
		clearTimers();
		if(!running) return;
		current = (index + 1) % phases.length;
		runPhase(current);
	}, p.secs * 1000);
}

startBtn.addEventListener('click', startBreathing);
stopBtn.addEventListener('click', stopBreathing);

// Teclas: espaço para iniciar/parar
document.addEventListener('keydown', (e)=>{
	if(e.code === 'Space'){
		e.preventDefault();
		running ? stopBreathing() : startBreathing();
	}
});

// To be safe, stop timers when leaving the page
window.addEventListener('beforeunload', ()=>{
	clearTimers();
});
