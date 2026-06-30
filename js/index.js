AudioManager.tocar('Before_the_Long_Road');
document.getElementById('btn-jogar').addEventListener('click', () => {
  Estado.reset();
  Estado.init();
  navegarPara('telas/mapa.html');
});
