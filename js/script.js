// Função executada quando Gigi aceita o convite
function aceitarConvite() {

    const mensagem = document.getElementById("mensagem");

    mensagem.innerHTML = `
        <h2>Então está combinado! 🍦</h2>

        <p>
            Você acaba de ganhar um sorvete na minha companhia
            e, como bônus, um ursinho de presente no final do nosso passeio! 🧸
        </p>

        <p>Estou ansioso por esse momento!</p>
    `;

}


// Função executada quando Gigi recusa o convite
function recusarConvite() {

    const mensagem = document.getElementById("mensagem");

    mensagem.innerHTML = `
        <h2>Sem problemas! 😊</h2>

        <p>
            Fica o convite para uma próxima oportunidade!
        </p>
    `;

}