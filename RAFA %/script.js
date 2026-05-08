// TOCAR MÚSICA NO PRIMEIRO CLIQUE

window.addEventListener('click', () => {

  const musica = document.getElementById('musica');

  musica.play().catch(() => {});

}, { once:true });


// BOTÃO HERO

function scrollToMessage(){

  document.getElementById('mensagem').scrollIntoView({
    behavior:'smooth'
  });

}