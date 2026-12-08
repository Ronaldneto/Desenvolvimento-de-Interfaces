const botao = document.querySelector('#calcular');
const resultado = document.querySelector('#resultado');

botao.addEventListener('click', function () {
  const campo1 = document.querySelector('#nota1').value;
  const campo2 = document.querySelector('#nota2').value;
  const campo3 = document.querySelector('#nota3').value;

  // Não aceita campo vazio
  if (campo1 === '' || campo2 === '' || campo3 === '') {
    resultado.textContent = 'Preencha as três notas.';
    return;
  }

  const nota1 = Number(campo1);
  const nota2 = Number(campo2);
  const nota3 = Number(campo3);

  // Só aceita notas de 0 a 10
  if (nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10 || nota3 < 0 || nota3 > 10) {
    resultado.textContent = 'As notas devem ser de 0 a 10.';
    return;
  }

  const media = (nota1 + nota2 + nota3) / 3;
  resultado.textContent = 'Sua média é: ' + media.toFixed(2);
});
