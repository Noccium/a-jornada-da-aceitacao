AudioManager.tocar('Before_the_Long_Road');
const hp = Estado.getHp();
const hpEl = document.getElementById('hp-final-valor');
hpEl.textContent = hp;

if (hp > 60)      hpEl.style.color = 'var(--cor-sucesso-claro)';
else if (hp > 30) hpEl.style.color = 'var(--cor-aviso)';
else              hpEl.style.color = 'var(--cor-erro-claro)';

document.getElementById('btn-inicio').addEventListener('click', () => {
  Estado.reset();
  navegarPara('../index.html');
});
