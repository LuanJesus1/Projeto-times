const overlay = document.getElementById("overlay");
const abaCompra = document.getElementById("aba-compra");
const nomeEl = document.getElementById("produto-nome");
const precoEl = document.getElementById("produto-preco");
const totalEl = document.getElementById("produto-total");
const qtdEl = document.getElementById("qtd");
const imgEl = document.getElementById("produto-img");
const fecharBtn = document.getElementById("fechar");
const maisBtn = document.getElementById("mais");
const menosBtn = document.getElementById("menos");
const comprarBtn = document.getElementById("comprar");
const mensagemCompra = document.getElementById("mensagem-compra");
let precoAtual = 0;
let qtdAtual = 1;
function abrirCompra(nome, preco, imgSrc) {
    nomeEl.textContent = nome;
    precoEl.textContent = `R$ ${preco.toFixed(2)}`;
    imgEl.src = imgSrc;
    precoAtual = preco;
    qtdAtual = 1;
    qtdEl.textContent = qtdAtual.toString();
    totalEl.textContent = `R$ ${(precoAtual * qtdAtual).toFixed(2)}`;
    overlay.style.display = "block";
    abaCompra.style.display = "block";
    mensagemCompra.style.display = "none"; // sempre reseta a mensagem
}
fecharBtn.addEventListener("click", () => {
    overlay.style.display = "none";
    abaCompra.style.display = "none";
});
overlay.addEventListener("click", () => {
    overlay.style.display = "none";
    abaCompra.style.display = "none";
});
maisBtn.addEventListener("click", () => {
    qtdAtual++;
    qtdEl.textContent = qtdAtual.toString();
    totalEl.textContent = `R$ ${(precoAtual * qtdAtual).toFixed(2)}`;
});
menosBtn.addEventListener("click", () => {
    if (qtdAtual > 1) {
        qtdAtual--;
        qtdEl.textContent = qtdAtual.toString();
        totalEl.textContent = `R$ ${(precoAtual * qtdAtual).toFixed(2)}`;
    }
});
comprarBtn.addEventListener("click", () => {
    mensagemCompra.style.display = "block";
    setTimeout(() => {
        mensagemCompra.style.display = "none";
    }, 3000);
});
document.querySelectorAll("button.compra").forEach(btn => {
    btn.addEventListener("click", e => {
        const target = e.currentTarget;
        const card = target.closest("div");
        if (card && card.querySelector("p")) {
            const nome = card.querySelectorAll("p")[0].innerText;
            const preco = parseFloat(card.querySelectorAll("p")[1].innerText
                .replace("R$", "")
                .replace(",", "."));
            const imgSrc = card.querySelector("img")?.src || "";
            abrirCompra(nome, preco, imgSrc);
        }
    });
});
