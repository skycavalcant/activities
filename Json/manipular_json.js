// 1. Criação do objeto aluno
const aluno = {
    nome: "Luciana Laura",
    idade: 20,
    curso: "engenharia da computação",
    notas: [7.8, 5.9, 8.9]
}

// 2. Acesso às propriedades
console.log("Primeira nota:", aluno.notas[0]);

// 3. Modificação de propriedades
aluno.idade = 25;
aluno.notas.push(8.3);
console.log("Aluno modificado:", aluno);

// 4. Conversão para String JSON
let alunoJSON = JSON.stringify(aluno);
console.log("Objeto convertido em string JSON:", alunoJSON);

// 5. Conversão de volta para Objeto
let alunoObj = JSON.parse(alunoJSON);
console.log("Objeto convertido de volta:", alunoObj);

// 6. Iteração sobre Propriedades
console.log("\n=== Propriedades do aluno ===");
for (let propriedade in aluno) {
    console.log(`${propriedade}: ${aluno[propriedade]}`);
}

// 7. Cálculo da Média das Notas
let soma = aluno.notas.reduce((acc, nota) => acc + nota, 0);
let media = soma / aluno.notas.length;
console.log(`Média das notas: ${media.toFixed(2)}`);

// 8. Criação de um Objeto JSON Aninhado
aluno.endereco = {
    rua: "Rua das Flores",
    cidade: "São Paulo",
    estado: "SP"
};
console.log("Aluno com endereço:", aluno);

// 9. Acesso a Dados Aninhados
console.log(`Cidade: ${aluno.endereco.cidade}`);
console.log(`Estado: ${aluno.endereco.estado}`);

// 10. Lista de Alunos (array de objetos)
let alunos = [
    {
        nome: "Vitoria Silva",
        idade: 21,
        curso: "Engenharia de Software",
        notas: [7.5, 8.0, 9.5],
        endereco: { rua: "Rua das Flores", cidade: "São Paulo", estado: "SP" }
    },
    {
        nome: "Lua Souza",
        idade: 20,
        curso: "Ciência da Computação",
        notas: [9.0, 9.5, 10.0],
        endereco: { rua: "Avenida Brasil", cidade: "Rio de Janeiro", estado: "RJ" }
    },
    {
        nome: "Sandra Almeida",
        idade: 23,
        curso: "Engenharia de Software",
        notas: [6.0, 7.5, 8.0],
        endereco: { rua: "Rua das Palmeiras", cidade: "Belo Horizonte", estado: "MG" }
    }
];

console.log("\n=== Lista de todos os alunos ===");
console.log(alunos);

// 11. Filtragem de Alunos (média > 8)
let alunosComMediaAlta = alunos.filter(estudante => {
    let mediaEstudante = estudante.notas.reduce((acc, nota) => acc + nota, 0) / estudante.notas.length;
    return mediaEstudante > 8;
});

console.log("\n=== Alunos com média maior que 8 ===");
console.log(alunosComMediaAlta);

// 12. Exibir detalhes dos alunos aprovados
console.log("\n=== Detalhes dos alunos aprovados ===");
alunosComMediaAlta.forEach((estudante, index) => {
    let mediaEstudante = estudante.notas.reduce((acc, nota) => acc + nota, 0) / estudante.notas.length;
    console.log(`${index + 1}. ${estudante.nome} - Média: ${mediaEstudante.toFixed(2)} - Curso: ${estudante.curso}`);
});