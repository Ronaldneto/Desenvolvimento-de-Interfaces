// Pega os elementos da página (DOM)
const busca = document.querySelector('#busca');
const contagem = document.querySelector('#contagem');
const cartoes = document.querySelectorAll('.cartao');
const botaoTema = document.querySelector('#tema');

// Mostra só os cartões que contêm o texto buscado
function filtrarProjetos() {
  const termo = busca.value.toLowerCase();
  let total = 0;

  cartoes.forEach(function (cartao) {
    const achou = cartao.textContent.toLowerCase().includes(termo);
    cartao.hidden = !achou;
    if (achou) {
      total++;
    }
  });

  contagem.textContent = 'Projetos encontrados: ' + total;
}

// Liga e desliga o modo escuro
function alternarTema() {
  document.body.classList.toggle('escuro');

  if (document.body.classList.contains('escuro')) {
    botaoTema.textContent = 'Modo claro';
  } else {
    botaoTema.textContent = 'Modo escuro';
  }
}

// Eventos
busca.addEventListener('input', filtrarProjetos);
botaoTema.addEventListener('click', alternarTema);
