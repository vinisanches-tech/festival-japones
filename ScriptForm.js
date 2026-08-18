// ao clicar no botão Garantir ingresso, aparecer o formulário

const botao = document.getElementById("btnGarantir");
const formulario = document.getElementById("caixaIngresso");

botao.addEventListener("click", () => {
    formulario.classList.toggle("ativo");
});

//configuração campo nome

const campoNome = document.querySelector("#name");

campoNome.addEventListener("input", function () {

    // Remove tudo que não for letra ou espaço
    campoNome.value = campoNome.value.replace( /[^a-zA-ZÀ-ÿ\s]/g, "");
});

// configuração do campo CPF

const campoCpf = document.querySelector("#cpf");

campoCpf.addEventListener("keypress", () => {

    let tamanhoCampo = campoCpf.value.length;

    //inserir "." e "-"
    if(tamanhoCampo == 3 || tamanhoCampo == 7) {
        campoCpf.value += ".";
    } else if (tamanhoCampo == 11) {
        campoCpf.value += "-";
    }
})

//configuração da validação da checkbox do ingresso

const checkboxes = document.querySelectorAll('input[type = "checkbox"]');
const firstCheckbox = checkboxes[0];

document.querySelector("#ingresso").addEventListener("submit", function (e) {
    e.preventDefault()

    const checkedCheckboxes = document.querySelectorAll('input[type = "checkbox"]:checked');
    const checkedValues = Array.from(checkedCheckboxes).map(chk => chk.value);
    console.log(checkedValues);

    if (!checkedCheckboxes.length) { //verifica checkboxs selecionadas
        e.preventDefault();

        const firstCheckbox = document.querySelector('input[type = "checkbox"]');
        firstCheckbox.setCustomValidity("Selecione ao menos uma data");

    } else {
        firstCheckbox.setCustomValidity("");

         alert(`Selecionado: ${checkedValues.join(", ")}`);
            window.location.href = "index.html"; // reinicia página
    }

    firstCheckbox.reportValidity(); //confirma se algo está selecionado
})

checkboxes.forEach(function (checkbox) { //validador
    checkbox.addEventListener("change", function (e) {

        if (checkbox.checked) {
            firstCheckbox.setCustomValidity("");
        }
    })
})

// configuração da "quantidade" e "valor" do formulário

const quantidade = document.querySelector(".quantidade");
const valor = document.querySelector(".valor");

function atualizarValor() {

    const selected = document.querySelectorAll('input[type="checkbox"]:checked');

    const qtd = selected.length;
    const preco = 35;
    const total = qtd * preco;

    quantidade.textContent = `Quantidade: ${qtd}`;
    valor.textContent = `Valor: RS ${total},00`;

    //executar sempre que uma checkbox for marcada

    checkboxes.forEach(function (checkbox) {
        checkbox.addEventListener("change", atualizarValor);
    });

}

atualizarValor();

