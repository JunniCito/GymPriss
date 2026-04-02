// =========================================
// DATOS: RUTINA COMPLETA Y ENFOQUE
// =========================================

const dayFocus = {
    "Lunes": "🍑 Glúteos + Piernas",
    "Martes": "💪 Espalda + Brazos",
    "Miercoles": "🍑 Glúteos (Día Pesado)",
    "Jueves": "🦵 Piernas + Cardio",
    "Viernes": "🔥 Hombros + Abdomen"
};

const defaultRoutine = {
    "Lunes": [
        { id: 1, nombre: "🌸 Calentamiento", series: 1, repeticiones: 15, descanso: 0, explicacion: "5 min Caminadora/Bici + Movilidad (Círculos cadera, rotación brazos) + Activación (Puente glúteo, abducciones).", video: "", completado: false },
        { id: 2, nombre: "Sentadilla con barra", series: 4, repeticiones: 10, descanso: 90, explicacion: "Pecho arriba, espalda recta. Baja hasta romper los 90 grados.", video: "", completado: false },
        { id: 3, nombre: "Hip Thrust", series: 4, repeticiones: 12, descanso: 90, explicacion: "Sube explosivo, aprieta glúteos arriba por 1 segundo y baja controlado.", video: "", completado: false },
        { id: 4, nombre: "Prensa", series: 3, repeticiones: 10, descanso: 90, explicacion: "No bloquees las rodillas por completo al estirar las piernas.", video: "", completado: false },
        { id: 5, nombre: "Peso muerto rumano", series: 3, repeticiones: 10, descanso: 90, explicacion: "Echa la cadera hacia atrás sintiendo el estiramiento. Barra pegada a las piernas.", video: "", completado: false },
        { id: 6, nombre: "Abducciones", series: 3, repeticiones: 15, descanso: 60, explicacion: "Abre rápido y cierra controlando el peso.", video: "", completado: false },
        { id: 7, nombre: "Pantorrillas", series: 3, repeticiones: 15, descanso: 60, explicacion: "Eleva los talones al máximo y sostén arriba un segundo.", video: "", completado: false }
    ],
    "Martes": [
        { id: 8, nombre: "🌸 Calentamiento", series: 1, repeticiones: 15, descanso: 0, explicacion: "Movilidad de brazos y hombros.", video: "", completado: false },
        { id: 9, nombre: "Jalón al pecho", series: 4, repeticiones: 10, descanso: 60, explicacion: "Inclínate ligeramente hacia atrás. Lleva la barra al pecho.", video: "", completado: false },
        { id: 10, nombre: "Remo", series: 3, repeticiones: 10, descanso: 60, explicacion: "Mantén la espalda recta y tira con los codos hacia atrás.", video: "", completado: false },
        { id: 11, nombre: "Curl bíceps", series: 3, repeticiones: 12, descanso: 60, explicacion: "Codos pegados al cuerpo, evita balancearte.", video: "", completado: false },
        { id: 12, nombre: "Curl martillo", series: 3, repeticiones: 12, descanso: 60, explicacion: "Agarre neutro (manos mirándose entre sí).", video: "", completado: false },
        { id: 13, nombre: "Tríceps polea", series: 3, repeticiones: 12, descanso: 60, explicacion: "Abre ligeramente la cuerda al final del movimiento.", video: "", completado: false },
        { id: 14, nombre: "Fondos", series: 3, repeticiones: 10, descanso: 60, explicacion: "Sube y baja el peso de tu cuerpo apoyada en un banco.", video: "", completado: false }
    ],
    "Miercoles": [
        { id: 15, nombre: "🌸 Calentamiento", series: 1, repeticiones: 15, descanso: 0, explicacion: "5 min de cardio suave + estocadas y puente de glúteo.", video: "", completado: false },
        { id: 16, nombre: "Hip Thrust pesado", series: 4, repeticiones: 8, descanso: 60, explicacion: "Descanso más controlado (60s) para sentir más el glúteo. ¡Métele peso!", video: "", completado: false },
        { id: 17, nombre: "Patada de glúteo", series: 3, repeticiones: 12, descanso: 60, explicacion: "Movimiento controlado en polea o máquina, aprieta arriba.", video: "", completado: false },
        { id: 18, nombre: "Peso muerto sumo", series: 3, repeticiones: 10, descanso: 60, explicacion: "Puntas de los pies hacia afuera, baja con la espalda recta.", video: "", completado: false },
        { id: 19, nombre: "Abducciones", series: 3, repeticiones: 20, descanso: 60, explicacion: "Repeticiones altas para buscar el bombeo muscular.", video: "", completado: false },
        { id: 20, nombre: "Puente de glúteo", series: 3, repeticiones: 15, descanso: 60, explicacion: "En el piso o banco, sube y contrae fuerte.", video: "", completado: false }
    ],
    "Jueves": [
        { id: 21, nombre: "🌸 Calentamiento", series: 1, repeticiones: 15, descanso: 0, explicacion: "Activación articular de rodillas y cadera.", video: "", completado: false },
        { id: 22, nombre: "Sentadilla hack/libre", series: 4, repeticiones: 10, descanso: 90, explicacion: "Controla la fase de bajada.", video: "https://www.dropbox.com/scl/fi/vryki87mb59cu1oqecka6/TikVid.io_7613275821771377951-hd-online-video-cutter.com.mp4?rlkey=zr5qmimxil1vc6qd9c84hpf7k&st=jibqut5t&raw=1", completado: false },
        { id: 23, nombre: "Extensiones", series: 3, repeticiones: 12, descanso: 90, explicacion: "Sostén arriba un segundo para sentir el cuádriceps.", video: "https://www.dropbox.com/scl/fi/btxu1gb6lwnj4t93gp19c/Download.mp4?rlkey=lfstknpwn4b2ycp3dstc1x1zc&st=2o77oz6i&raw=1", completado: false },
        { id: 24, nombre: "Sentadillas Búlgaras", series: 3, repeticiones: 12, descanso: 90, explicacion: "12 repeticiones por cada pierna. Torso ligeramente inclinado para enfocar glúteo.", video: "https://www.dropbox.com/scl/fi/f6wmgehga6y6eiswzputi/Download-1.mp4?rlkey=4an32761tet7mmu220trvjl28&st=956gj9ee&raw=1", completado: false },
        { id: 25, nombre: "Prensa", series: 3, repeticiones: 10, descanso: 90, explicacion: "Coloca los pies un poco más abajo para enfocar la pierna.", video: "https://www.dropbox.com/scl/fi/jgplod4ntbpp9qa3vfqkj/Download-2-online-video-cutter.com.mp4?rlkey=mjm033lxu8o06ml5gyv0hi7wk&st=vrq95t8q&raw=1", completado: false },
        { id: 26, nombre: "🏃‍♀️ Cardio Final", series: 1, repeticiones: 20, descanso: 0, explicacion: "20 minutos de caminata inclinada o bicicleta a ritmo constante.", video: "https://www.dropbox.com/scl/fi/b6qgkpy0et7djbltrz3xp/Download-3-online-video-cutter.com-1.mp4?rlkey=etxtb8yanqw9j8s52t5zqxabz&st=fpqwcmv1&raw=1", completado: false }
    ],
    "Viernes": [
        { id: 27, nombre: "🌸 Calentamiento", series: 1, repeticiones: 15, descanso: 0, explicacion: "Rotaciones de hombros y movilidad general.", video: "", completado: false },
        { id: 28, nombre: "Press hombros", series: 4, repeticiones: 10, descanso: 60, explicacion: "Con mancuernas, baja hasta la altura de las orejas.", video: "", completado: false },
        { id: 29, nombre: "Elevaciones laterales", series: 3, repeticiones: 12, descanso: 60, explicacion: "Los codos guían el movimiento, no las manos.", video: "", completado: false },
        { id: 30, nombre: "Elevaciones frontales", series: 3, repeticiones: 12, descanso: 60, explicacion: "Sube hasta la altura del pecho/hombro.", video: "", completado: false },
        { id: 31, nombre: "Face pull", series: 3, repeticiones: 12, descanso: 60, explicacion: "Tira de la cuerda hacia tu rostro, separando las manos.", video: "", completado: false },
        { id: 32, nombre: "🛡️ Plancha (Core)", series: 3, repeticiones: 40, descanso: 30, explicacion: "Aguanta 40 segundos. Abdomen y glúteos contraídos.", video: "", completado: false },
        { id: 33, nombre: "🛡️ Crunch (Abdomen)", series: 3, repeticiones: 15, descanso: 30, explicacion: "Contracción corta, no tires del cuello.", video: "", completado: false },
        { id: 34, nombre: "🛡️ Elevación de piernas", series: 3, repeticiones: 12, descanso: 30, explicacion: "En banco o piso. Baja las piernas lentamente.", video: "", completado: false }
    ]
};

// =========================================
// INICIALIZACIÓN
// =========================================
let userRoutine = JSON.parse(localStorage.getItem('prissGlowFit_CuteFinalv2')) || defaultRoutine;
let currentDay = "Lunes";
let timerInterval;

const Toast = Swal.mixin({ toast: true, position: 'top-end', showConfirmButton: false, timer: 2000, timerProgressBar: true });
const PrettySwal = Swal.mixin({ confirmButtonColor: '#ff758c', cancelButtonColor: '#fff5f7', borderRadius: '24px', customClass: { confirmButton: 'pretty-btn', cancelButton: 'pretty-btn-cancel' } });

document.addEventListener("DOMContentLoaded", () => {
    const style = document.createElement('style');
    style.innerHTML = `.pretty-btn { border-radius: 16px !important; padding: 12px 28px !important; font-weight: 700 !important; font-family: 'Inter', sans-serif; } .pretty-btn-cancel { border-radius: 16px !important; padding: 12px 28px !important; font-weight: 700 !important; color: #9fa0b3 !important; border: none !important; font-family: 'Inter', sans-serif; }`;
    document.head.appendChild(style);

    const today = new Date().getDay();
    const daysMap = {1: "Lunes", 2: "Martes", 3: "Miercoles", 4: "Jueves", 5: "Viernes"};
    currentDay = daysMap[today] || "Lunes"; 

    setupNavigation();
    renderRoutine();
});

// =========================================
// RENDERIZADO
// =========================================
function setupNavigation() {
    const buttons = document.querySelectorAll('.day-btn');
    buttons.forEach(btn => {
        if (btn.dataset.day === currentDay) btn.classList.add('active');
        btn.addEventListener('click', (e) => {
            const clickedBtn = e.target.closest('.day-btn'); 
            buttons.forEach(b => b.classList.remove('active'));
            clickedBtn.classList.add('active');
            currentDay = clickedBtn.dataset.day;
            renderRoutine();
        });
    });
}

function renderRoutine() {
    document.getElementById('day-focus').textContent = dayFocus[currentDay] || "Día de entrenamiento";
    const container = document.getElementById('routine-container');
    container.innerHTML = ""; 
    
    const exercisesOfDay = userRoutine[currentDay] || [];

    if (exercisesOfDay.length === 0) {
        container.innerHTML = `<div class="empty-state"><i class="fa-solid fa-seedling empty-icon"></i><p>Día libre.<br>¡Relájate y brilla!</p></div>`;
        return;
    }

    exercisesOfDay.forEach((exercise, index) => {
        const article = document.createElement('article');
        article.className = `exercise-card ${exercise.completado ? 'completed' : ''}`;
        if(index < 8) article.style.animationDelay = `${index * 0.08}s`;
        
        article.innerHTML = `
            <div class="exercise-header">
                <span class="exercise-title" onclick="window.showDetails(${index})">
                    ${exercise.nombre} <i class="fa-solid fa-circle-info info-icon"></i>
                </span>
                <div class="check-wrapper">
                    <input type="checkbox" class="custom-checkbox" ${exercise.completado ? 'checked' : ''} onchange="window.toggleComplete(${index})">
                    <div class="checkmark"><i class="fa-solid fa-check"></i></div>
                </div>
            </div>
            <div class="exercise-details">
                <div class="stat-badge"><i class="fa-solid fa-heart-pulse"></i> ${exercise.series} x ${exercise.repeticiones}</div>
                <button class="btn-timer" onclick="window.startTimer(${exercise.descanso}, '${exercise.nombre}')">
                    <i class="fa-solid fa-stopwatch"></i> ${exercise.descanso}s
                </button>
                <button class="btn-delete" onclick="window.deleteExercise(${index})"><i class="fa-solid fa-trash-can"></i></button>
            </div>
        `;
        container.appendChild(article);
    });
}

function saveData() {
    localStorage.setItem('prissGlowFit_CuteFinalv2', JSON.stringify(userRoutine));
    renderRoutine();
}

window.toggleComplete = function(index) {
    userRoutine[currentDay][index].completado = !userRoutine[currentDay][index].completado;
    saveData();
    if(userRoutine[currentDay][index].completado) Toast.fire({ icon: 'success', title: '¡Súper!' });
};

window.deleteExercise = function(index) {
    PrettySwal.fire({
        title: '¿Quitar ejercicio?', text: "Se borrará de tu lista", icon: 'warning',
        showCancelButton: true, confirmButtonText: 'Sí, borrar', cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            userRoutine[currentDay].splice(index, 1);
            saveData();
            Toast.fire({ icon: 'info', title: 'Eliminado' });
        }
    });
};

// =========================================
// MODAL DE DETALLES
// =========================================
const detailsModal = document.getElementById('details-modal');
const btnCloseDetails = document.getElementById('close-details-btn');

window.showDetails = function(index) {
    const exercise = userRoutine[currentDay][index];
    document.getElementById('det-title').textContent = exercise.nombre;
    document.getElementById('det-desc').textContent = exercise.explicacion || "Aún no hay tips agregados.";
    
    const vidContainer = document.getElementById('det-video-container');
    if (exercise.video && exercise.video.trim() !== "") {
        vidContainer.innerHTML = `<video src="${exercise.video}" autoplay loop muted playsinline></video>`;
        vidContainer.style.display = "block";
    } else {
        vidContainer.innerHTML = "";
        vidContainer.style.display = "none";
    }
    detailsModal.classList.remove('hidden');
};

btnCloseDetails.addEventListener('click', () => { detailsModal.classList.add('hidden'); });
detailsModal.addEventListener('click', (e) => { if (e.target === detailsModal) detailsModal.classList.add('hidden'); });

// =========================================
// MODAL DE AGREGAR
// =========================================
const modalAdd = document.getElementById('custom-modal');
const btnOpenAdd = document.getElementById('add-exercise-btn');
const btnCloseAdd = document.getElementById('close-modal-btn');
const btnSave = document.getElementById('save-btn');

btnOpenAdd.addEventListener('click', () => { modalAdd.classList.remove('hidden'); document.getElementById('mod-nombre').focus(); });
btnCloseAdd.addEventListener('click', () => { modalAdd.classList.add('hidden'); });
modalAdd.addEventListener('click', (e) => { if (e.target === modalAdd) modalAdd.classList.add('hidden'); });

btnSave.addEventListener('click', () => {
    const nombre = document.getElementById('mod-nombre').value;
    const explicacion = document.getElementById('mod-explicacion').value;
    const series = document.getElementById('mod-series').value || 4;
    const reps = document.getElementById('mod-reps').value || 12;
    const descanso = document.getElementById('mod-descanso').value || 60;
    const video = document.getElementById('mod-video').value;

    if (!nombre.trim()) { Toast.fire({ icon: 'error', title: 'Ponle un nombre' }); return; }

    userRoutine[currentDay].push({ id: Date.now(), nombre, explicacion, series, repeticiones: reps, descanso, video, completado: false });
    saveData();
    modalAdd.classList.add('hidden');
    
    document.getElementById('mod-nombre').value = ''; document.getElementById('mod-explicacion').value = '';
    document.getElementById('mod-series').value = ''; document.getElementById('mod-reps').value = '';
    document.getElementById('mod-descanso').value = ''; document.getElementById('mod-video').value = '';

    Toast.fire({ icon: 'success', title: '¡Añadido!' });
});

// =========================================
// TEMPORIZADOR
// =========================================
window.startTimer = function(seconds, exerciseName) {
    clearInterval(timerInterval);
    let timeLeft = seconds;
    const timerWidget = document.getElementById('timer-widget');
    const timeDisplay = document.getElementById('time-display');
    
    timerWidget.classList.remove('hidden');
    updateTimerDisplay(timeLeft, timeDisplay);

    if (navigator.vibrate) navigator.vibrate(50);

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay(timeLeft, timeDisplay);

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerWidget.classList.add('hidden');
            if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
            PrettySwal.fire({ title: '¡Tiempo!', text: `Es hora de brillar con la siguiente serie 🔥`, icon: 'success', timer: 3000 });
        }
    }, 1000);
};

function updateTimerDisplay(seconds, element) {
    const min = Math.floor(seconds / 60); const sec = seconds % 60;
    element.textContent = `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
}
document.getElementById('close-timer').addEventListener('click', () => { clearInterval(timerInterval); document.getElementById('timer-widget').classList.add('hidden'); });