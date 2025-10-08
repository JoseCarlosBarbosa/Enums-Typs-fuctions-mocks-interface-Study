"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.exibirPedido = exibirPedido;
exports.atualizarStatus = atualizarStatus;
exports.dobraArray = dobraArray;
exports.onlyNumberTen = onlyNumberTen;
exports.procurarNumber = procurarNumber;
exports.obterResultadosArray = obterResultadosArray;
exports.onlyAboveSeven = onlyAboveSeven;
exports.buscarAluno = buscarAluno;
exports.pegarUltimo = pegarUltimo;
exports.juntarArrays = juntarArrays;
exports.primeiroOuPadrao = primeiroOuPadrao;
exports.buscarPorId = buscarPorId;
exports.aumentoDeSalario = aumentoDeSalario;
exports.listarNome = listarNome;
function exibirPedido(order) {
    console.log(` ${order.id}  ${order.status} ${order.valor}`);
}
function atualizarStatus(order, novoStatus) {
    return { ...order, status: novoStatus };
}
function dobraArray(valores) {
    return valores.map((valor) => valor * 2);
}
function onlyNumberTen(valores) {
    return valores.filter((valor) => valor === 10);
}
function procurarNumber(valores, procurado) {
    return valores.find((valor) => valor === procurado);
}
function obterResultadosArray(valores, procurado) {
    return {
        numerosDobrados: dobraArray(valores),
        numerosApenasDez: onlyNumberTen(valores),
        numeroEncontrado: procurarNumber(valores, procurado),
    };
}
function onlyAboveSeven(alunos) {
    const aprovados = alunos.filter((alunos) => alunos.nota > 7);
    const nomesAprovados = aprovados.map((a) => a.nome);
    return nomesAprovados;
}
function buscarAluno(alunos, nomeP) {
    const alunoProcurado = alunos.filter((alunos) => alunos.nome === nomeP);
    const encontrou = alunoProcurado.map((a) => a.nome);
    return encontrou;
}
function pegarUltimo(array) {
    return array[array.length - 1];
}
function juntarArrays(a, b) {
    return [...a, ...b];
}
function primeiroOuPadrao(array, padrao) {
    return array.length > 0 ? array[0] : padrao;
}
function buscarPorId(array, id) {
    return array.find((item) => item.id === id);
}
function aumentoDeSalario(funcionario, aumento) {
    return funcionario.map((n) => ({
        ...n,
        salario: n.salario * (aumento / 100) + n.salario,
    }));
}
function listarNome(funcionario) {
    return funcionario.map((n) => n.nome);
}
