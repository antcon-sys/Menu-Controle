const btnPlacar = document.querySelector('.btn-placar');
const btnInformacoes = document.querySelector('.btn-informacoes');
const btnPenalidades = document.querySelector('.btn-penalidades');
const btnLimpar = document.querySelector('.btn-limpar');
const janelasMenu = document.querySelector('.janelas-menu'); 

function limparJanelas() {
    janelasMenu.style.display = 'none';
    janelasMenu.innerHTML = '';
    // Envia o comando de limpar para o overlay
    //localStorage.setItem('comandoOverlay', 'limpar');
}

function ShowPlacar() {
    janelasMenu.style.display = 'block';
    janelasMenu.innerHTML = `<iframe src="https://antcon-sys.github.io/Placar-OP" title="Placar" width="98%" height="600px"></iframe>`;
    // Envia o link para o overlay
    //localStorage.setItem('comandoOverlay', 'https://antcon-sys.github.io/Placar-OP/overlay.html');
}

function ShowInformacoes() {
    janelasMenu.style.display = 'block';
    janelasMenu.innerHTML = `<iframe src="https://antcon-sys.github.io/Placar-OP/informes.html" title="Informações" width="98%" height="600px"></iframe>`;
    // Envia o link para o overlay
    //localStorage.setItem('comandoOverlay', 'https://antcon-sys.github.io/Placar-OP/overinformes.html');
}

function ShowPenalidades() {
    janelasMenu.style.display = 'block';
    janelasMenu.innerHTML = `<iframe src="https://antcon-sys.github.io/Penaltis" title="Penalidades" width="98%" height="600px"></iframe>`;
    // Envia o link para o overlay
    //localStorage.setItem('comandoOverlay', 'https://antcon-sys.github.io/Penaltis/overl.html');
}

// Event Listeners
btnPlacar.addEventListener('click', ShowPlacar);
btnInformacoes.addEventListener('click', ShowInformacoes);
btnPenalidades.addEventListener('click', ShowPenalidades);
btnLimpar.addEventListener('click', limparJanelas);






/*import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

// IMPORTA AS CREDENCIAIS DO ARQUIVO SEPARADO
//import { firebaseConfig } from "./firebase-config.js"

const firebaseConfig = {
            apiKey: "AIzaSyCHKTA-mgIuWcVypfDkGrNhxtsynrUtq1Y",
            authDomain: "placar-live-53cc0.firebaseapp.com",
            projectId: "placar-live-53cc0",
            databaseURL: "https://placar-live-53cc0-default-rtdb.firebaseio.com",
            storageBucket: "placar-live-53cc0.firebasestorage.app",
            messagingSenderId: "291622264576",
            appId: "1:291622264576:web:1ca81d1333e4b0cb7b1de5",
            measurementId: "G-ZJPHJ42ECV"
        }
// Inicializa o Firebase usando a configuração importada
const app = initializeApp(firebaseConfig)
const db = getDatabase(app)

// Seleção dos elementos do DOM
const btnPlacar = document.querySelector('.btn-placar')
const btnInformacoes = document.querySelector('.btn-informacoes')
const btnPenalidades = document.querySelector('.btn-penalidades')
const btnLimpar = document.querySelector('.btn-limpar')
const janelasMenu = document.querySelector('.janelas-menu')

// Função para atualizar o banco de dados do Firebase
function atualizarOverlayNoFirebase(urlOuComando) {
    set(ref(db, 'overlay/atual'), urlOuComando);
}

function ShowPlacar() {
    janelasMenu.style.display = 'block';
    janelasMenu.innerHTML = `<iframe src="https://antcon-sys.github.io/Placar-OP" width="98%" height="600px"></iframe>`;
    atualizarOverlayNoFirebase('https://antcon-sys.github.io/Placar-OP/overlay.html')
}

function ShowInformacoes() {
    janelasMenu.style.display = 'block';
    janelasMenu.innerHTML = `<iframe src="https://antcon-sys.github.io/Placar-OP/informes" width="98%" height="600px"></iframe>`;
    atualizarOverlayNoFirebase('https://antcon-sys.github.io/Placar-OP/overinformes.html')
}

function ShowPenalidades() {
    janelasMenu.style.display = 'block';
    janelasMenu.innerHTML = `<iframe src="https://antcon-sys.github.io/Penaltis" width="98%" height="600px"></iframe>`;
    atualizarOverlayNoFirebase('https://antcon-sys.github.io/Penaltis/overl.html')
}

function limparJanelas() {
    janelasMenu.style.display = 'none';
    janelasMenu.innerHTML = '';
    atualizarOverlayNoFirebase('limpar')
}

// Event Listeners
btnPlacar.addEventListener('click', ShowPlacar)
btnInformacoes.addEventListener('click', ShowInformacoes)
btnPenalidades.addEventListener('click', ShowPenalidades)
btnLimpar.addEventListener('click', limparJanelas)
*/