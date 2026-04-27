document.addEventListener('DOMContentLoaded', () => {

	// --- SIMULACION DE DATOS DE LOS GRAFICOS ---

	// Datos para Baja Rotacion (Valores bajos, tendencia ascendente)
	const dataBajaRotacion = [
		{ label: 'WIDGET01', value: 0.03 },
		{ label: 'WIDGET02', value: 0.03 },
		{ label: 'TOOLSKIT1', value: 0.045 },
		{ label: 'GEARSET2', value: 0.05 },
		{ label: 'TOOLSKIT2', value: 0.053 },
		{ label: 'HOTDOG', value: 0.082 },
		{ label: 'HAMBUR', value: 0.084 },
		{ label: 'HOTCHIPS', value: 0.089 },
		{ label: 'COLA1L', value: 0.10 },
		{ label: 'CHOCO2', value: 0.108 }
	];

	// Datos para Alto Volumen (Un valor muy alto, el resto decreciente)
	const dataAltoVolumen = [
		{ label: 'SPECIALORD', value: 20 },
		{ label: 'CONBOTTLE1', value: 3.8 },
		{ label: 'CONWEIGHT1', value: 3.2 },
		{ label: 'CONCHAIR1', value: 2.6 },
		{ label: 'CONTEMPL1', value: 2.1 },
		{ label: 'CONHAM1', value: 1.6 },
		{ label: 'INDMIXER1', value: 1.5 },
		{ label: 'AA POWER20', value: 1.4 },
		{ label: 'AALEG0300', value: 1.1 },
		{ label: 'CONTENISALI', value: 1.0 }
	];

	// --- FUNCION PARA RENDERIZAR GRAFICOS SIMULADOS ---
	function renderSimulatedChart(containerId, data, maxValue) {
		const container = document.getElementById(containerId);

		data.forEach(item => {
			// Crear elemento barra
			const bar = document.createElement('div');
			bar.className = 'bar';

			// Calcular altura relativa (%)
			const heightPercent = (item.value / maxValue) * 100;

			// Asignar datos para el estilo y la etiqueta CSS
			bar.style.height = `${heightPercent}%`;
			bar.setAttribute('data-label', item.label);
			bar.setAttribute('title', `${item.label}: ${item.value}`);

			container.appendChild(bar);
		});
	}

	// --- EJECUTAR RENDERIZADO ---
	// Renderizar Baja Rotacion (Eje Y max ~ 0.12)
	renderSimulatedChart('chartBajaRotacion', dataBajaRotacion, 0.12);

	// Renderizar Alto Volumen (Eje Y max ~ 25 para dar aire sobre el 20)
	renderSimulatedChart('chartAltoVolumen', dataAltoVolumen, 25);

	// --- INTERACTIVIDAD BASICA DEL MENU ---
	const navItems = document.querySelectorAll('.nav-item');
	navItems.forEach(item => {
		item.addEventListener('click', () => {
			// Quitar active de todos
			navItems.forEach(i => i.classList.remove('active'));
			// Anadir active al clickeado
			item.classList.add('active');
		});
	});
});
