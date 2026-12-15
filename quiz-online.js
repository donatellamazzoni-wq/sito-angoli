import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {
  getAuth,
  signInAnonymously
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import {
  collection,
  doc,
  getDoc,
  getFirestore,
  onSnapshot,
  setDoc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";
import { domandeQuiz } from "./quiz-data.js";

const app = initializeApp(firebaseConfig, "quiz-player");
const auth = getAuth(app);
const db = getFirestore(app);

export async function uniscitiAllaPartita(pin, nome) {
  const authResult = auth.currentUser && auth.currentUser.isAnonymous
    ? { user: auth.currentUser }
    : await signInAnonymously(auth);
  const user = authResult.user;
  const gameRef = doc(db, "games", pin);
  const gameSnapshot = await getDoc(gameRef);

  if (!gameSnapshot.exists()) {
    throw new Error("PIN non trovato. Ricontrollalo con il docente.");
  }

  const initialGame = gameSnapshot.data();
  if (!["waiting", "playing", "finished"].includes(initialGame.status)) {
    throw new Error("Questa partita non è disponibile.");
  }

  const playerRef = doc(db, "games", pin, "players", user.uid);
  const playerSnapshot = await getDoc(playerRef);
  if (!playerSnapshot.exists()) {
    if (initialGame.status !== "waiting") {
      throw new Error("La partita è già iniziata e non puoi più unirti.");
    }
    await setDoc(playerRef, { name });
  }

  document.getElementById("scelta-modalita").hidden = true;
  document.getElementById("schermata-live").hidden = false;
  document.getElementById("stato-live").textContent =
    "Sei nella partita con PIN " + pin + ". In attesa del docente…";

  let ultimoIndice = -1;
  let rispostaInviata = false;
  onSnapshot(gameRef, async (snapshot) => {
    if (!snapshot.exists()) {
      document.getElementById("stato-live").textContent = "La partita non è più disponibile.";
      return;
    }

    const game = snapshot.data();
    const stato = document.getElementById("stato-live");
    const progresso = document.getElementById("progresso-live");
    const domandaElement = document.getElementById("domanda-live");
    const opzioniElement = document.getElementById("opzioni-live");

    if (game.status === "waiting") {
      stato.textContent = "Sei nella partita con PIN " + pin + ". In attesa del docente…";
      progresso.textContent = "";
      domandaElement.textContent = "";
      opzioniElement.replaceChildren();
      return;
    }

    if (game.status === "finished") {
      stato.textContent = "Partita terminata. Il docente può vedere i punteggi.";
      progresso.textContent = "";
      domandaElement.textContent = "";
      opzioniElement.replaceChildren();
      return;
    }

    if (game.status !== "playing" || !Number.isInteger(game.questionIndex)) {
      stato.textContent = "La partita è in pausa.";
      return;
    }

    const indice = game.questionIndex;
    const domanda = game.questions[indice];
    if (!domanda) {
      stato.textContent = "La domanda non è disponibile.";
      return;
    }

    stato.textContent = "Scegli una risposta. Puoi rispondere una sola volta.";
    progresso.textContent = "Domanda " + (indice + 1) + " di " + game.questions.length;
    domandaElement.textContent = domanda.testo;

    if (indice !== ultimoIndice) {
      ultimoIndice = indice;
      rispostaInviata = false;
      opzioniElement.replaceChildren();

      const answerRef = doc(db, "games", pin, "answers", user.uid + "_q" + indice);

      domanda.opzioni.forEach((testoOpzione, scelta) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "quiz-option";
        button.textContent = testoOpzione;
        button.disabled = rispostaInviata;
        button.addEventListener("click", async () => {
          if (rispostaInviata) return;
          rispostaInviata = true;
          button.disabled = true;
          opzioniElement.querySelectorAll("button").forEach((item) => { item.disabled = true; });
          try {
            await setDoc(answerRef, {
              playerId: user.uid,
              questionIndex: indice,
              choiceIndex: scelta,
              isCorrect: scelta === domandeQuiz[indice].corretta
            });
            stato.textContent = "Risposta registrata. Attendi la domanda successiva.";
          } catch (error) {
            if (error.code === "permission-denied") {
              stato.textContent =
                "Firestore ha rifiutato la risposta: potresti aver già risposto, il turno potrebbe essere terminato oppure le nuove regole non sono ancora pubblicate. " +
                error.message;
            } else {
              rispostaInviata = false;
              opzioniElement.querySelectorAll("button").forEach((item) => { item.disabled = false; });
              stato.textContent = "Risposta non registrata: " + error.message;
            }
          }
        });
        opzioniElement.append(button);
      });
    }
  }, (error) => {
    document.getElementById("stato-live").textContent =
      "Connessione alla partita interrotta: " + error.message;
  });
}
