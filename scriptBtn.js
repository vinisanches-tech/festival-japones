// ao clicar no botão Garantir ingresso, aparecer o formulário

const botao = document.getElementById("btnGarantir");
const formulario = document.getElementById("caixaIngresso");

botao.addEventListener("click", () => {
    formulario.classList.toggle("ativo");
});