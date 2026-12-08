(function () {
  // Marca que o JS está ativo (o menu recolhível só existe com JS)
  document.documentElement.classList.add('js');

  const btn = document.querySelector('.menu-toggle');
  const nav = document.getElementById('menu');

  function setMenu(aberto) {
    nav.classList.toggle('is-open', aberto);
    btn.setAttribute('aria-expanded', String(aberto));
    btn.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  }
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setMenu(false); btn.focus(); }
  });

  // Destaca no menu a seção que está na tela
  const links = [...nav.querySelectorAll('a')];
  // Só na página inicial (nas demais, o link atual já vem marcado no HTML)
  if ('IntersectionObserver' in window && document.getElementById('projetos')) {
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.removeAttribute('aria-current'));
        const ativo = links.find((a) => a.hash === '#' + en.target.id);
        if (ativo) ativo.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach((s) => obs.observe(s));
  }

  // Botões "Ler o artigo" da home -> página de artigos.
  // Garante o link mesmo que o index.html ainda esteja com href="#" (ordem dos cartões: SOEA, CoBICET, Jornada).
  const destinos = ['artigo-soea', 'artigo-cobicet', 'artigo-jornada'];
  document.querySelectorAll('#artigos .artigo a.btn').forEach((a, i) => {
    if (destinos[i]) a.setAttribute('href', 'artigos.html#' + destinos[i]);
  });

  // Ano atual no rodapé
  document.getElementById('ano').textContent = new Date().getFullYear();
})();
