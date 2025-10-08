import { OrderStatus } from "../enums/enums";
import { Aluno, Funcionario, Order } from "../interfaces/interfaces";

export function exibirPedido(order: Order): void {
  console.log(` ${order.id}  ${order.status} ${order.valor}`);
}

export function atualizarStatus(order: Order, novoStatus: OrderStatus): Order {
  return { ...order, status: novoStatus };
}

export function dobraArray(valores: number[]): number[] {
  return valores.map((valor) => valor * 2);
}

export function onlyNumberTen(valores: number[]): number[] {
  return valores.filter((valor) => valor === 10);
}

export function procurarNumber(
  valores: number[],
  procurado: number
): number | undefined {
  return valores.find((valor) => valor === procurado);
}

export function obterResultadosArray(
  valores: number[],
  procurado: number
): {
  numerosDobrados: number[];
  numerosApenasDez: number[];
  numeroEncontrado: number | undefined;
} {
  return {
    numerosDobrados: dobraArray(valores),
    numerosApenasDez: onlyNumberTen(valores),
    numeroEncontrado: procurarNumber(valores, procurado),
  };
}

export function onlyAboveSeven(alunos: Aluno[]) {
  const aprovados = alunos.filter((alunos) => alunos.nota > 7);
  const nomesAprovados = aprovados.map((a) => a.nome);
  return nomesAprovados;
}

export function buscarAluno(alunos: Aluno[], nomeP: string): String[] {
  const alunoProcurado = alunos.filter((alunos) => alunos.nome === nomeP);
  const encontrou = alunoProcurado.map((a) => a.nome);
  return encontrou;
}

export function pegarUltimo<T>(array: T[]): T {
  return array[array.length - 1];
}

export function juntarArrays<T>(a: T[], b: T[]): T[] {
  return [...a, ...b];
}

export function primeiroOuPadrao<T>(array: T[], padrao: T): T {
  return array.length > 0 ? array[0] : padrao;
}

export function buscarPorId<T extends { id: string }>(
  array: T[],
  id: string
): T | undefined {
  return array.find((item) => item.id === id);
}

export function aumentoDeSalario(
  funcionario: Funcionario[],
  aumento: number
): Funcionario[] {
  return funcionario.map((n) => ({
    ...n,
    salario: n.salario * (aumento / 100) + n.salario,
  }));
}

export function listarNome(funcionario: Funcionario[]): string[] {
  return funcionario.map((n) => n.nome);
}
