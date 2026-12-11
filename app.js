
let movimientos = [
    { id: 1, descripcion: 'Salario Mensual', monto: 2500000, tipo: 'ingreso' },
    { id: 2, descripcion: 'Mercado Supermercado', monto: 350000, tipo: 'gasto' }
];

// Referencias a elementos del DOM
const form = document.getElementById('form-movimiento');
const lista = document.getElementById('lista-movimientos');
const saldoTotalEl = document.getElementById('saldo-total');
const totalIngresosEl = document.getElementById('total-ingresos');
const totalGastosEl = document.getElementById('total-gastos');
const contadorMovEl = document.getElementById('contador-mov');

// Formatea un valor numérico como moneda local con signo pesos
function formatearMoneda(valor) {
    return `$${valor.toLocaleString()}`;
}

// Calcula el total de ingresos, gastos y el saldo disponible
function calcularTotales() {
    let ingresos = 0;
    let gastos = 0;

    movimientos.forEach((mov) => {
        if (mov.tipo === 'ingreso') {
            ingresos += mov.monto;
        } else {
            gastos += mov.monto;
        }
    });

    return {
        ingresos,
        gastos,
        saldo: ingresos - gastos
    };
}

// Renderiza la lista de movimientos y actualiza los totales en pantalla
function actualizarInterfaz() {
    lista.innerHTML = '';

    movimientos.forEach((mov) => {
        const li = document.createElement('li');

        li.className = `item-movimiento ${mov.tipo === 'ingreso' ? 'item-ingreso' : 'item-gasto'}`;

        li.innerHTML = `
            <span>${mov.descripcion}</span>
            <div>
                <strong>${mov.tipo === 'ingreso' ? '+' : '-'}${formatearMoneda(mov.monto)}</strong>
                <button class="btn-eliminar" onclick="eliminarMovimiento(${mov.id})">X</button>
            </div>
        `;

        lista.appendChild(li);
    });

    const { ingresos, gastos, saldo } = calcularTotales();

    saldoTotalEl.textContent = formatearMoneda(saldo);
    saldoTotalEl.classList.toggle('saldo-negativo', saldo < 0);
    totalIngresosEl.textContent = formatearMoneda(ingresos);
    totalGastosEl.textContent = formatearMoneda(gastos);
    contadorMovEl.textContent = movimientos.length;
}

// Valida y registra un nuevo movimiento desde el formulario
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const descripcion = document.getElementById('descripcion').value.trim();
    const monto = parseFloat(document.getElementById('monto').value);
    const tipo = document.getElementById('tipo').value;

    if (descripcion === '' || isNaN(monto) || monto <= 0) {
        alert('Por favor ingresa una descripción válida y un monto mayor a 0');
        return;
    }

    const nuevoMovimiento = {
        id: Date.now(),
        descripcion,
        monto,
        tipo
    };

    movimientos.push(nuevoMovimiento);
    form.reset();
    actualizarInterfaz();
});

// Elimina un movimiento específico según su ID
function eliminarMovimiento(id) {
    movimientos = movimientos.filter(mov => mov.id !== id);
    actualizarInterfaz();
}

// Elimina todos los movimientos registrados en el historial
document.getElementById('btn-limpiar').addEventListener('click', () => {
    movimientos = [];
    actualizarInterfaz();
});

// Inicializa la aplicación al cargar la página
actualizarInterfaz();

