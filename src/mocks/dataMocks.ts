import {
  Aluno,
  Funcionario,
  Motorista,
  Order,
  Pessoa,
  Produto,
} from "../interfaces/interfaces";
import { Cargo, OrderStatus } from "../enums/enums";

export const produtosMock: Produto[] = [
  { id: "1", nome: "Mouse", preco: 80 },
  { id: "2", nome: "Teclado", preco: 200 },
  { id: "3", nome: "Monitor", preco: 1000 },
];

export const pessoa1Mock: Pessoa = {
  nome: "Pedro",
  idade: 14,
  ativo: true,
};

export const pessoa2Mock: Pessoa = {
  nome: "Carlos",
  idade: 15,
  ativo: false,
};

export const motorista1Mock: Motorista = {
  nome: "motorista1",
  categoria: "B",
  emAtividade: true,
};

export const orderMock: Order = {
  id: "teste",
  valor: 155,
  status: OrderStatus.PENDING,
};

export const numerosMock: number[] = [5, 10, 15, 20, 25];

export const alunosMock: Aluno[] = [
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

export const funcionariosMock: Funcionario[] = [
  {
    id: "12",
    nome: "Tiao",
    cargo: Cargo.DEV,
    salario: 2000,
  },
  {
    id: "10",
    nome: "Tiao2",
    cargo: Cargo.DEV,
    salario: 2000,
  },
];
