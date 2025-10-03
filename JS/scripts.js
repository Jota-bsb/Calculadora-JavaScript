const display = document.getElementById("display");

let operadores = ['+', '-', '*', '/'];
let pontoUsado = false;

function adicionarValor(valor) {
    if (/^-?\d*\.?\d+$/.test(display.value) && 
        !(operadores.includes(valor) && (valor === '-' && display.value === ''))) {
        limpar();
    }

    const ultimo = display.value.slice(-1);

    if (display.value === '' && operadores.includes(valor) && valor !== '-') {
        return;
    }

    if (operadores.includes(ultimo) && operadores.includes(valor)) {
        return;
    }

    if (valor === '.') {
        const partes = display.value.split(/[\+\-\*\/]/);
        const ultimaParte = partes[partes.length - 1];
        if (ultimaParte.includes('.')) {
            return;
        }
    }

    display.value += valor;
}

function limpar() {
    display.value = "";
    pontoUsado = false;
}

function apagarUltimo() {
    display.value = display.value.slice(0, -1);
    if (display.value.slice(-1) === '.') {
        pontoUsado = false;
    }
}

function calcularResultado() {
    try {
        let resultado = eval(display.value);
        display.value = parseFloat(resultado.toFixed(10)).toString();
    } catch (e) {
        display.value = "Erro";
    }
}

document.addEventListener('keydown', function(event) {
    const tecla = event.key;

    if (!isNaN(tecla) || ['+', '-', '*', '/', '.'].includes(tecla)) {
        adicionarValor(tecla);
    } else if (tecla === 'Enter' || tecla === '=') {
        event.preventDefault();
        calcularResultado();
    } else if (tecla === 'Backspace') {
        apagarUltimo();
    } else if (tecla === 'Escape') {
        limpar();
    }
});