// Aplica o tema antes da primeira pintura, para a página não piscar ao abrir.
// Faz a mesma conta de src/tema/tema.ts (preferência em localStorage "cl_tema": escuro, claro ou auto). Mantenha os dois iguais.
;(function () {
  var tema = 'dark'
  try {
    var preferencia = window.localStorage.getItem('cl_tema')
    var claroNoSistema = !!window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
    if (preferencia === 'claro' || (preferencia === 'auto' && claroNoSistema)) tema = 'light'
  } catch (erro) {
    // armazenamento bloqueado: fica o tema escuro
  }
  document.documentElement.setAttribute('data-theme', tema)
  var meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', tema === 'light' ? '#f3f1ff' : '#05030f')
})()
