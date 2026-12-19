const GAME_WIDTH = 1920;
const GAME_HEIGHT = 1080;

const SEGMENT_COLORS = [
	[249, 120, 50],
	[250, 220, 50],
	[150, 251, 50],
	[248, 91, 91]
];

const BUTTONS = [
	{
		id: "light",
		name: "Işık Şiddeti(%)",
		iconUid: 27,
		cardUid: 26,
		skalaFrame: 0,
		defaultValue: 50,
		min: 0,
		max: 100,
		step: 1,
		valueText: "30",
		textX: 228,
		textY: 198,
		hitX: 20,
		hitY: 128,
		hitW: 308,
		hitH: 116
	},
	{
		id: "temperature",
		name: "Sıcaklık(°C)",
		iconUid: 33,
		cardUid: 28,
		skalaFrame: 1,
		defaultValue: 22,
		min: 0,
		max: 45,
		step: 1,
		valueText: "30°",
		textX: 228,
		textY: 330,
		hitX: 20,
		hitY: 260,
		hitW: 308,
		hitH: 116
	},
	{
		id: "water",
		name: "Toprak Nemi(%)",
		iconUid: 34,
		cardUid: 29,
		skalaFrame: 2,
		defaultValue: 50,
		min: 0,
		max: 100,
		step: 0.1,
		valueText: "30.0",
		textX: 228,
		textY: 462,
		hitX: 20,
		hitY: 392,
		hitW: 308,
		hitH: 116
	},
	{
		id: "co2",
		name: "CO₂ Miktarı(ppm)",
		iconUid: 35,
		cardUid: 30,
		skalaFrame: 3,
		defaultValue: 600,
		min: 0,
		max: 1200,
		step: 10,
		valueText: "1200.0",
		textX: 228,
		textY: 593,
		hitX: 20,
		hitY: 523,
		hitW: 308,
		hitH: 116
	},
	{
		id: "mineral",
		name: "Mineral Değeri(%)",
		iconUid: 36,
		cardUid: 31,
		skalaFrame: 4,
		defaultValue: 50,
		min: 0,
		max: 100,
		step: 0.1,
		valueText: "30.0",
		textX: 228,
		textY: 724,
		hitX: 20,
		hitY: 654,
		hitW: 308,
		hitH: 116
	},
	{
		id: "ph",
		name: "Toprak Ph Değer",
		iconUid: 37,
		cardUid: 32,
		skalaFrame: 5,
		defaultValue: 6.8,
		min: 4.5,
		max: 9,
		step: 0.1,
		valueText: "4.5",
		textX: 228,
		textY: 857,
		hitX: 20,
		hitY: 786,
		hitW: 308,
		hitH: 116
	}
];

const BAR = {
	left: 609,
	right: 1239,
	y: 988,
	hitX: 556,
	hitY: 946,
	hitW: 740,
	hitH: 94,
	knobUid: 17
};

const BACKGROUND_UID = 3;
const HEATER_UID = 6;
const FAUCET_UID = 8;
const WATER_UID = 38;
const OXYGEN_UID = 10;
const CO2_UID = 5;
const MINERAL_UID = 7;
const PHOTOSYNTHESIS_INDICATOR_UID = 14;
const TEMPERATURE_SWITCH = 22;
const TEMPERATURE_MIN_SPEED = 21;
const TEMPERATURE_MAX_SPEED = 164;
const WATER_DROP_NORMAL_FPS = 62;
const WATER_DROP_MAX_FPS = 112;
const WATER_DROP_LOW_DELAY_MS = 1000;
const WATER_DROP_MID_DELAY_MS = 300;
const WATER_DROP_END_FRAME = 69;
const FAUCET_MAX_FRAME = 31;
const FAUCET_TINT = [0.62, 0.58, 0.56];
// Centres of the top green and bottom red bands on the supplied scale.
const PHOTOSYNTHESIS_INDICATOR_TOP = 285;
const PHOTOSYNTHESIS_INDICATOR_BOTTOM = 727;
const CO2_ZONES = [
	{ min: 0, max: 300, startFrame: 0, endFrame: 120, minFps: 12, maxFps: 18 },
	{ min: 300, max: 540, startFrame: 120, endFrame: 160, minFps: 12, maxFps: 18 },
	{ min: 540, max: 660, startFrame: 120, endFrame: 160, minFps: 24, maxFps: 42 },
	{ min: 660, max: 900, startFrame: 120, endFrame: 160, minFps: 24, maxFps: 48 },
	{ min: 900, max: 1200, startFrame: 160, endFrame: 240, minFps: 30, maxFps: 62 }
];
// The supplied scale table defines optimum intervals, rather than a single
// optimum point. The lowest score still determines the relative rate.
const PHOTOSYNTHESIS_SCORE_POINTS = {
	light: [[0, 0], [30, 0.35], [60, 0.8], [70, 1], [80, 1], [100, 0.9]],
	temperature: [[0, 0.1], [10, 0.35], [21, 0.8], [22, 1], [28, 1], [32, 0.9], [35, 0.7], [45, 0.35]],
	water: [[0, 0], [30, 0.35], [49, 0.9], [50, 1], [70, 1], [75, 0.9], [85, 0.7], [100, 0.5]],
	co2: [[0, 0], [300, 0.2], [550, 0.85], [600, 1], [800, 1], [1200, 0.95]],
	mineral: [[0, 0.15], [30, 0.35], [59, 0.9], [60, 1], [80, 1], [90, 0.7], [100, 0.5]],
	ph: [[4.5, 0.2], [5.5, 0.35], [5.9, 0.8], [6, 1], [7, 1], [7.5, 0.93], [8, 0.65], [9, 0.2]]
};

// Colour boundaries in the AltSkala artwork, between the knob's travel limits.
// Each curve's second point ends the low band. Its plateau spans the green band.
const BAR_STOPS = [BAR.left, 740, 925, 1110, BAR.right];
const VALUE_STOPS = {};
for (const { id, min, max } of BUTTONS)
{
	const points = PHOTOSYNTHESIS_SCORE_POINTS[id];
	const optimum = points.filter(([, score]) => score === 1).map(([value]) => value);
	VALUE_STOPS[id] = [min, points[1][0], ...optimum, max];
}

// Use the same piecewise scale for touch input and knob placement.
function mapScale(value, from, to)
{
	if (value <= from[0])
		return to[0];
	for (let i = 1; i < from.length; i++)
	{
		if (value <= from[i])
		{
			const t = (value - from[i - 1]) / (from[i] - from[i - 1]);
			return to[i - 1] + t * (to[i] - to[i - 1]);
		}
	}
	return to[to.length - 1];
}

runOnStartup(runtime =>
{
	runtime.addEventListener("afteranylayoutstart", e =>
	{
		if (e.layout.name === "game")
			createPhotosynthesisControls(runtime);
		else
			removePhotosynthesisControls();
	});
});

function createPhotosynthesisControls(runtime)
{
	removePhotosynthesisControls();

	const state = {
		runtime,
		activeIndex: 0,
		values: BUTTONS.map(button => button.defaultValue),
		instances: new Map(),
		valueNodes: new Map(),
		co2Loop: null,
		waterDropLoop: null,
		waterBaseSize: null,
		oxygenFrame: 0,
		photosynthesisRate: null,
		targetRate: 0,
		lastTime: performance.now()
	};

	for (const button of BUTTONS)
	{
		state.instances.set(button.iconUid, runtime.getInstanceByUid(button.iconUid));
		state.instances.set(button.cardUid, runtime.getInstanceByUid(button.cardUid));
	}

	state.knob = runtime.getInstanceByUid(BAR.knobUid);
	state.background = runtime.getInstanceByUid(BACKGROUND_UID);
	state.heater = runtime.getInstanceByUid(HEATER_UID);
	state.faucet = runtime.getInstanceByUid(FAUCET_UID);
	state.water = runtime.getInstanceByUid(WATER_UID);
	state.oxygen = runtime.getInstanceByUid(OXYGEN_UID);
	state.co2 = runtime.getInstanceByUid(CO2_UID);
	state.mineral = runtime.getInstanceByUid(MINERAL_UID);
	state.photosynthesisIndicator = runtime.getInstanceByUid(PHOTOSYNTHESIS_INDICATOR_UID);
	state.skalaText = getObjectFirstInstance(runtime, "skalaText");

	if (state.water)
		state.waterBaseSize = { width: state.water.width, height: state.water.height };

	if (state.heater)
	{
		state.heater.addEventListener("animationend", () =>
		{
			state.heater.startAnimation("beginning");
		});
	}

	createOverlay(state);
	selectButton(state, 0);
	window.photosynthesisState = state;
	state.rafId = requestAnimationFrame(time => tickPhotosynthesis(state, time));
}

function removePhotosynthesisControls()
{
	if (window.photosynthesisState?.co2Loop?.rafId)
		cancelAnimationFrame(window.photosynthesisState.co2Loop.rafId);

	if (window.photosynthesisState?.waterDropLoop?.rafId)
		cancelAnimationFrame(window.photosynthesisState.waterDropLoop.rafId);

	if (window.photosynthesisState?.waterDropLoop?.timeoutId)
		clearTimeout(window.photosynthesisState.waterDropLoop.timeoutId);

	if (window.photosynthesisState)
	{
		cancelAnimationFrame(window.photosynthesisState.rafId);
		window.removeEventListener("resize", window.photosynthesisState.resizeOverlay);
		window.photosynthesisState = null;
	}

	document.getElementById("photosynthesis-control-host")?.remove();
}

function createOverlay(state)
{
	injectStyles();

	const host = document.createElement("div");
	host.id = "photosynthesis-control-host";
	host.innerHTML = `
		<div class="photo-stage">
			<div class="photo-wind" aria-hidden="true">
				<span></span>
				<span></span>
				<span></span>
				<span></span>
				<span></span>
			</div>
			<div class="photo-heatwave" aria-hidden="true">
				<span></span>
				<span></span>
				<span></span>
			</div>
			<div class="photo-water-impact" aria-hidden="true">
				<span></span>
				<span></span>
				<span></span>
				<span></span>
				<span></span>
				<span></span>
			</div>
			${BUTTONS.map((button, index) => `
				<button class="photo-hit photo-button-hit" type="button" data-index="${index}" aria-label="${button.name}" style="left:${button.hitX}px;top:${button.hitY}px;width:${button.hitW}px;height:${button.hitH}px"></button>
				<div class="photo-value" data-value-index="${index}" style="left:${button.textX}px;top:${button.textY}px">${formatValue(button, state.values[index])}</div>
			`).join("")}
			<button class="photo-hit photo-bar-hit" type="button" aria-label="Skala değerini seç" style="left:${BAR.hitX}px;top:${BAR.hitY}px;width:${BAR.hitW}px;height:${BAR.hitH}px"></button>
		</div>
	`;

	document.body.appendChild(host);
	state.wind = host.querySelector(".photo-wind");
	state.heatwave = host.querySelector(".photo-heatwave");
	state.waterImpact = host.querySelector(".photo-water-impact");

	for (const node of host.querySelectorAll("[data-value-index]"))
		state.valueNodes.set(Number(node.dataset.valueIndex), node);

	const bar = host.querySelector(".photo-bar-hit");
	let dragPointer = null;
	for (const hit of host.querySelectorAll(".photo-button-hit"))
	{
		hit.addEventListener("pointerdown", event =>
		{
			if (dragPointer !== null || !event.isPrimary || event.button !== 0)
				return;
			event.preventDefault();
			selectButton(state, Number(hit.dataset.index));
		});
	}

	bar.addEventListener("pointerdown", event =>
	{
		if (dragPointer !== null || !event.isPrimary || event.button !== 0)
			return;
		event.preventDefault();
		bar.setPointerCapture(event.pointerId);
		dragPointer = event.pointerId;
		applyBarPointer(state, event);
	});

	bar.addEventListener("pointermove", event =>
	{
		if (dragPointer === event.pointerId)
			applyBarPointer(state, event);
	});

	function endDrag(event)
	{
		if (dragPointer === event.pointerId)
			dragPointer = null;
	}
	bar.addEventListener("pointerup", endDrag);
	bar.addEventListener("pointercancel", endDrag);
	bar.addEventListener("lostpointercapture", endDrag);

	state.resizeOverlay = () => updateOverlayScale(host);
	window.addEventListener("resize", state.resizeOverlay, { passive: true });
	updateOverlayScale(host);
}

function selectButton(state, index)
{
	state.activeIndex = index;

	if (state.skalaText)
		state.skalaText.animationFrame = BUTTONS[index].skalaFrame;

	updateAll(state);
}

function applyBarPointer(state, event)
{
	const stage = document.querySelector("#photosynthesis-control-host .photo-stage");
	const rect = stage.getBoundingClientRect();
	const scale = rect.width / GAME_WIDTH;
	const x = (event.clientX - rect.left) / scale;
	const button = BUTTONS[state.activeIndex];
	const raw = mapScale(x, BAR_STOPS, VALUE_STOPS[button.id]);

	state.values[state.activeIndex] = snapValue(raw, button.step);
	updateAll(state);
}

function updateAll(state)
{
	for (let index = 0; index < BUTTONS.length; index++)
	{
		const button = BUTTONS[index];
		const value = state.values[index];
		const color = getSegmentColor(button, value);
		const icon = state.instances.get(button.iconUid);
		const card = state.instances.get(button.cardUid);
		const valueNode = state.valueNodes.get(index);

		if (icon)
			setOutlineColor(icon, color);

		if (card)
		{
			const selected = index === state.activeIndex;
			card.colorRgb = selected ? [0.56, 0.82, 1] : [1, 1, 1];
		}

		if (valueNode)
			valueNode.textContent = formatValue(button, value);
	}

	const active = BUTTONS[state.activeIndex];

	if (state.knob)
		state.knob.x = mapScale(state.values[state.activeIndex], VALUE_STOPS[active.id], BAR_STOPS);

	if (state.background)
		state.background.animationFrame = clamp(Math.round(state.values[0]), 0, 100);

	updateWaterAnimation(state);
	updateMineralSprite(state);
	updateCo2Animation(state);
	updateTemperatureAnimation(state);
	updatePhotosynthesisSpeed(state);
}

function updateWaterAnimation(state)
{
	const water = state.water;
	const faucet = state.faucet;

	if (!water && !faucet)
		return;

	const waterValue = state.values.find((_, index) => BUTTONS[index].id === "water");
	const ratio = clamp(waterValue / 100, 0, 1);
	const dropTiming = getWaterDropTiming(ratio);

	if (water)
	{
		water.isVisible = waterValue > 0;
		water.animationSpeed = 0;

		if (state.waterBaseSize)
		{
			water.width = state.waterBaseSize.width;
			water.height = state.waterBaseSize.height;
		}

		if (waterValue <= 0)
		{
			stopWaterDropLoop(state);
			water.animationFrame = 0;
		}
		else
		{
			startWaterDropLoop(state, dropTiming.fps, dropTiming.delayMs);
		}
	}

	if (faucet)
	{
		faucet.colorRgb = FAUCET_TINT;
		faucet.animationSpeed = 0;
		faucet.animationFrame = clamp(Math.round(ratio * FAUCET_MAX_FRAME), 0, FAUCET_MAX_FRAME);
	}
}

function getWaterDropTiming(ratio)
{
	if (ratio <= 0.5)
	{
		const lowRatio = ratio / 0.5;
		return {
			fps: WATER_DROP_NORMAL_FPS,
			delayMs: Math.round(WATER_DROP_LOW_DELAY_MS
				+ lowRatio * (WATER_DROP_MID_DELAY_MS - WATER_DROP_LOW_DELAY_MS))
		};
	}

	const highRatio = (ratio - 0.5) / 0.5;

	return {
		fps: WATER_DROP_NORMAL_FPS + highRatio * (WATER_DROP_MAX_FPS - WATER_DROP_NORMAL_FPS),
		delayMs: Math.round(WATER_DROP_MID_DELAY_MS * (1 - highRatio))
	};
}

function startWaterDropLoop(state, fps, delayMs)
{
	const water = state.water;

	if (!water)
		return;

	if (!state.waterDropLoop)
	{
		state.waterDropLoop = {
			fps,
			delayMs,
			frame: 0,
			lastTime: performance.now(),
			rafId: 0,
			timeoutId: 0,
			isWaiting: false
		};
		water.isVisible = true;
		water.animationFrame = 0;
		state.waterDropLoop.rafId = requestAnimationFrame(time => tickWaterDropLoop(state, time));
		return;
	}

	state.waterDropLoop.fps = fps;
	state.waterDropLoop.delayMs = delayMs;

	if (state.waterDropLoop.isWaiting)
	{
		clearTimeout(state.waterDropLoop.timeoutId);

		if (delayMs === 0)
		{
			resumeWaterDropLoop(state);
		}
		else
		{
			state.waterDropLoop.timeoutId = setTimeout(() => resumeWaterDropLoop(state), delayMs);
		}
	}
}

function tickWaterDropLoop(state, time)
{
	const loop = state.waterDropLoop;
	const water = state.water;

	if (!loop || !water)
		return;

	const delta = Math.min(0.1, (time - loop.lastTime) / 1000);

	loop.lastTime = time;
	loop.frame += delta * loop.fps;

	if (loop.frame >= WATER_DROP_END_FRAME)
	{
		triggerWaterImpact(state);
		water.animationFrame = 0;
		loop.frame = 0;

		if (loop.delayMs > 0)
		{
			loop.isWaiting = true;
			water.isVisible = false;
			loop.timeoutId = setTimeout(() => resumeWaterDropLoop(state), loop.delayMs);
			return;
		}
	}

	water.animationFrame = clamp(Math.round(loop.frame), 0, WATER_DROP_END_FRAME);
	loop.rafId = requestAnimationFrame(nextTime => tickWaterDropLoop(state, nextTime));
}

function triggerWaterImpact(state)
{
	if (!state.waterImpact)
		return;

	state.waterImpact.classList.remove("is-active");
	void state.waterImpact.offsetWidth;
	state.waterImpact.classList.add("is-active");
}

function resumeWaterDropLoop(state)
{
	const loop = state.waterDropLoop;
	const water = state.water;

	if (!loop || !water)
		return;

	loop.isWaiting = false;
	loop.timeoutId = 0;
	loop.frame = 0;
	loop.lastTime = performance.now();
	water.isVisible = true;
	water.animationFrame = 0;
	loop.rafId = requestAnimationFrame(time => tickWaterDropLoop(state, time));
}

function stopWaterDropLoop(state)
{
	if (!state.waterDropLoop)
		return;

	cancelAnimationFrame(state.waterDropLoop.rafId);
	clearTimeout(state.waterDropLoop.timeoutId);
	state.waterDropLoop = null;
}

function updateMineralSprite(state)
{
	const mineral = state.mineral;

	if (!mineral)
		return;

	const mineralValue = state.values.find((_, index) => BUTTONS[index].id === "mineral");

	mineral.animationFrame = clamp(Math.round(mineralValue), 0, 100);
}

function updateCo2Animation(state)
{
	const co2 = state.co2;

	if (!co2)
		return;

	const co2Value = state.values.find((_, index) => BUTTONS[index].id === "co2");

	if (co2Value <= 0)
	{
		stopCo2Loop(state);
		co2.animationSpeed = 0;
		co2.animationFrame = 0;
		return;
	}

	co2.animationSpeed = 0;
	const zone = CO2_ZONES.find(item => co2Value <= item.max) || CO2_ZONES[CO2_ZONES.length - 1];
	const zoneRatio = clamp((co2Value - zone.min) / (zone.max - zone.min), 0, 1);
	const fps = zone.minFps + zoneRatio * (zone.maxFps - zone.minFps);

	startCo2Loop(state, zone.startFrame, zone.endFrame, fps);
}

function startCo2Loop(state, startFrame, endFrame, fps)
{
	const co2 = state.co2;

	if (!co2)
		return;

	if (!state.co2Loop)
	{
		state.co2Loop = {
			startFrame,
			endFrame,
			fps,
			frame: startFrame,
			lastTime: performance.now(),
			rafId: 0
		};
		state.co2Loop.rafId = requestAnimationFrame(time => tickCo2Loop(state, time));
		return;
	}

	const rangeChanged = state.co2Loop.startFrame !== startFrame || state.co2Loop.endFrame !== endFrame;
	state.co2Loop.startFrame = startFrame;
	state.co2Loop.endFrame = endFrame;
	state.co2Loop.fps = fps;

	if (rangeChanged || state.co2Loop.frame < startFrame || state.co2Loop.frame > endFrame)
	{
		state.co2Loop.frame = startFrame;
		co2.animationFrame = startFrame;
	}
}

function tickCo2Loop(state, time)
{
	const loop = state.co2Loop;
	const co2 = state.co2;

	if (!loop || !co2)
		return;

	const delta = Math.min(0.1, (time - loop.lastTime) / 1000);
	const frameCount = loop.endFrame - loop.startFrame + 1;

	loop.lastTime = time;
	loop.frame += delta * loop.fps;

	while (loop.frame > loop.endFrame)
		loop.frame -= frameCount;

	co2.animationFrame = Math.round(loop.frame);
	loop.rafId = requestAnimationFrame(nextTime => tickCo2Loop(state, nextTime));
}

function stopCo2Loop(state)
{
	if (!state.co2Loop)
		return;

	cancelAnimationFrame(state.co2Loop.rafId);
	state.co2Loop = null;
}

function updatePhotosynthesisSpeed(state)
{
	const scores = BUTTONS.map((button, index) =>
		scoreFromPoints(state.values[index], PHOTOSYNTHESIS_SCORE_POINTS[button.id])
	);
	state.targetRate = clamp(Math.min(...scores), 0, 1);
	if (state.photosynthesisRate === null)
	{
		state.photosynthesisRate = state.targetRate;
		drawPhotosynthesis(state, 0);
	}
}

function tickPhotosynthesis(state, time)
{
	const dt = clamp((time - state.lastTime) / 1000, 0, 0.1);
	state.lastTime = time;
	// Follow the most recent target, even when a drag reverses direction.
	const difference = state.targetRate - state.photosynthesisRate;
	state.photosynthesisRate += Math.abs(difference) < 0.001
		? difference : difference * (1 - Math.exp(-dt / 0.55));
	drawPhotosynthesis(state, dt);
	state.rafId = requestAnimationFrame(nextTime => tickPhotosynthesis(state, nextTime));
}

function drawPhotosynthesis(state, dt)
{
	const rate = state.photosynthesisRate;
	if (state.photosynthesisIndicator)
	{
		state.photosynthesisIndicator.y = PHOTOSYNTHESIS_INDICATOR_BOTTOM
			- rate * (PHOTOSYNTHESIS_INDICATOR_BOTTOM - PHOTOSYNTHESIS_INDICATOR_TOP);
	}

	const oxygen = state.oxygen;
	if (!oxygen)
		return;
	oxygen.animationSpeed = 0;

	// The original sequence emits successive groups of molecules at frames
	// 1, 31 and 61. Use only the sparse part of the sequence at low rates.
	if (rate <= 0)
	{
		state.oxygenFrame = 0;
		oxygen.animationFrame = 0;
		return;
	}
	const end = rate <= 0.2 ? 30 : rate <= 0.4 ? 60 : 240;
	const start = end === 240 ? 120 : 1;
	const fps = 4 + 88 * Math.pow(rate, 1.45);
	state.oxygenFrame += dt * fps;
	if (state.oxygenFrame >= end + 1)
		state.oxygenFrame = start + (state.oxygenFrame - start) % (end - start + 1);
	oxygen.animationFrame = Math.floor(state.oxygenFrame);
}

function scoreFromPoints(value, points)
{
	if (!points || points.length === 0)
		return 1;

	if (value <= points[0][0])
		return points[0][1];

	for (let i = 1; i < points.length; i++)
	{
		const [rightValue, rightScore] = points[i];
		const [leftValue, leftScore] = points[i - 1];

		if (value <= rightValue)
		{
			const ratio = clamp((value - leftValue) / (rightValue - leftValue), 0, 1);
			return leftScore + ratio * (rightScore - leftScore);
		}
	}

	return points[points.length - 1][1];
}

function updateTemperatureAnimation(state)
{
	const heater = state.heater;

	if (!heater)
		return;

	const temperature = state.values.find((_, index) => BUTTONS[index].id === "temperature");
	const isCooling = temperature <= TEMPERATURE_SWITCH;
	const animationName = isCooling ? "sogut" : "isit";
	const distance = isCooling
		? (TEMPERATURE_SWITCH - temperature) / TEMPERATURE_SWITCH
		: (temperature - TEMPERATURE_SWITCH) / (45 - TEMPERATURE_SWITCH);
	const speed = TEMPERATURE_MIN_SPEED + clamp(distance, 0, 1) * (TEMPERATURE_MAX_SPEED - TEMPERATURE_MIN_SPEED);

	if (heater.animationName !== animationName)
		heater.setAnimation(animationName, "current-frame");

	heater.animationSpeed = speed;
	heater.startAnimation("current-frame");

	updateWindEffect(state, isCooling, distance);
	updateHeatEffect(state, !isCooling, distance);
}

function updateWindEffect(state, isCooling, distance)
{
	if (!state.wind)
		return;

	const power = isCooling ? clamp(distance, 0, 1) : 0;

	state.wind.style.opacity = String(power);
	state.wind.style.setProperty("--wind-duration", `${0.92 - power * 0.64}s`);
	state.wind.style.setProperty("--wind-spread", `${14 + power * 24}px`);
	state.wind.classList.toggle("is-active", power > 0.05);
}

function updateHeatEffect(state, isHeating, distance)
{
	if (!state.heatwave)
		return;

	const power = isHeating ? clamp(distance, 0, 1) : 0;

	state.heatwave.style.opacity = String(clamp(power * 1.42, 0, 1));
	state.heatwave.style.setProperty("--heat-scale", String(0.9 + power * 0.54));
	state.heatwave.classList.toggle("is-active", power > 0.04);
}

function getSegmentColor(button, value)
{
	const [, lowEnd, optimumStart, optimumEnd] = VALUE_STOPS[button.id];
	const segment = value <= lowEnd ? 0 : value < optimumStart ? 1 : value <= optimumEnd ? 2 : 3;
	return SEGMENT_COLORS[segment];
}

function setOutlineColor(instance, rgb)
{
	const color = rgb.map(value => value / 255);
	const effect = instance.effects?.BetterOutline || instance.effects?.[0];

	if (effect)
	{
		effect.isActive = true;
		effect.setParameter(0, color);
	}
}

function formatValue(button, value)
{
	if (button.id === "temperature")
		return `${Math.round(value)}°`;

	if (button.id === "light")
		return String(Math.round(value));

	if (button.id === "co2")
		return Number(value).toFixed(1);

	return Number(value).toFixed(1);
}

function snapValue(value, step)
{
	if (!step)
		return value;

	return step === 0.1 ? Math.round(value * 10) / 10 : Math.round(value / step) * step;
}

function getObjectFirstInstance(runtime, objectName)
{
	const objectType = runtime.objects[objectName];
	return objectType ? objectType.getFirstInstance() : null;
}

function updateOverlayScale(host)
{
	const scale = Math.min(window.innerWidth / GAME_WIDTH, window.innerHeight / GAME_HEIGHT);
	const stage = host.querySelector(".photo-stage");

	stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
}

function injectStyles()
{
	if (document.getElementById("photosynthesis-control-style"))
		return;

	const style = document.createElement("style");
	style.id = "photosynthesis-control-style";
	style.textContent = `
		#photosynthesis-control-host {
			position: fixed;
			inset: 0;
			z-index: 2147483646;
			pointer-events: none;
			overflow: hidden;
			font-family: Calibri, Arial, sans-serif;
		}

		.photo-stage {
			position: absolute;
			left: 50%;
			top: 50%;
			width: ${GAME_WIDTH}px;
			height: ${GAME_HEIGHT}px;
			transform-origin: center center;
			pointer-events: none;
		}

		.photo-hit {
			position: absolute;
			z-index: 5;
			border: 0;
			padding: 0;
			margin: 0;
			background: transparent;
			color: transparent;
			cursor: pointer;
			pointer-events: auto;
			touch-action: none;
		}

		.photo-value {
			position: absolute;
			z-index: 3;
			width: 166px;
			height: 40px;
			transform: translate(-50%, -50%);
			display: flex;
			align-items: center;
			justify-content: center;
			color: #2f3033;
			font-size: 34px;
			line-height: 38px;
			font-weight: 700;
			font-variant-numeric: tabular-nums;
			text-align: center;
			text-shadow: 0 1px 0 rgba(255, 255, 255, 0.4);
			pointer-events: none;
		}

		.photo-wind {
			position: absolute;
			left: 1268px;
			top: 552px;
			width: 250px;
			height: 160px;
			z-index: 2;
			opacity: 0;
			pointer-events: none;
			transform: rotate(-2deg);
			--wind-duration: 0.92s;
			--wind-spread: 14px;
		}

		.photo-wind span {
			position: absolute;
			left: 20px;
			width: 168px;
			height: 4px;
			border-radius: 999px;
			background: linear-gradient(90deg, rgba(195, 236, 255, 0), rgba(214, 244, 255, 0.86), rgba(195, 236, 255, 0));
			filter: blur(0.4px);
			transform: translateX(0);
			animation: photo-wind-run var(--wind-duration) linear infinite;
			animation-play-state: paused;
		}

		.photo-wind.is-active span {
			animation-play-state: running;
		}

		.photo-wind span:nth-child(1) {
			top: calc(24px + var(--wind-spread) * 0);
			animation-delay: -0.08s;
		}

		.photo-wind span:nth-child(2) {
			top: calc(42px + var(--wind-spread) * 0.35);
			width: 206px;
			animation-delay: -0.19s;
		}

		.photo-wind span:nth-child(3) {
			top: calc(64px + var(--wind-spread) * 0.6);
			width: 148px;
			animation-delay: -0.29s;
		}

		.photo-wind span:nth-child(4) {
			top: calc(88px + var(--wind-spread) * 0.4);
			width: 194px;
			animation-delay: -0.38s;
		}

		.photo-wind span:nth-child(5) {
			top: calc(112px + var(--wind-spread) * 0.15);
			width: 128px;
			animation-delay: -0.46s;
		}

		.photo-heatwave {
			position: absolute;
			left: 1308px;
			top: 500px;
			width: 188px;
			height: 235px;
			z-index: 2;
			opacity: 0;
			pointer-events: none;
			--heat-scale: 1;
		}

		.photo-heatwave span {
			position: absolute;
			left: 42px;
			top: 22px;
			width: 72px;
			height: 180px;
			border-radius: 50%;
			border-left: 4px solid rgba(255, 72, 36, 0.48);
			border-right: 4px solid rgba(255, 174, 88, 0.26);
			filter: blur(1px);
			transform: scale(var(--heat-scale)) skewX(-7deg);
			animation: photo-heat-waver 1.55s ease-in-out infinite;
			animation-play-state: paused;
		}

		.photo-heatwave.is-active span {
			animation-play-state: running;
		}

		.photo-heatwave span:nth-child(2) {
			left: 82px;
			top: 12px;
			height: 200px;
			opacity: 0.78;
			animation-delay: -0.6s;
			transform: scale(calc(var(--heat-scale) * 0.92)) skewX(8deg);
		}

		.photo-heatwave span:nth-child(3) {
			left: 116px;
			top: 34px;
			height: 162px;
			opacity: 0.58;
			animation-delay: -1.15s;
			transform: scale(calc(var(--heat-scale) * 0.78)) skewX(-4deg);
		}

		.photo-water-impact {
			position: absolute;
			left: 572px;
			top: 818px;
			width: 96px;
			height: 32px;
			z-index: 3;
			opacity: 0;
			pointer-events: none;
		}

		.photo-water-impact span {
			position: absolute;
			left: 50%;
			top: 50%;
			width: 5px;
			height: 5px;
			border-radius: 50%;
			background: rgba(156, 226, 255, 0.6);
			box-shadow: 0 0 4px rgba(180, 235, 255, 0.28);
			transform: translate(-50%, -50%) scale(0.6);
			filter: blur(0.15px);
		}

		.photo-water-impact span:nth-child(2) {
			width: 4px;
			height: 4px;
			animation-delay: 0.02s;
		}

		.photo-water-impact span:nth-child(3) {
			width: 3px;
			height: 3px;
			animation-delay: 0.04s;
		}

		.photo-water-impact span:nth-child(4) {
			width: 4px;
			height: 4px;
			animation-delay: 0.01s;
		}

		.photo-water-impact span:nth-child(5) {
			width: 3px;
			height: 3px;
			animation-delay: 0.05s;
		}

		.photo-water-impact span:nth-child(6) {
			width: 4px;
			height: 4px;
			animation-delay: 0.03s;
		}

		.photo-water-impact.is-active {
			opacity: 1;
		}

		.photo-water-impact.is-active span {
			animation: photo-water-splash 0.32s ease-out forwards;
		}

		.photo-water-impact.is-active span:nth-child(1) {
			--splash-x: -18px;
			--splash-y: -8px;
		}

		.photo-water-impact.is-active span:nth-child(2) {
			--splash-x: -9px;
			--splash-y: -13px;
		}

		.photo-water-impact.is-active span:nth-child(3) {
			--splash-x: 2px;
			--splash-y: -10px;
		}

		.photo-water-impact.is-active span:nth-child(4) {
			--splash-x: 12px;
			--splash-y: -12px;
		}

		.photo-water-impact.is-active span:nth-child(5) {
			--splash-x: 21px;
			--splash-y: -6px;
		}

		.photo-water-impact.is-active span:nth-child(6) {
			--splash-x: 5px;
			--splash-y: 3px;
		}

		@keyframes photo-wind-run {
			0% {
				opacity: 0;
				transform: translateX(46px) scaleX(0.55);
			}
			20% {
				opacity: 0.9;
			}
			100% {
				opacity: 0;
				transform: translateX(-86px) scaleX(1.12);
			}
		}

		@keyframes photo-heat-waver {
			0%, 100% {
				opacity: 0.36;
				transform: translateY(8px) scale(var(--heat-scale)) skewX(-7deg);
			}
			50% {
				opacity: 0.84;
				transform: translateY(-9px) scale(calc(var(--heat-scale) * 1.05)) skewX(7deg);
			}
		}

		@keyframes photo-water-splash {
			0% {
				opacity: 0.62;
				transform: translate(-50%, -50%) scale(0.55);
			}
			55% {
				opacity: 0.42;
			}
			100% {
				opacity: 0;
				transform: translate(calc(-50% + var(--splash-x)), calc(-50% + var(--splash-y))) scale(0.18);
			}
		}
	`;

	document.head.appendChild(style);
}

function clamp(value, min, max)
{
	return Math.max(min, Math.min(max, value));
}
