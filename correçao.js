let resposta = document.getElementById('resposta')

function calcularCusto(volumeTotal){ // calcula o custo total
    let preco = 4.0 

    return volumeTotal * preco 
}

function calcularRet(comprimento, largura, altura){ //calculo do tanque retangular
    return comprimento * largura * altura

}

function calcularVolumeSilo(vCil, vCone){ // calcula o volume total do silo
    return vCil + vCone 
}

function calcularVolumeCone(raio, altura){ //calculo do volume do cone
    const PI = 3.1415927
    return (1/3) * PI * raio * raio * altura

} 


function calcularVolumeCil(raio, altura){ // calculo do volume do cilindro
    const PI = 3.1415927
    return PI * raio * raio * altura

}

function principal(){
    
    // tipo do volume ---> retangular ou silo
    let tipo = document.getElementById('tipo').value 
    let comprimento = Number(document.getElementById('comprimento').value)
    let largura = Number(document.getElementById('largura').value)
    let alturaRet = Number(document.getElementById('alturaRet').value)

    if(tipo === 'retangular'){ // tipo do volume -> retangular ou silo -> esta info vem do front end
        
        let volRetangular = calcularRet(comprimento, largura, alturaRet)
        let custo = calcularCusto(volRetangular)
        resposta.innerHTML = `o custo total do cimento para um volume ${volRetangular.toFixed(2)} é de R$ ${custo.toFixed(2)}`
        
        
    } else if(tipo === 'silo'){
    
        let volumeCil = calcularVolumeCil(raio, alturaCil)

    let volCone = calcularVolumeCone(raio, alturaCone)

    let volSilo = calcularSilo(volumeCil, volCone)

    let custo = calcularCusto(volSilo)
        
        resposta.innerHTML = `O custo total do cimento para o volume ${volSilo.toFixed(2)} é de R$ ${custo.toFixed(2)}`
    } else{
        
        resposta.innerHTML = `O tipo do volume selecionado não existe. Faça novamente!`
    }



}

