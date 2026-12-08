const DEFAULT_PROGRESS = {
    "0_0": true,
    "0_1": true,
    "1_0": true,
    "2_0": true,
    "2_1": true,
    "0_2": true,
    "1_1": true,
    "1_2": true,
    "2_2": true,
    "3_0": true,
    "3_1": true,
    "3_2": true,
    "4_0": true,
    "4_1": true,
    "4_2": true,
    "5_0": true,
    "5_1": true,
    "5_2": true
};

const ROADMAP_DATA = [
    { title: "Этап 1. Фундамент игры и База данных", range: "0% → 10%", tasks: [
        "Запуск и настройка игрового сервера",
        "Создание базы данных для хранения корпораций, складов и сделок",
        "Добавление 4 мировых регионов (РФ, США, Китай, Европа), их валют и ресурсов"
    ]},
    { title: "Этап 2. Вход в игру, Защита и Ход времени", range: "10% → 20%", tasks: [
        "Связь игрового клиента с сервером и быстрый обмен данными",
        "Защита от взлома, накрутки денег и автоматических ботов",
        "Система игрового времени (2000–2050 гг.), регистрация и выбор страны старта"
    ]},
    { title: "Этап 3. Пиксельная графика и Главный экран", range: "20% → 30%", tasks: [
        "Настройка чёткой пиксель-арт графики без размытия",
        "Сетевой модуль для мгновенного обновления цен и баланса",
        "Главный интерфейс: меню входа, панель ресурсов, энергии и бегущая строка новостей"
    ]},
    { title: "Этап 4. Энергетика и Базовая промышленность", range: "30% → 40%", tasks: [
        "Электростанции (ТЭЦ, СЭС, ветряки), учёт энергии и покупка света из городской сети",
        "Постройка шахт и первых заводов: добыча руды, угля и выплавка стали и пластика",
        "Производственные циклы по таймеру, сбор продукции и ускорение работы смен"
    ]},
    { title: "Этап 5. Мировая Биржа и Внешняя торговля", range: "40% → 50%", tasks: [
        "Мировая биржа игроков: выставление своих товаров и покупка лучших предложений",
        "Обмен валют (₽, $, ¥, €), таможенные пошлины и живые колебания цен",
        "Продажа готовых товаров на мировой рынок с меняющимся спросом по эпохам"
    ]},
    { title: "Этап 6. IT-сектор и Современные технологии", range: "50% → 60%", tasks: [
        "Развитие IT-бизнеса: от гаражного стартапа до дата-центров и Искусственного Интеллекта",
        "Сложное производство: микрочипы, аккумуляторы, смартфоны и электрокары",
        "Бонусы от технологий: свой ИИ ускоряет заводы, а свои чипы удешевляют серверы"
    ]},
    { title: "Этап 7. Наука, Шпионаж и Патенты", range: "60% → 70%", tasks: [
        "Обучение персонала и открытие новых производственных рецептов",
        "Корпоративный университет и промышленный шпионаж (копирование технологий конкурентов)",
        "Научные лаборатории, квесты эпох (термояд, кванты) и патенты с доходом от роялти"
    ]},
    { title: "Этап 8. Фондовый рынок, Акции и Поглощения", range: "70% → 80%", tasks: [
        "Выход корпорации на биржу (IPO), оценка стоимости компании и выпуск акций",
        "Торговля акциями других игроков и получение дивидендов от чужой прибыли",
        "Враждебное поглощение: скупка контрольного пакета (>51%) и захват конкурента"
    ]},
    { title: "Этап 9. Мировые события, Сезоны и Зал Славы", range: "80% → 90%", tasks: [
        "Панель управления событиями: экономические кризисы, бумы и срочные новости",
        "Система контроля честной игры и отслеживание подозрительных сделок",
        "Финал сезона в 2050 году: награждение лучших корпораций и запись в Зал Славы"
    ]},
    { title: "Этап 10. Финальная полировка и Запуск для всех", range: "90% → 100%", tasks: [
        "Отрисовка и добавление всех пиксельных зданий, иконок ресурсов, графиков и звуков",
        "Проверка стабильности сервера при большом онлайне игроков",
        "Перенос игры на основной сервер и выпуск финальной версии для скачивания"
    ]}
];

let completedTasks = Object.assign({}, DEFAULT_PROGRESS);
let soundEnabled = true;

function playBeep(type) {
    if (!soundEnabled) return;
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.connect(gain);
        gain.connect(ctx.destination);

        if (type === 'win') {
            osc.frequency.setValueAtTime(523.25, ctx.currentTime);
            osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08);
            osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16);
            gain.gain.setValueAtTime(0.08, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
            osc.start();
            osc.stop(ctx.currentTime + 0.35);
        } else if (type === 'pump') {
            osc.frequency.setValueAtTime(587.33, ctx.currentTime);
            osc.frequency.setValueAtTime(880, ctx.currentTime + 0.05);
            osc.frequency.setValueAtTime(1174.66, ctx.currentTime + 0.1);
            gain.gain.setValueAtTime(0.06, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
            osc.start();
            osc.stop(ctx.currentTime + 0.22);
        } else if (type === 'trade') {
            osc.frequency.setValueAtTime(740, ctx.currentTime);
            gain.gain.setValueAtTime(0.04, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);
            osc.start();
            osc.stop(ctx.currentTime + 0.09);
        } else {
            osc.frequency.setValueAtTime(type === 'on' ? 620 : 320, ctx.currentTime);
            gain.gain.setValueAtTime(0.06, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);
            osc.start();
            osc.stop(ctx.currentTime + 0.09);
        }
    } catch (e) {}
}

function spawnPixelConfetti(x, y, count = 24) {
    const colors = ['#00ff66', '#ffcc00', '#38bdf8', '#ffffff'];
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'pixel-particle';
        p.style.left = x + 'px';
        p.style.top = y + 'px';
        p.style.background = colors[i % colors.length];
        document.body.appendChild(p);

        const angle = (Math.PI * 2 * i) / count;
        const velocity = 35 + Math.random() * 65;
        const dx = Math.cos(angle) * velocity;
        const dy = Math.sin(angle) * velocity - 25;

        p.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${dx}px, ${dy + 55}px) scale(0.4)`, opacity: 0 }
        ], { duration: 600, easing: 'steps(8)' }).onfinish = () => p.remove();
    }
}
const canvas = document.getElementById('marketCanvas');
const ctx = canvas.getContext('2d');
let mouse = { x: -1000, y: -1000 };
let ripples = [];
let floatingTexts = [];
let renderedBars = [];
let leftCandles = [];
let rightCandles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function generateInitialCandles(count) {
    const arr = [];
    let val = 0.45;
    for (let i = 0; i < count; i++) {
        const delta = (Math.random() - 0.48) * 0.14;
        const nextVal = Math.max(0.15, Math.min(0.85, val + delta));
        arr.push({
            open: val,
            close: nextVal,
            high: Math.min(0.95, Math.max(val, nextVal) + Math.random() * 0.08),
            low: Math.max(0.05, Math.min(val, nextVal) - Math.random() * 0.08),
            flash: 0
        });
        val = nextVal;
    }
    return arr;
}
leftCandles = generateInitialCandles(14);
rightCandles = generateInitialCandles(14);

function pushCandle(arr, forceUp = false) {
    const last = arr[arr.length - 1];
    const delta = forceUp ? (0.08 + Math.random() * 0.12) : ((Math.random() - 0.48) * 0.14);
    const nextVal = Math.max(0.15, Math.min(0.88, last.close + delta));
    arr.shift();
    arr.push({
        open: last.close,
        close: nextVal,
        high: Math.min(0.96, Math.max(last.close, nextVal) + Math.random() * 0.07),
        low: Math.max(0.05, Math.min(last.close, nextVal) - Math.random() * 0.07),
        flash: forceUp ? 1.0 : 0
    });
}

setInterval(() => {
    pushCandle(leftCandles);
    pushCandle(rightCandles);
}, 1300);

window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

canvas.addEventListener('click', (e) => {
    let hitBar = null;
    for (let i = 0; i < renderedBars.length; i++) {
        const b = renderedBars[i];
        if (e.clientX >= b.x - 6 && e.clientX <= b.x + b.w + 6 && e.clientY >= b.yTop - 15 && e.clientY <= b.yBot + 15) {
            hitBar = b;
            break;
        }
    }

    if (hitBar) {
        playBeep('pump');
        const c = hitBar.candle;
        const boost = 0.08 + Math.random() * 0.1;
        c.close = Math.min(0.94, Math.max(c.open, c.close) + boost);
        c.high = Math.min(0.98, c.close + 0.05);
        c.flash = 1.0;

        const pctGain = (boost * 100).toFixed(1);
        floatingTexts.push({
            x: hitBar.x + hitBar.w / 2,
            y: hitBar.yTop - 10,
            text: `PUMP +${pctGain}%!`,
            color: '#ffcc00',
            alpha: 1.0
        });
        spawnPixelConfetti(e.clientX, e.clientY, 14);
        ripples.push({ x: e.clientX, y: e.clientY, r: 6, alpha: 1, color: '#ffcc00' });
    } else {
        playBeep('trade');
        ripples.push({ x: e.clientX, y: e.clientY, r: 4, alpha: 0.9, color: '#00ff66' });
        floatingTexts.push({
            x: e.clientX,
            y: e.clientY - 8,
            text: 'BUY ORDER',
            color: '#00ff66',
            alpha: 0.9
        });
        if (e.clientX < window.innerWidth / 2) {
            pushCandle(leftCandles, true);
        } else {
            pushCandle(rightCandles, true);
        }
    }
});

function drawCandleColumn(candles, startX, width, label) {
    if (width < 45) return;
    const h = canvas.height;
    const step = width / candles.length;

    ctx.fillStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.font = 'bold 11px "Courier New", monospace';
    ctx.fillText(label, startX + 8, 62);

    candles.forEach((c, idx) => {
        if (c.flash > 0) c.flash = Math.max(0, c.flash - 0.03);

        const x = startX + idx * step + step * 0.2;
        const barW = Math.max(6, step * 0.6);
        const isUp = c.close >= c.open;
        const baseColor = isUp ? '#00ff66' : '#ff4444';

        const yHigh = h * (1 - c.high);
        const yLow = h * (1 - c.low);
        const yOpen = h * (1 - c.open);
        const yClose = h * (1 - c.close);
        const top = Math.min(yOpen, yClose);
        const bodyH = Math.max(6, Math.abs(yClose - yOpen));

        renderedBars.push({ x: x, w: barW, yTop: yHigh, yBot: yLow, candle: c });

        const isHovered = mouse.x >= x - 5 && mouse.x <= x + barW + 5 && mouse.y >= yHigh - 12 && mouse.y <= yLow + 12;
        ctx.globalAlpha = isHovered ? 0.95 : (0.42 + c.flash * 0.5);

        ctx.strokeStyle = c.flash > 0.2 ? '#ffffff' : baseColor;
        ctx.lineWidth = isHovered ? 3 : 2;
        ctx.beginPath();
        ctx.moveTo(x + barW / 2, yHigh);
        ctx.lineTo(x + barW / 2, yLow);
        ctx.stroke();

        ctx.fillStyle = c.flash > 0.3 ? '#ffcc00' : baseColor;
        ctx.fillRect(x, top, barW, bodyH);

        if (isHovered || c.flash > 0.1) {
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(x - 2, top - 2, barW + 4, bodyH + 4);
        }
    });
    ctx.globalAlpha = 1;
}

function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    renderedBars = [];

    const containerW = Math.min(860, canvas.width - 30);
    const sideW = (canvas.width - containerW) / 2 - 15;

    drawCandleColumn(leftCandles, 10, sideW, "[RUB/USD LIVE]");
    drawCandleColumn(rightCandles, canvas.width - sideW - 10, sideW, "[TECH INDEX]");

    if (sideW >= 45 && (mouse.x < sideW + 15 || mouse.x > canvas.width - sideW - 15)) {
        ctx.strokeStyle = 'rgba(0, 255, 102, 0.28)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(0, mouse.y);
        ctx.lineTo(canvas.width, mouse.y);
        ctx.moveTo(mouse.x, 0);
        ctx.lineTo(mouse.x, canvas.height);
        ctx.stroke();
        ctx.setLineDash([]);

        const fakePrice = ((1 - mouse.y / canvas.height) * 250 + 10).toFixed(2);
        ctx.fillStyle = '#00ff66';
        ctx.font = 'bold 11px "Courier New", monospace';
        ctx.fillText(`КУРС: ${fakePrice}₽`, mouse.x + 10, mouse.y - 8);
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        ctx.strokeStyle = rp.color;
        ctx.globalAlpha = rp.alpha;
        ctx.lineWidth = 2;
        ctx.strokeRect(rp.x - rp.r / 2, rp.y - rp.r / 2, rp.r, rp.r);
        rp.r += 5;
        rp.alpha -= 0.03;
        if (rp.alpha <= 0) ripples.splice(i, 1);
    }

    for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const ft = floatingTexts[i];
        ctx.fillStyle = ft.color;
        ctx.globalAlpha = ft.alpha;
        ctx.font = 'bold 12px "Courier New", monospace';
        ctx.fillText(ft.text, ft.x - 30, ft.y);
        ft.y -= 1.2;
        ft.alpha -= 0.022;
        if (ft.alpha <= 0) floatingTexts.splice(i, 1);
    }
    ctx.globalAlpha = 1;

    requestAnimationFrame(animateCanvas);
}
animateCanvas();

function toggleTask(id, event) {
    const wasDone = !!completedTasks[id];
    wasDone ? delete completedTasks[id] : completedTasks[id] = true;

    const sIdx = parseInt(id.split('_')[0]);
    const stageTasks = ROADMAP_DATA[sIdx].tasks;
    const allStageDone = stageTasks.every((_, idx) => !!completedTasks[`${sIdx}_${idx}`]);

    if (!wasDone) {
        pushCandle(leftCandles, true);
        pushCandle(rightCandles, true);
    }

    if (!wasDone && allStageDone) {
        playBeep('win');
        if (event) spawnPixelConfetti(event.clientX, event.clientY, 28);
    } else {
        playBeep(!wasDone ? 'on' : 'off');
    }
    render();
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    render();
}

function copyForGithub() {
    const code = "const DEFAULT_PROGRESS = " + JSON.stringify(completedTasks, null, 4) + ";";
    document.getElementById('modalCode').value = code;
    document.getElementById('copyBtn').innerText = "[ Скопировать в буфер ]";
    document.getElementById('pixelModal').style.display = 'flex';
}

function copyModalText() {
    const area = document.getElementById('modalCode');
    area.select();
    navigator.clipboard.writeText(area.value);
    document.getElementById('copyBtn').innerText = "[ СКОПИРОВАНО! ]";
    playBeep('win');
}

function closeModal() {
    document.getElementById('pixelModal').style.display = 'none';
    playBeep('off');
}

function render() {
    document.getElementById('controlsBar').innerHTML = `
        <button onclick="copyForGithub()">[ Скопировать прогресс для GitHub ]</button>
        <span class="hint-pill">Кликай по свечам сбоку для ПАМПА курса!</span>
        <button onclick="toggleSound()" style="margin-left:auto;">[ Звук: ${soundEnabled ? 'ВКЛ' : 'ВЫКЛ'} ]</button>
    `;

    const container = document.getElementById('stagesContainer');
    container.innerHTML = '';
    let total = 0, done = 0;

    ROADMAP_DATA.forEach((st, sIdx) => {
        let stDone = 0;
        st.tasks.forEach((_, tIdx) => {
            total++;
            if (completedTasks[`${sIdx}_${tIdx}`]) { done++; stDone++; }
        });
        const isComp = stDone === st.tasks.length;
        const div = document.createElement('div');
        div.className = `stage ${isComp ? 'completed' : ''}`;
        const items = st.tasks.map((txt, tIdx) => {
            const id = `${sIdx}_${tIdx}`;
            const isD = !!completedTasks[id];
            return `<li class="task-item editable ${isD ? 'done' : ''}" onclick="toggleTask('${id}', event)">
                        <span class="checkbox">${isD ? 'X' : ''}</span><span>${txt}</span>
                    </li>`;
        }).join('');
        div.innerHTML = `<div class="stage-header"><div class="stage-title">${isComp ? '[OK] ' : ''}${st.title}</div>
                         <div class="stage-badge">${stDone}/${st.tasks.length} (${st.range})</div></div>
                         <ul class="task-list">${items}</ul>`;
        container.appendChild(div);
    });

    const pct = Math.round((done / total) * 100);
    const gameYear = 2000 + Math.round((pct / 100) * 50);
    document.getElementById('totalPercent').innerText = `${pct}%`;
    document.getElementById('totalBar').style.width = `${pct}%`;
    document.getElementById('eraDisplay').innerText = `ИГРОВОЙ ГОД: ${gameYear} // ЭПОХА ${pct === 100 ? 'РЕЛИЗА' : 'РАЗРАБОТКИ'}`;
}

render();
