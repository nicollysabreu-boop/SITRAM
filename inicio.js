const form = document.getElementById('auth');
const aviso = document.getElementById('erro');
form.addEventListener('submit', event => event.preventDefault());
if (location.protocol === 'file:') {
    aviso.textContent = 'Abra o SITRAM pelo link HTTPS do GitHub Pages. O arquivo local não permite carregar os módulos.';
} else {
    import('./script.js').catch(() => {
        aviso.textContent = 'Não foi possível carregar o sistema. Confira a conexão de internet e os arquivos publicados.';
    });
}
