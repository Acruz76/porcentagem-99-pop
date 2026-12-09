const inputs = document.querySelectorAll(".input-group input");

const inputGanhos = inputs[0];
const inputPago = inputs[1];

const botaoCalcular = document.querySelector(".btn-calcular");
const resultadoLabel = document.querySelector(".resultado label") || document.querySelector(".resultado");

function calcularTaxa() {
    const ganhosTexto = inputGanhos.value.trim();
    const pagoTexto = inputPago.value.trim();

    console.log("Ganhos Motorista:", ganhosTexto);
    console.log("Pago pelo Usuario:", pagoTexto);

    const ganhos = Number(ganhosTexto.replace(",", "."));
    const pago = Number(pagoTexto.replace(",", "."));

    if (!ganhosTexto || !pagoTexto || Number.isNaN(ganhos) || Number.isNaN(pago) || pago <= 0) {
        if (resultadoLabel) resultadoLabel.textContent = " %";
        return;
    }

    const taxaApp = pago - ganhos;
    const porcentagem = (taxaApp / pago) * 100;
    const pctFormatada = porcentagem.toFixed(1).replace(".", ",");

    if (!resultadoLabel) return;

    if (pago < ganhos) {
        resultadoLabel.textContent = `${pctFormatada}% - Repasse maior / Zero taxa 99`;
        return;
    }

    resultadoLabel.textContent = `${pctFormatada}%`;
}

if (botaoCalcular) {
    botaoCalcular.addEventListener("click", calcularTaxa);
}