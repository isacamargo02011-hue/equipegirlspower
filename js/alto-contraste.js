/* Alto contraste compartilhado entre as páginas. */
(function () {
    'use strict';
    var chave = 'maktub-alto-contraste';
    var pagina = document.documentElement;
    try {
        pagina.classList.toggle('alto-contraste', localStorage.getItem(chave) === 'ativo');
    } catch (erro) { /* Funciona também sem armazenamento. */ }
    document.addEventListener('DOMContentLoaded', function () {
        var botao = document.getElementById('botao-contraste');
        if (!botao) return;
        function atualizar() {
            var ativo = pagina.classList.contains('alto-contraste');
            botao.setAttribute('aria-pressed', String(ativo));
            botao.title = ativo ? 'Desativar alto contraste' : 'Ativar alto contraste';
        }
        atualizar();
        botao.addEventListener('click', function () {
            var ativo = pagina.classList.toggle('alto-contraste');
            atualizar();
            try { localStorage.setItem(chave, ativo ? 'ativo' : 'inativo'); }
            catch (erro) { /* A escolha vale para a página atual. */ }
        });
    });
}());
