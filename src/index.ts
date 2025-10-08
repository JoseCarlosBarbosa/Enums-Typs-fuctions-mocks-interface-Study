import { OrderStatus } from "./enums/enums";
import {
  atualizarStatus,
  aumentoDeSalario,
  buscarAluno,
  buscarPorId,
  exibirPedido,
  juntarArrays,
  listarNome,
  obterResultadosArray,
  onlyAboveSeven,
  pegarUltimo,
  primeiroOuPadrao,
} from "./functions/function";
import {
  alunosMock as alunos,
  funcionariosMock as funcionarios,
  motorista1Mock as motorista1,
  numerosMock as numeros,
  orderMock as motorista3,
  pessoa1Mock as pessoa1,
  pessoa2Mock as pessoa2,
  produtosMock as produtos,
} from "./mocks/dataMocks";

let produto: string = "celular";
let preco: number = 59;
let disponivel: boolean = true;
let nome: string = "jose";
let idade: number = 14;
let mensagem = "Nome: " + nome + " idade: " + idade;

console.log(
  `O produto ${produto} custa R$ ${preco} e está disponivel ? ${disponivel}`
);

console.log(mensagem);

console.log(`${pessoa1.nome} tem  ${pessoa1.idade} anos`);

console.log(`${motorista1.nome} Com a categoria:   ${motorista1.categoria} `);

const exibitP = exibirPedido(motorista3);
console.log(exibirPedido);
const atualizarStatusP = atualizarStatus(motorista3, OrderStatus.PENDING);
console.log(atualizarStatusP);

const resultOnlyAboveSevern = onlyAboveSeven(alunos);
const resultadosArray = obterResultadosArray(numeros, 20);
const buscarPorAluno = buscarAluno(alunos, "pedro");
const aumentoSalario = aumentoDeSalario(funcionarios, 15);
console.log("Dobrar valor do array:", resultadosArray.numerosDobrados);
console.log("buscar o numero 10:", resultadosArray.numerosApenasDez);
console.log("Procurar numero = ", resultadosArray.numeroEncontrado);
console.log("Alunos que Passaram:", resultOnlyAboveSevern);
console.log("Encontrou ?:", buscarPorAluno);
console.log(pegarUltimo([1, 2, 3]));
console.log(juntarArrays([1, 2], [3, 4]));
console.log(primeiroOuPadrao([10, 20, 30], 0));
console.log(buscarPorId(produtos, "2"));
console.log(aumentoSalario);
console.log(listarNome(funcionarios));
