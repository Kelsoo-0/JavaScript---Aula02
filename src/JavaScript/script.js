// tipos primitivos
// boolean
var boolean = false;
console.log(`A variável ${boolean} tem o tipo ${typeof(boolean)}`);

var number = 5;
console.log(`A variável ${boolean} tem o tipo ${typeof(boolean)}`);

// usando variavel global
var nome = 'Kelso';

// usando variavel local
function nomeDaFuncao() {
    var sobrenome ='Oliveira';
    console.log(sobrenome);
}
console.log(nome);
nomeDaFuncao();

// comparação
var comparacao = '0' == 0;
console.log(comparacao);

var comparacaoIndentica = '0' === 0;
console.log(comparacaoIndentica);

// operadores aritméticos
var mult=6*87;
console.log(mult);

var divisao=8/20;
console.log(divisao);

var mult='multiplicação'
// a partir desta linha, a variável 'mult' agora virou 'multiplicação'

// operadores relacionais
// >, <, ==, !=, <=, >=

// maior ou igual
var maiorOuIgual=5>=6;
console.log(maiorOuIgual)

// diferente
var diferente=4!=8
console.log(diferente)

// opereadores lógicos
// &&, ||, !

var e= true && true;
console.log(e);

var ou = true || false;
console.log(ou);

var not = !true;
console.log(not);

