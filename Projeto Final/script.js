
const busca = document.querySelector('#busca');
const contagem = document.querySelector('#contagem');
const cartoes = document.querySelectorAll('.cartao');
const botaoTema = document.querySelector('#tema');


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


busca.addEventListener('input', filtrarProjetos);
botaoTema.addEventListener('click', alternarTema);
