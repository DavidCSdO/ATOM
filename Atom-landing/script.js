// Scroll suave
document.querySelectorAll('a[https://wa.me/5524992928110?text=Olá,%20quero%20automatizar%20meu%20negócio]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
  });
});

// Futuro: integração com WhatsApp