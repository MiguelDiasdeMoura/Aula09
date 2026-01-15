function leitura() {
    nome = document.getElementById("nome").value
    idade = parseInt(document.getElementById("idade").value)
    altura = parseFloat(document.getElementById("altura").value)
    //document.write("Ola, " + nome + ", você tem " + idade + " anos e " + altura + "metros de altura.")
    if (idade >=18) {
        document.getElementById("resultado").innerHTML = "Ola, " + nome + ", você tem " + idade + " anos e " + altura + " metros de altura - Maior de Idade."
    }
    else {
        document.getElementById("resultado").innerHTML = "Ola, " + nome + ", você tem " + idade + " anos e " + altura + " metros de altura - Menor de Idade."
    }
}

function calculo() {
    A = parseFloat(document.getElementById("A").value)
    B = parseFloat(document.getElementById("B").value)
 if (A > B) {
    document.getElementById("resultado").innerHTML = "O maior número é  "+ A
 }
    else if (A < B) {
    document.getElementById("resultado").innerHTML = "O maior número é  "+ B 
    }
    else {
    document.getElementById("resultado").innerHTML = "Os números são iguais."
}

}