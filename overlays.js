/*const janelasOverlays = document.querySelector('.janelas-overlays');

// Função que escuta as alterações feitas pelo Index
window.addEventListener('storage', (evento) => {
    // Verifica se a mudança foi na chave correta
    if (evento.key === 'comandoOverlay') {
        const valor = evento.newValue;

        if (valor === 'limpar' || !valor) {
            janelasOverlays.style.display = 'none';
            janelasOverlays.innerHTML = '';
        } else {
            janelasOverlays.style.display = 'block';
            janelasOverlays.innerHTML = `<iframe src="${valor}" width="100%" height="1080px" style="display: block; border: none;"></iframe>`;
        }
    }
});
*/
/*
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js"
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js"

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

// Inicializa o Firebase
        const app = initializeApp(firebaseConfig)
        const db = getDatabase(app)
        
        const janelasOverlays = document.querySelector('.janelas-overlays')

        // Escuta o banco de dados em tempo real
        const urlAtualRef = ref(db, 'overlay/atual')
        
        onValue(urlAtualRef, (snapshot) => {
            const valor = snapshot.val();
            console.log("Dado recebido do Firebase:", valor); // Isso vai te mostrar no console se o dado chegou

            if (valor === 'limpar' || !valor) {
                janelasOverlays.style.display = 'none';
                janelasOverlays.innerHTML = '';
                
            } else {
                janelasOverlays.style.display = 'block';
                // Coloca o iframe dentro da div
                janelasOverlays.innerHTML = `<iframe src="${valor}"></iframe>`;
            }
        })*/