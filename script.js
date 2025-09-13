// Menu mobile toggle submenu
document.querySelectorAll('.menu > li > a').forEach(item => {
  item.addEventListener('click', e => {
    const submenu = item.nextElementSibling;
    if(submenu && submenu.classList.contains('submenu')) {
      e.preventDefault();
      submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
    }
  });
});

// Botão Adicionar ao Carrinho
document.querySelectorAll('.add-cart').forEach(botao => {
  botao.addEventListener('click', () => {
    alert('Adicionado com sucesso!');
  });
});

// Formulário de contato
document.getElementById('form-contato').addEventListener('submit', function(e){
  e.preventDefault(); // Evita envio real
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  if(!nome || !email || !telefone || !mensagem){
    alert('Por favor, preencha todos os campos.');
    return;
  }

  // Verifica formato básico de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailRegex.test(email)){
    alert('Por favor, insira um e-mail válido.');
    return;
  }

  alert('Mensagem enviada com sucesso!');
  this.reset(); // Limpa o formulário
});
