const button = document.querySelector("button")
const pessoadiv = document.querySelector(".pessoa")

button.addEventListener("click", receberMensagemDoBackend)

async function receberMensagemDoBackend() {
    const response = await fetch("http://localhost:3333").then(response => response.json())

    response.map((person) => {
    pessoaDiv.innerHTML += `
        <div>
            <h2>Nome: ${response.name}</h2>
            <h3>Idade: ${response.age} anos</h3>
            <h3>Cpf: ${response.cpf}</h3>
        </div>
    `
    })

    console.log(response)
}