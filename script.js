const botaoSim = document.getElementById("sim");
const botaoNao = document.getElementById("nao");

// Faz o botão "Não" fugir
botaoNao.addEventListener("mouseover", () => {
  const largura = window.innerWidth - botaoNao.offsetWidth;
  const altura = window.innerHeight - botaoNao.offsetHeight;
  const x = Math.random() * largura;
  const y = Math.random() * altura;
  botaoNao.style.left = `${x}px`;
  botaoNao.style.top = `${y}px`;
});

// Animação de fade-in quando rolar a página
const elementos = document.querySelectorAll(".fade");

const mostrarElementos = () => {
  const triggerBottom = window.innerHeight * 0.85;

  elementos.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if(top < triggerBottom) {
      el.classList.add("visible");
    }
  });
};

window.addEventListener("scroll", mostrarElementos);
window.addEventListener("load", mostrarElementos);

// Gatinhos caindo quando clicar em "Sim"
botaoSim.addEventListener("click", () => {
  for(let i=0; i<20; i++){
    const gatinho = document.createElement("img");
    gatinho.src = "https://i.postimg.cc/ZK0m6WBr/cute-cat.png"; // link do gatinho
    gatinho.className = "gatinho";
    gatinho.style.left = Math.random() * window.innerWidth + "px";
    gatinho.style.animationDuration = 3 + Math.random() * 3 + "s";
    document.body.appendChild(gatinho);

    setTimeout(() => {
      gatinho.remove();
    }, 6000);
  }
});
