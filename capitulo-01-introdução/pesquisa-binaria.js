const lista = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function pesquisa_binaria(lista, item){
    let baixo = 0;
    let alto = lista.length - 1;
    while(baixo <= alto){
        let meio = Math.floor((baixo + alto) / 2);
        let chute = lista[meio];
        if(chute === item){
            return meio;
        }
        if(chute > item){
            alto = meio - 1;
        }else{
            baixo = meio + 1;
        }
        
    }  
    return null; 
}

console.log(pesquisa_binaria(lista, 5))