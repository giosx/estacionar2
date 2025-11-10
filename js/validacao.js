// Seleciona o formulário
const form = document.getElementById("form-sac");

// Executa ao enviar
form.addEventListener("submit", function (e) {
  e.preventDefault(); // impede envio até validar

  const email = document.getElementById("id_email").value.trim();
  const cpf = document.getElementById("id_cpf").value.trim();

  // Regex para e-mail: nome.sobrenome@provedor.com
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
  const formatoCertoEmail = /^[a-z]+\.[a-z]+@[a-z]+\.[a-z]+$/i;

  // Regex para CPF: 999.999.999-99
  const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;

  // Validação de e-mail
  if (!formatoCertoEmail.test(email)) {
    alert("Por favor, insira o e-mail no formato joao.silva@net.com");
    return;
  }

  // Validação de CPF
  if (!cpfRegex.test(cpf)) {
    alert("Por favor, insira o CPF no formato 999.999.999-99");
    return;
  }

  // Se tudo estiver certo
  alert("Formulário enviado com sucesso!");
  form.reset();
});
