const formulario = document.getElementById("cepForm");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit",async(evento)=>{ 
    evento.preventDefault();
    //sanitização de dados
    const cep = document.getElementById("cep").value.replace(/\D/g,"");
    if(cep.length!=8){
        alert("Por favor, digite um CEP que contenha 8 digitos")
        return;
    }
    resultado.innerHTML="buscando...";
    try{
        const endereço = await fetch(`viacep.com.br/ws/${cep}/json/`);
        const dados = await endereco.json();
        //console.log(dados);
        if(dados.error){
            resultado.innerHTML("CEP inválido.");
        }else{
            resultado.innerHTML="Rua: "+dados.logradouro+"<br>"
            +"bairro:"+dados.bairro+"<br> cidade:"+dados.localidade
            +"-"+dados.uf;
            const cidade = dados.localidade;
        const dadosGeo = await fetch(` //https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=pt&format=json&countryCode=BR`);
        //https://geocoding-api.open-meteo.com/v1/search?name=rio+do+sul&count=1&language=pt&format=json&countryCode=BR
        const dadosGeoJson = await dadosGeo.json();
            
         }
              
    } catch (error){
        resultado.innerHTML("Erro ao consultar o CEP.")
        
    }
}); 