Exercícios 

1.1 Suponha que vocÊ tenha uma lista com 128 nomes e esteja fazendo uma pesquisa binária. Qual seria o número máximo de etapas que você levaria para encontrar o nome desejado? 
R: 
    Se entendi bem, precisamos usar o logaritmo de base 2, ou seja log2(128). Que nada mais é do que, quantas vezes é possível dividir o número 128 por 2. log2(128) = 7.


1.2 Suponha que você duplique o tamanho da lista. Qual seria o número máximo de etapas agora.
R:
    Agora, se duplicarmos o tamanho da lista, temos 256, log2(256) = 8. Uma etapa a mais apenas, só há mais uma divisão por dois.


1.3 Você tem um nome e deseja encontrar o número de telefone para esse nome em uma agenda telefônica.
R:
    O(log n)

1.4 Você tem um número de telefone e deseja encontrar o dono dele em uma agenda telefônica. (Dica: Deve procurar pela agenda inteira!)
R: 
    O(n)

1.5 Você quer ler o número de cada pessoa da agenda telefônica.
R:
    O(n)

1.6 Você quer ler os números apenas dos nomes que começam com A. (Isso é complicado! Esse algoritmo envolve conceitos que são abordados mais profundamente no Capítulo 4.)
R:
    O(n)