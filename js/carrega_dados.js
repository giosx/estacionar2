document.addEventListener("DOMContentLoaded", () => {
  const tabela = document.querySelector(".car-table tbody");

  // Limpa o conteúdo da tabela antes de carregar os dados
  tabela.innerHTML = "";

  // Faz a requisição do arquivo JSON
  fetch("../dados.json")
    .then(response => {
      if (!response.ok) {
        throw new Error("Erro ao carregar o arquivo JSON");
      }
      return response.json();
    })
    .then(dados => {
      dados.forEach(carro => {
        const linha = document.createElement("tr");

        linha.innerHTML = `
          <td><img src="${carro.imagem}" alt="carro"></td>
          <td>${carro.placa}</td>
          <td>${carro.modelo}</td>
          <td>${carro.status}</td>
          <td>
            <button class="btn alterar" onclick="abrirPopup(this)">Alterar</button>
            <button class="btn finalizar" onclick="fecharPopup()">Finalizar</button>
          </td>
        `;

        tabela.appendChild(linha);
      });
    })
    .catch(error => {
      console.error("Erro ao carregar os dados:", error);
      tabela.innerHTML = `<tr><td colspan="5">Erro ao carregar os dados.</td></tr>`;
    });
});
