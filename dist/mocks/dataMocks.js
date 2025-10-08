"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.funcionariosMock = exports.alunosMock = exports.numerosMock = exports.orderMock = exports.motorista1Mock = exports.pessoa2Mock = exports.pessoa1Mock = exports.produtosMock = void 0;
const enums_1 = require("../enums/enums");
exports.produtosMock = [
    { id: "1", nome: "Mouse", preco: 80 },
    { id: "2", nome: "Teclado", preco: 200 },
    { id: "3", nome: "Monitor", preco: 1000 },
];
exports.pessoa1Mock = {
    nome: "Pedro",
    idade: 14,
    ativo: true,
};
exports.pessoa2Mock = {
    nome: "Carlos",
    idade: 15,
    ativo: false,
};
exports.motorista1Mock = {
    nome: "motorista1",
    categoria: "B",
    emAtividade: true,
};
exports.orderMock = {
    id: "teste",
    valor: 155,
    status: enums_1.OrderStatus.PENDING,
};
exports.numerosMock = [5, 10, 15, 20, 25];
exports.alunosMock = [
    {
        nome: "pedro",
        nota: 10,
    },
    {
        nome: "cris",
        nota: 9,
    },
    {
        nome: "Thiago",
        nota: 2,
    },
];
exports.funcionariosMock = [
    {
        id: "12",
        nome: "Tiao",
        cargo: enums_1.Cargo.DEV,
        salario: 2000,
    },
    {
        id: "10",
        nome: "Tiao2",
        cargo: enums_1.Cargo.DEV,
        salario: 2000,
    },
];
