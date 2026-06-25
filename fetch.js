class pessoa{
    constructor(nome,idade){
        this.nome = nome;
        this.idade=  idade;
    }

    filtrar(){
        let num = [10,30,40,60]
        return num.filter((item )=> item >30)
    }

    mapear(){
         let num = [10,30,40,60]
         return num.map((item)=>item *2)

    }

    Trata(){
        let cep = document.querySelector("#cep")
        document.querySelector("button").addEventListener("click",async()=>{
          try{
               const res = await fetch(`https://viacep.com.br/ws/${cep.value}/json/`)
               const dados = await res.json()

               document.querySelector(".resultado").innerHTML=`
               Logradouro: ${dados.logradouro}<br/>
               Bairro: ${dados.bairro}<br/>
               localidade:${dados.localidade}<br/>
               UF:${dados.uf}<br/>
               Estado:${dados.estado}<br/>
               Região:${dados.regiao}
                 `
                 console.log(dados)
          }catch{

            console.log("Erro de busca")

          }
        })
    }
    

    
}

let p1 = new pessoa()

p1.Trata()
p1.filtrar()
p1.mapear()
console.log(p1.filtrar())
console.log(p1.mapear())