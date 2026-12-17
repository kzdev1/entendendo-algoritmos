lista = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

def pesquisa_binária (lista, item):
    baixo = 0
    alto = len(lista) - 1
    while baixo <= alto:
        meio = (baixo + alto) // 2
        chute = lista[meio]
        if chute == item:
            return meio
        if chute > item:
            alto = meio - 1
        else:
            baixo = meio + 1
    return None

print(pesquisa_binária(lista, 5))  # Algoritmo de pesquisa binária, introdução do livro, escrito em python.