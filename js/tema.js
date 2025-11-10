document.addEventListener("DOMContentLoaded", () => {
  const btnTema = document.getElementById("btn-tema");
  const temaSalvo = localStorage.getItem("tema") || "escuro";

  // Aplica o tema salvo
  aplicarTema(temaSalvo);

  // Ao clicar no botão, alterna o tema
  btnTema.addEventListener("click", () => {
    const novoTema = document.body.dataset.tema === "escuro" ? "claro" : "escuro";
    aplicarTema(novoTema);
    localStorage.setItem("tema", novoTema);
  });
});

function aplicarTema(tema) {
  const linkTema = document.getElementById("link-tema");
  linkTema.href = tema === "claro" ? "css/tema-claro.css" : "css/tema-escuro.css";
  document.body.dataset.tema = tema;
}
