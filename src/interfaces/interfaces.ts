import { Cargo, OrderStatus } from "../enums/enums";

export interface Pessoa {
  nome: string;
  idade: number;
  ativo: boolean;
}
export interface Aluno {
  nome: string;
  nota: number;
}
export interface Motorista {
  nome: string;
  categoria: Categoria;
  emAtividade: boolean;
}

export interface Order {
  id: string;
  status: OrderStatus;
  valor: number;
}

export interface Produto {
  id: string;
  nome: string;
  preco: number;
}

export interface Funcionario {
  id: string;
  nome: string;
  cargo: Cargo;
  salario: number;
}
