let NumeroAulas = parseInt(prompt ("Digite a quantidade de aulas"));
let NumeroFaltas = parseInt(prompt ("Digite a quantidade de faltas"));
let Nota1 = parseFloat(prompt ("Informe a primeira nota"));
let Nota2 = parseFloat(prompt ("Informe a segunda nota"));

//media de notas 
let MediaNotasAluno = (Nota1/Nota2).toFixed(2);
if ((MediaNotasAluno => 5) && (MediaNotasAluno <= 7)){
    let NotaRec = parseFloat(prompt ("Informe a nota da recuperação"));
}

let FrequenciaAluno = ((NumeroFaltas/NumeroAulas)*100).toFixed(2);

if (FrequenciaAluno > 25) {
    alert ("Aluno Reprovado")
}
else{
    alert ("Aluno Aprovado")
}
console.log(FrequenciaAluno);