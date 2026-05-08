const resultadoSection = document.getElementById('resultado');
const inputCLP = document.getElementById('clp');
const submitBtn = document.getElementById('submit-btn');
const selectMoneda = document.getElementById('cambio-moneda');
const form = document.getElementById('conversor-container');

let myChart = null;


async function getIndicador(moneda) {
    try {
    const res = await fetch(`https://mindicador.cl/api/${moneda}`);
    const data = await res.json();
    return data
} catch (error) {
        resultadoSection.innerHTML = `Error al obtener los datos: ${error}`;
    }
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const clpValor = inputCLP.value;
    const monedaSeleccionada = selectMoneda.value;
    const indicador = await getIndicador(monedaSeleccionada);

    if (!indicador) {
        return;
    }

    if (clpValor <= 0) {
        resultadoSection.innerHTML = 'Ingresa un valor válido.';
        return;
    }
    
    if (monedaSeleccionada === 'dolar') {  
        const dolarValor = indicador.serie[0].valor;
        const resultado = clpValor / dolarValor;
        resultadoSection.innerHTML = `${resultado.toFixed(2)} USD`;
    } else if (monedaSeleccionada === 'euro') {
        const euroValor = indicador.serie[0].valor;
        const resultado = clpValor / euroValor;
        resultadoSection.innerHTML = `${resultado.toFixed(2)} EUR`;
        }
    
        // Configuracion grafico
        const ultimosDiezDias = indicador.serie.slice(0, 10).reverse();
        const fechas = ultimosDiezDias.map(dia => dia.fecha.split('T')[0]);
        const valores = ultimosDiezDias.map(dia => dia.valor);
        
        renderizarGrafico(fechas, valores, monedaSeleccionada);
});


// Funcion para renderizar grafico
function renderizarGrafico(fechas, valores, moneda) {
    const ctx = document.getElementById('myChart');
    ctx.style.backgroundColor = 'white';

    if (myChart) {
        myChart.destroy();
    }


    // Configuracion y creacion de grafico
    myChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: fechas,
                datasets: [{
                    label: `Historial de ${moneda} (últimos 10 días)`,
                    data: valores,
                    borderColor: 'red',
                    backgroundColor: 'red'
                }]
            }
        });
}