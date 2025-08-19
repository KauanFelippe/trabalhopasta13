function verificarpalavra(){
    const acesso = [{login:"kauan123" , senha:"kn16" },
            {login:"kauan123" , senha:"kn16"},
            {login:"luiz12" , senha:"lz12"}]
    const usuario = document.getElementById("usuário").value;
    const senha = document.getElementById("senha").value;
    const mensagem = document.getElementById("mensagem");
    let encontrado = false;
        
    for (let i = 0; i < acesso.length; i++){
        if(usuario == acesso [i].login && senha == acesso[i].senha){
             encontrado = true; 
             mensagem.innerHTML = "usuário encontrado!"
        }
    }
    if (!encontrado){
        mensagem.innerHTML = "usuario não encontrado"}
}