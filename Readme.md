# Schulerfarben

## Visão geral

Site simples de consulta de notas que permite buscar um aluno por matrícula e exibir os dados de notas em um cartão responsivo.

## Funcionalidades

- Busca de aluno por matrícula usando o campo de texto
- Renderização dinâmica do cartão do aluno com nome, notas de cada bimestre e média
- Cor de fundo do nome baseada apenas na nota do 1º bimestre
- Média só é calculada quando todas as notas estão preenchidas numericamente
- Aceita `-` como indicador de nota não registrada
- Exibe mensagem de erro quando a matrícula não é encontrada

## Como usar

1. Abra `index.html` no navegador.
2. Digite a matrícula do aluno no campo de busca.
3. Pressione `Enter`.
4. O cartão do aluno será exibido abaixo do campo de pesquisa.

## Estrutura do projeto

- `index.html` — marcação da página e elemento de entrada
- `style.css` — estilos da interface e responsividade
- `script.js` — lógica de busca, cálculo e renderização de dados

## Comportamento das notas

- A cor do cabeçalho do cartão é definida pela nota do 1º bimestre:
  - `1` a `2` → vermelho
  - `3` a `4` → laranja
  - `5` a `6` → amarelo
  - `7` a `8` → verde
  - `9` ou mais → azul
  - ausência de primeira nota (`-`) → preto
- A média aparece apenas quando todas as quatro notas do aluno são números válidos
- Caso alguma nota seja `-`, a média é mostrada como `-`

## Observações

- Os dados dos alunos estão definidos no array `students` em `script.js`.
- Para atualizar ou adicionar novos alunos, edite `script.js`.
- Dica se você enviar o nome dos alunos e das matrículas para qualquer IA e pedir para ele ajustar ao const students, a IA vai adicionar os alunos rapidamente para você no código, mas você pode fazer um por um também, vai da sua paciência.