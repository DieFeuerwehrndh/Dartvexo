const spielkarten = document.querySelectorAll(".spielkarte");

const infoTitel = document.getElementById("infoTitel");
const infoText = document.getElementById("infoText");

const tictactoeBereich = document.getElementById("tictactoeBereich");
const spielbereich = document.querySelector(".spielbereich");
const begruessung = document.querySelector(".begruesung");
const x01Bereich = document.getElementById("x01Bereich");
const infoKarte = document.querySelector(
    "main > .info-karte:not(.spielbereich-neu)"
);
const checkoutBereich = document.getElementById("checkoutBereich");
const cricketBereich = document.getElementById("cricketBereich");
const aroundclockBereich = document.getElementById("aroundclockBereich");
const zieltrainerBereich = document.getElementById("zieltrainerBereich");
const trainingAnsicht = document.getElementById("trainingAnsicht");

// Verfügbare Spielmodi
const spielModi = {
    tictactoe: {
        titel: "Dart Tic-Tac-Toe",
        text: "Spiele auf einem 3×3-Feld mit Dart-Aufgaben, zwei Spielern oder gegen den Bot."
    },
    x01: {
        titel: "501 / X01",
        text: "Spiele klassische X01-Spiele gegen Freunde, den Bot oder trainiere allein."
    },
    checkout: {
        titel: "Checkout-Training",
        text: "Übe deine Auscheckwege und verbessere deine Trefferquote."
    },
    cricket: {
        titel: "Dart-Cricket",
        text: "Schließe die Zahlen 15 bis 20 und Bull – allein gegen den Bot oder zu zweit."
    },
    aroundclock: {
        titel: "Around the Clock",
        text: "Trainiere die Zahlen 1 bis 20 und anschließend Bull."
    },
    doppeltrainer: {
        titel: "Doppeltrainer",
        text: "Trainiere zufällige Doppelfelder."
    },
    tripletrainer: {
        titel: "Tripletrainer",
        text: "Trainiere zufällige Triplefelder."
    }
};

// Alle Spielbereiche schließen
function alleSpielbereicheSchliessen() {
    if (tictactoeBereich) tictactoeBereich.hidden = true;
    if (x01Bereich) x01Bereich.hidden = true;
    if (checkoutBereich) checkoutBereich.hidden = true;
    if (cricketBereich) cricketBereich.hidden = true;
    if (aroundclockBereich) aroundclockBereich.hidden = true;
    if (zieltrainerBereich) zieltrainerBereich.hidden = true;
}

// Zurück zur Startseite
function showStartseite() {
    alleSpielbereicheSchliessen();

    if (begruessung) begruessung.hidden = false;
    if (trainingAnsicht) trainingAnsicht.hidden = true;
    if (spielbereich) spielbereich.hidden = true;
    if (infoKarte) infoKarte.hidden = true;

    spielkarten.forEach(function (karte) {
        karte.setAttribute("aria-pressed", "false");
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Spiele-Auswahl anzeigen
function showSpiele() {
    alleSpielbereicheSchliessen();

    if (begruessung) begruessung.hidden = true;
    if (trainingAnsicht) trainingAnsicht.hidden = true;
    if (spielbereich) spielbereich.hidden = false;
    if (infoKarte) infoKarte.hidden = true;

    spielkarten.forEach(function (karte) {
        karte.setAttribute("aria-pressed", "false");
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Trainingsauswahl anzeigen
function showTraining() {
    alleSpielbereicheSchliessen();
    if (begruessung) begruessung.hidden = true;
    if (spielbereich) spielbereich.hidden = true;
    if (trainingAnsicht) trainingAnsicht.hidden = false;
    if (infoKarte) infoKarte.hidden = true;
    spielkarten.forEach(karte => karte.setAttribute("aria-pressed", "false"));
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Einstellungen anzeigen
function showEinstellungen() {
    alleSpielbereicheSchliessen();

    if (begruessung) begruessung.hidden = true;
    if (spielbereich) spielbereich.hidden = true;
    if (infoKarte) infoKarte.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Spielbereiche kehren zur Spiele-Auswahl zurück.
function showMenu() {
    showSpiele();
}

// Startseiten-Navigation
const spieleOeffnenButton = document.getElementById("spieleOeffnen");
const einstellungenOeffnenButton = document.getElementById("einstellungenOeffnen");
const trainingOeffnenButton = document.getElementById("trainingOeffnen");
const trainingZurStartseiteButton = document.getElementById("trainingZurStartseite");
const spieleZurStartseiteButton = document.getElementById("spieleZurStartseite");
const einstellungenZurStartseiteButton = document.getElementById("einstellungenZurStartseite");

if (spieleOeffnenButton) {
    spieleOeffnenButton.addEventListener("click", showSpiele);
}

if (einstellungenOeffnenButton) {
    einstellungenOeffnenButton.addEventListener("click", showEinstellungen);
}
if (trainingOeffnenButton) trainingOeffnenButton.addEventListener("click", showTraining);
if (trainingZurStartseiteButton) trainingZurStartseiteButton.addEventListener("click", showStartseite);

if (spieleZurStartseiteButton) {
    spieleZurStartseiteButton.addEventListener("click", showStartseite);
}

if (einstellungenZurStartseiteButton) {
    einstellungenZurStartseiteButton.addEventListener("click", showStartseite);
}


async function openGame(modus) {
    const daten = spielModi[modus];

    if (!daten) return;

    // Patreon- oder Vereins-/Admin-Sitzung aus dem lokalen Speicher holen.
    // Beide Zugangsarten werden serverseitig über denselben Status-Endpunkt geprüft.
    const zugangsSitzungen = [
        {
            key: "dartvexo_patreon_session",
            name: "Patreon"
        },
        {
            key: "dartvexo_club_session",
            name: "Vereins-/Admin-Code"
        }
    ];

    const vorhandeneSitzungen = zugangsSitzungen
        .map(sitzung => ({
            ...sitzung,
            token: localStorage.getItem(sitzung.key)
        }))
        .filter(sitzung => sitzung.token);

    if (vorhandeneSitzungen.length === 0) {
        alert("🔒 Bitte verbinde deinen Patreon-Account oder aktiviere zuerst deinen Vereins-/Admin-Code in den Einstellungen.");
        return;
    }

    // Mindestens eine gültige Sitzung muss vom Worker bestätigt werden.
    let zugangErlaubt = false;

    try {
        for (const sitzung of vorhandeneSitzungen) {
            const antwort = await fetch(
                ACCESS_API + "/api/auth/status",
                {
                    headers: {
                        "Authorization": "Bearer " + sitzung.token
                    }
                }
            );

            const pruefung = await antwort.json();

            if (
                antwort.ok &&
                pruefung.authenticated &&
                pruefung.hasAccess
            ) {
                zugangErlaubt = true;
                break;
            }

            // Nur die ungültige Sitzung entfernen; andere Zugänge bleiben erhalten.
            localStorage.removeItem(sitzung.key);
        }

        if (!zugangErlaubt) {
            alert("🔒 Dein Patreon- oder Vereins-/Admin-Zugang ist nicht gültig. Bitte verbinde deinen Account erneut oder aktiviere den Code in den Einstellungen.");
            return;
        }

    } catch (fehler) {
        console.error("Zugangsprüfung fehlgeschlagen:", fehler);
        alert("⚠️ Dein Zugang konnte gerade nicht beim Server geprüft werden. Bitte versuche es erneut.");
        return;
    }

    // Erst nach erfolgreicher Prüfung das Spiel öffnen
    alleSpielbereicheSchliessen();

    if (spielbereich) spielbereich.hidden = true;
    if (trainingAnsicht) trainingAnsicht.hidden = true;
    if (begruessung) begruessung.hidden = true;
    if (infoKarte) infoKarte.hidden = true;

    const ziel = {
        tictactoe: tictactoeBereich,
        x01: x01Bereich,
        checkout: checkoutBereich,
        cricket: cricketBereich,
        aroundclock: aroundclockBereich,
        doppeltrainer: zieltrainerBereich,
        tripletrainer: zieltrainerBereich
    }[modus];

    if (ziel) {
        ziel.hidden = false;
    }
    if (modus === "doppeltrainer" || modus === "tripletrainer") {
        zieltrainerStarten(modus);
    }

    if (infoTitel) infoTitel.textContent = daten.titel;
    if (infoText) infoText.textContent = daten.text;

    spielkarten.forEach(function (karte) {
        karte.setAttribute(
            "aria-pressed",
            karte.dataset.mode === modus ? "true" : "false"
        );
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Spielmodus-Auswahlbuttons
spielkarten.forEach(function (karte) {
    karte.addEventListener("click", function () {
        openGame(karte.dataset.mode);
    });
});

// Menübuttons in allen Spielmodi
[
    "zurueckStart",
    "x01Zurueck",
    "checkoutZurueck",
    "cricketZurueck",
    "aroundclockZurueck",
    "zieltrainerZurueck"
].forEach(function (id) {
    const taste = document.getElementById(id);

    if (taste) {
        taste.textContent = ["checkoutZurueck", "aroundclockZurueck", "zieltrainerZurueck"].includes(id) ? "☰ Trainingsmenü" : "☰ Menü";
        taste.addEventListener("click", function () {
            if (["checkoutZurueck", "aroundclockZurueck", "zieltrainerZurueck"].includes(id)) showTraining();
            else showMenu();
        });
    }
});

const ticTacToeFeld = document.getElementById("ticTacToeFeld");
const spielerAnzeige = document.getElementById("spielerAnzeige");
const spielMeldung = document.getElementById("spielMeldung");
const spielmodusAuswahl = document.getElementById("spielmodus");
const variantenwahl = document.getElementById("variantenwahl");

let aktuellerSpieler = "X";
let spielBeendet = false;
let botDenkt = false;
let feldWerte = Array(9).fill("");
let aufgaben = [];
let gewinnFelder = [];

const aufgabenPool = [
    { name: "63+", text: "Erziele mit maximal 3 Darts mehr als 63 Punkte." },
    { name: "Doppel 17", text: "Triff mindestens einmal D17." },
    { name: "Doppel 18", text: "Triff mindestens einmal D18." },
    { name: "Doppel 19", text: "Triff mindestens einmal D19." },
    { name: "Doppel 20", text: "Triff mindestens einmal D20." },
    { name: "Triple 20", text: "Triff mindestens einmal T20." },
    { name: "Triple 19", text: "Triff mindestens einmal T19." },
    { name: "Triple 18", text: "Triff mindestens einmal T18." },
    { name: "Bull", text: "Triff das äußere Bull (25)." },
    { name: "Bullseye", text: "Triff das innere Bull (50)." },
    { name: "High Score", text: "Erziele mindestens 100 Punkte mit 3 Darts." },
    { name: "Punktzahl 60+", text: "Erziele mindestens 60 Punkte mit 3 Darts." },
    { name: "Punktzahl 80+", text: "Erziele mindestens 80 Punkte mit 3 Darts." },
    { name: "Drei Singles", text: "Triff drei unterschiedliche einfache Zahlen." },
    { name: "Drei Doubles", text: "Triff zwei unterschiedliche Doppelfelder." },
    { name: "Zahlenfolge", text: "Triff drei aufeinanderfolgende Zahlen." },
    { name: "Gerade Zahl", text: "Erziele eine gerade Gesamtpunktzahl." },
    { name: "Ungerade Zahl", text: "Erziele eine ungerade Gesamtpunktzahl." },
    { name: "Drei gleiche", text: "Triff dreimal dasselbe Zahlenfeld." },
    { name: "T20 oder T19", text: "Triff T20 oder T19." },
    { name: "Doppel-Treffer", text: "Triff zwei verschiedene Doppelfelder." },
    { name: "Niedrige Zahlen", text: "Triff drei verschiedene Zahlen von 1 bis 10." },
    { name: "Hohe Zahlen", text: "Triff drei verschiedene Zahlen von 15 bis 20." },
    { name: "Summe 40+", text: "Erziele mindestens 40 Punkte mit 3 Darts." },
    { name: "Summe 50+", text: "Erziele mindestens 50 Punkte mit 3 Darts." },
    { name: "Summe 70+", text: "Erziele mindestens 70 Punkte mit 3 Darts." },
    { name: "T18", text: "Triff mindestens einmal T18." },
    { name: "T17", text: "Triff mindestens einmal T17." },
    { name: "T16", text: "Triff mindestens einmal T16." },
    { name: "D16", text: "Triff mindestens einmal D16." },
    { name: "D15", text: "Triff mindestens einmal D15." },
    { name: "D12", text: "Triff mindestens einmal D12." },
    { name: "D10", text: "Triff mindestens einmal D10." },
    { name: "D8", text: "Triff mindestens einmal D8." },
    { name: "D4", text: "Triff mindestens einmal D4." },
    { name: "S20", text: "Triff mindestens einmal die einfache 20." },
    { name: "S19", text: "Triff mindestens einmal die einfache 19." },
    { name: "S18", text: "Triff mindestens einmal die einfache 18." },
    { name: "S17", text: "Triff mindestens einmal die einfache 17." },
    { name: "S16", text: "Triff mindestens einmal die einfache 16." },
    { name: "Zwei Triples", text: "Triff zwei verschiedene Triplefelder." },
    { name: "Triple 15+", text: "Triff ein Triple von 15 bis 20." },
    { name: "Doppel 1–10", text: "Triff ein Doppelfeld von D1 bis D10." },
    { name: "Zwei Singles", text: "Triff zwei unterschiedliche einfache Zahlen." },
    { name: "Summe unter 30", text: "Erziele weniger als 30 Punkte mit 3 Darts." },
    { name: "Summe 41+", text: "Erziele mindestens 41 Punkte mit 3 Darts." },
    { name: "Wechsel", text: "Triff eine gerade und eine ungerade Zahl." },
    { name: "Zwei hohe Treffer", text: "Triff zweimal eine Zahl von 18 bis 20." },
    { name: "Doppel 11", text: "Triff mindestens einmal D11." },
    { name: "Doppel 13", text: "Triff mindestens einmal D13." },
    { name: "Doppel 14", text: "Triff mindestens einmal D14." }
];

function aufgabenMischen() {
    const pool = [...aufgabenPool];

    for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    aufgaben = pool.slice(0, 9);
}

function gewinnerPruefen() {
    const kombinationen = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    gewinnFelder = [];

    for (const [a, b, c] of kombinationen) {
        if (
            feldWerte[a] !== "" &&
            feldWerte[a] === feldWerte[b] &&
            feldWerte[a] === feldWerte[c]
        ) {
            gewinnFelder = [a, b, c];
            return feldWerte[a];
        }
    }

    return null;
}


function spielAbschliessen(gewinner) {
    spielBeendet = true;

    if (gewinner) {
        if (spielmodusAuswahl.value === "bot") {
            spielerAnzeige.textContent =
                gewinner === "X" ? "Du gewinnst!" : "Der Bot gewinnt!";
        } else {
            spielerAnzeige.textContent = `Spieler ${gewinner} gewinnt!`;
        }

        spielMeldung.textContent =
            `Glückwunsch! Spieler ${gewinner} hat drei Felder in einer Reihe!`;

        spielMeldung.classList.remove("gewinn-meldung");
        void spielMeldung.offsetWidth;
        spielMeldung.classList.add("gewinn-meldung");
    } else {
        spielMeldung.classList.remove("gewinn-meldung");
        spielMeldung.textContent = "Unentschieden! Alle Felder sind belegt.";
        spielerAnzeige.textContent = "Unentschieden!";
    }

    ticTacToeFeld.querySelectorAll("button").forEach(function (taste) {
        taste.disabled = true;
    });
}

function feldErstellen() {
    ticTacToeFeld.innerHTML = "";

    aufgaben.forEach(function (aufgabe, i) {
        const feld = document.createElement("button");
        feld.className = "tic-feld";
        feld.type = "button";

        if (gewinnFelder.includes(i)) {
            feld.classList.add("gewinn-feld");
        }

        if (feldWerte[i] !== "") {
            feld.classList.add("feld-belegt");
            feld.textContent = feldWerte[i];
            feld.disabled = true;
        } else {
            const titel = document.createElement("strong");
            titel.textContent = aufgabe.name;

            const beschreibung = document.createElement("span");
            beschreibung.textContent = aufgabe.text;

            feld.append(titel, beschreibung);

            feld.addEventListener("click", function () {
                if (spielBeendet || botDenkt) return;

                if (
                    spielmodusAuswahl.value === "bot" &&
                    aktuellerSpieler !== "X"
                ) {
                    return;
                }

                const getroffen = confirm(
                    `Aufgabe: ${aufgabe.name}\n\n${aufgabe.text}\n\nHast du die Aufgabe getroffen?`
                );

                if (!getroffen) {
    spielMeldung.textContent =
        "Treffer nicht bestätigt! Der nächste Spieler ist dran.";

    if (spielmodusAuswahl.value === "bot") {
        aktuellerSpieler = "O";
        spielerAnzeige.textContent = "Am Zug: Bot (O)";
        botZug();
        return;
    }
    if (spielmodusAuswahl.value === "training") {
        spielMeldung.textContent =
            "Treffer nicht bestätigt. Wähle die nächste Aufgabe.";
        return;
    }

    aktuellerSpieler = aktuellerSpieler === "X" ? "O" : "X";
    spielerAnzeige.textContent =
        `Am Zug: Spieler ${aktuellerSpieler}`;

    spielMeldung.textContent =
        `Treffer nicht bestätigt! Spieler ${aktuellerSpieler} ist an der Reihe.`;

    return;
}

                feldWerte[i] = aktuellerSpieler;

                const gewinner = gewinnerPruefen();
                feldErstellen();

                if (gewinner) {
                    spielAbschliessen(gewinner);
                    return;
                }

                if (feldWerte.every(wert => wert !== "")) {
                    spielAbschliessen(null);
                    return;
                }

                if (spielmodusAuswahl.value === "bot") {
                    aktuellerSpieler = "O";
                    botZug();
                    return;
                }

                if (spielmodusAuswahl.value === "training") {
                    aktuellerSpieler = "X";
                    spielerAnzeige.textContent = "Trainingsmodus";
                    spielMeldung.textContent =
                        "Gut gemacht! Wähle die nächste Aufgabe.";
                    return;
                }

                aktuellerSpieler = aktuellerSpieler === "X" ? "O" : "X";
                spielerAnzeige.textContent = `Am Zug: Spieler ${aktuellerSpieler}`;
                spielMeldung.textContent =
                    `Treffer bestätigt! Spieler ${aktuellerSpieler} ist an der Reihe.`;
            });
        }

        if (spielBeendet) {
            feld.disabled = true;
        }

        ticTacToeFeld.appendChild(feld);
    });
}


function botZug() {
    if (spielBeendet) return;

    botDenkt = true;
    spielerAnzeige.textContent = "Der Bot denkt nach ...";
    spielMeldung.textContent = "Der Bot sucht den besten Zug.";

    setTimeout(function () {
        if (spielBeendet) {
            botDenkt = false;
            return;
        }

        const kombinationen = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        const freieFelder = feldWerte
            .map((wert, index) => wert === "" ? index : -1)
            .filter(index => index !== -1);

        if (freieFelder.length === 0) {
            botDenkt = false;
            spielAbschliessen(null);
            return;
        }

        function findeDreierZug(spieler) {
            for (const kombi of kombinationen) {
                const werte = kombi.map(index => feldWerte[index]);
                const freieStelle = kombi.find(index => feldWerte[index] === "");

                if (
                    freieStelle !== undefined &&
                    werte.filter(wert => wert === spieler).length === 2
                ) {
                    return freieStelle;
                }
            }

            return null;
        }

        // 1. Wenn möglich, gewinnt der Bot sofort.
        let zug = findeDreierZug("O");

        // 2. Sonst blockiert er deinen möglichen Sieg.
        if (zug === null) {
            zug = findeDreierZug("X");
        }

        // 3. Sonst nimmt er die Mitte, wenn sie frei ist.
        if (zug === null && feldWerte[4] === "") {
            zug = 4;
        }

        // 4. Sonst wählt er ein zufälliges freies Feld.
        if (zug === null) {
            zug = freieFelder[
                Math.floor(Math.random() * freieFelder.length)
            ];
        }

        feldWerte[zug] = "O";

        const gewinner = gewinnerPruefen();
        botDenkt = false;
        feldErstellen();

        if (gewinner) {
            spielAbschliessen(gewinner);
            return;
        }

        if (feldWerte.every(wert => wert !== "")) {
            spielAbschliessen(null);
            return;
        }

        aktuellerSpieler = "X";
        spielerAnzeige.textContent = "Am Zug: Du (X)";
        spielMeldung.textContent =
            "Der Bot hat gezogen. Du bist wieder dran.";
    }, 600);
}

function neueRunde() {
    aktuellerSpieler = "X";
    spielBeendet = false;
    botDenkt = false;
    feldWerte = Array(9).fill("");
    gewinnFelder = [];

    aufgabenMischen();

    spielerAnzeige.textContent =
        spielmodusAuswahl.value === "training"
            ? "Trainingsmodus"
            : spielmodusAuswahl.value === "bot"
                ? "Am Zug: Du (X)"
                : "Am Zug: Spieler X";

    spielMeldung.classList.remove("gewinn-meldung");

    spielMeldung.textContent =
        "Erfülle die Aufgabe und bestätige den Treffer.";

    feldErstellen();
}

document.getElementById("neustart").addEventListener("click", neueRunde);

spielmodusAuswahl.addEventListener("change", function () {
    neueRunde();
});

neueRunde();








/* ==========================================
   X01 / 301 / 501 / 701 – Dart-Spiel
   ========================================== */

const x01Startscore = document.getElementById("x01Startscore");
const x01EigeneStartzahl = document.getElementById("x01EigeneStartzahl");
const x01EigeneStartzahlBereich = document.getElementById("x01EigeneStartzahlBereich");

const x01Spielmodus = document.getElementById("x01Spielmodus");
const x01BotSchwierigkeit = document.getElementById("x01BotSchwierigkeit");
const x01DoubleOut = document.getElementById("x01DoubleOut");

const x01SpielerAnzeige = document.getElementById("x01SpielerAnzeige");
const x01PunkteX = document.getElementById("x01PunkteX");
const x01PunkteO = document.getElementById("x01PunkteO");
const x01AufnahmenX = document.getElementById("x01AufnahmenX");
const x01AufnahmenO = document.getElementById("x01AufnahmenO");
const x01SpielerO = document.getElementById("x01SpielerO");
const x01NameO = document.getElementById("x01NameO");
const x01Aufnahme = document.getElementById("x01Aufnahme");
const x01Darts = document.getElementById("x01Darts");
const x01Ring = document.getElementById("x01Ring");
const x01Zahl = document.getElementById("x01Zahl");
const x01Meldung = document.getElementById("x01Meldung");

let x01Punkte = { X: 501, O: 501 };
let x01Aufnahmen = { X: 0, O: 0 };
let x01DartWerte = [];
let x01Spieler = "X";
let x01Beendet = false;
let x01BotDenkt = false;
let x01AufnahmeStart = 501;
let x01BotTimer = null;

function x01Startwert() {
    if (x01Startscore.value === "custom") {
        const eigeneZahl = Number(x01EigeneStartzahl.value);

        if (
            !Number.isInteger(eigeneZahl) ||
            eigeneZahl < 2 ||
            eigeneZahl > 10000
        ) {
            alert("Bitte gib eine ganze Startzahl zwischen 2 und 10000 ein.");
            x01EigeneStartzahl.focus();
            return null;
        }

        return eigeneZahl;
    }

    return Number(x01Startscore.value);
}

function x01EigeneStartzahlAktualisieren() {
    const eigeneZahlAktiv = x01Startscore.value === "custom";

    if (x01EigeneStartzahlBereich) {
        x01EigeneStartzahlBereich.hidden = !eigeneZahlAktiv;
    }

    if (x01EigeneStartzahl) {
        x01EigeneStartzahl.disabled = !eigeneZahlAktiv;
    }
}

function x01AnzeigeAktualisieren() {
    x01PunkteX.textContent = x01Punkte.X;
    x01PunkteO.textContent = x01Punkte.O;

    x01AufnahmenX.textContent = `Aufnahmen: ${x01Aufnahmen.X}`;
    x01AufnahmenO.textContent = `Aufnahmen: ${x01Aufnahmen.O}`;

    const modus = x01Spielmodus.value;

    x01SpielerO.hidden = modus === "training";

    if (x01NameO) {
        x01NameO.textContent = modus === "bot" ? "Bot" : "Spieler 2";
    }

    if (x01Beendet) {
        x01SpielerAnzeige.textContent =
            x01Spieler === "1"
                ? "Spieler 1 gewinnt!"
                : modus === "bot"
                    ? "Der Bot gewinnt!"
                    : "Spieler 2 gewinnt!";
    } else if (x01BotDenkt) {
        x01SpielerAnzeige.textContent = "Bot wirft ...";
    } else if (modus === "training") {
        x01SpielerAnzeige.textContent = "Trainingsmodus";
    } else if (modus === "bot") {
        x01SpielerAnzeige.textContent =
            x01Spieler === "1" ? "Am Zug: Du" : "Am Zug: Bot";
    } else {
        x01SpielerAnzeige.textContent = `Am Zug: Spieler ${x01Spieler}`;
    }

    x01Aufnahme.textContent = `Dart ${Math.min(x01DartWerte.length + 1, 3)} von 3`;

    x01Darts.textContent = x01DartWerte.length
        ? `Aktuelle Aufnahme: ${x01DartWerte.join(" + ")} = ${
            x01DartWerte.reduce((summe, wert) => summe + wert, 0)
        }`
        : "Noch keine Darts geworfen.";
}

function x01NeuesLeg() {
    if (x01BotTimer !== null) {
        clearTimeout(x01BotTimer);
        x01BotTimer = null;
    }

    const start = x01Startwert();
    if (start === null) return;

    x01Punkte = { X: start, O: start };
    x01Aufnahmen = { X: 0, O: 0 };
    x01DartWerte = [];
    x01Spieler = "X";
    x01AufnahmeStart = start;
    x01Beendet = false;
    x01BotDenkt = false;

    x01Meldung.textContent = "Gib deinen ersten Dart ein.";
    x01AnzeigeAktualisieren();
}

function x01AufnahmeBeenden(bust = false) {
    if (bust) {
        x01Punkte[x01Spieler] = x01AufnahmeStart;
    } else {
        x01Punkte[x01Spieler] = x01AufnahmeStart -
            x01DartWerte.reduce((summe, dart) => summe + dart, 0);
    }

    x01Aufnahmen[x01Spieler]++;
    x01DartWerte = [];

    if (x01Spielmodus.value !== "training") {
        x01Spieler = x01Spieler === "X" ? "O" : "X";
    }

    x01AufnahmeStart = x01Punkte[x01Spieler];
    x01AnzeigeAktualisieren();

    if (!x01Beendet && x01Spielmodus.value === "bot" && x01Spieler === "O") {
        x01BotZug();
    }
}

function x01DartEintragen(wert, istDoppel = false) {
    if (x01Beendet || x01BotDenkt || x01DartWerte.length >= 3) return;
    if (x01Spielmodus.value === "bot" && x01Spieler === "O") return;

    const bereitsGeworfen = x01DartWerte.reduce(
        (summe, dart) => summe + dart,
        0
    );

    const rest = x01AufnahmeStart - bereitsGeworfen - wert;
    const doubleOut = x01DoubleOut.value === "an";

    if (
        rest < 0 ||
        (doubleOut && rest === 1) ||
        (rest === 0 && doubleOut && !istDoppel)
    ) {
        x01DartWerte.push(wert);
        x01Meldung.textContent = "Bust! Die gesamte Aufnahme zählt nicht.";
        x01AufnahmeBeenden(true);
        return;
    }

    x01DartWerte.push(wert);

    if (rest === 0) {
        x01Punkte[x01Spieler] = 0;
        x01Aufnahmen[x01Spieler]++;
        x01Beendet = true;

        x01Meldung.textContent =
            `Checkout! ${x01Spieler === "O" && x01Spielmodus.value === "bot"
                ? "Der Bot"
                : `Spieler ${x01Spieler}`} gewinnt das Leg!`;

        x01AnzeigeAktualisieren();
        return;
    }

    if (x01DartWerte.length === 3) {
        x01Meldung.textContent =
            "Drei Darts geworfen. Die Aufnahme ist beendet.";
        x01AufnahmeBeenden();
        return;
    }

    x01Meldung.textContent = `Noch ${rest} Punkte.`;
    x01AnzeigeAktualisieren();
}

function x01BotDart(rest, schwierigkeitsgrad) {
    const doubleOut = x01DoubleOut.value === "an";

    if (rest <= 40 && rest > 0) {
        if (doubleOut && rest % 2 === 0 && rest <= 40) {
            return { wert: rest, doppel: true };
        }

        if (!doubleOut) {
            return { wert: rest, doppel: false };
        }

        if (rest === 50) {
            return { wert: 50, doppel: true };
        }
    }

    const treffer = [];
    const anzahl = schwierigkeitsgrad === "leicht"
        ? 1
        : schwierigkeitsgrad === "mittel"
            ? 2
            : 3;

    for (let i = 0; i < anzahl; i++) {
        const zahl = Math.floor(Math.random() * 20) + 1;
        const ringZufall = Math.random();

        let multiplikator = 1;

        if (schwierigkeitsgrad === "leicht") {
            multiplikator = ringZufall < 0.08 ? 3 : ringZufall < 0.25 ? 2 : 1;
        } else if (schwierigkeitsgrad === "mittel") {
            multiplikator = ringZufall < 0.2 ? 3 : ringZufall < 0.45 ? 2 : 1;
        } else {
            multiplikator = ringZufall < 0.4 ? 3 : ringZufall < 0.7 ? 2 : 1;
        }

        treffer.push({
            wert: zahl * multiplikator,
            doppel: multiplikator === 2
        });
    }

    const auswahl = treffer[Math.floor(Math.random() * treffer.length)];
    const neuerRest = rest - auswahl.wert;

    if (
        neuerRest < 0 ||
        (doubleOut && neuerRest === 1) ||
        (doubleOut && neuerRest === 0 && !auswahl.doppel)
    ) {
        return { wert: 0, doppel: false };
    }

    return auswahl;
}

function x01BotZug() {
    if (x01Beendet || x01Spielmodus.value !== "bot" || x01Spieler !== "O") {
        return;
    }

    x01BotDenkt = true;
    x01DartWerte = [];
    x01AufnahmeStart = x01Punkte.O;
    x01AnzeigeAktualisieren();
    x01Meldung.textContent = "Der Bot berechnet seine Aufnahme ...";

    let dartNummer = 0;

    function botWirftWeiter() {
        if (x01Beendet || x01Spielmodus.value !== "bot" || x01Spieler !== "O") {
            x01BotDenkt = false;
            return;
        }

        const geworfen = x01DartWerte.reduce(
            (summe, dart) => summe + dart,
            0
        );

        const rest = x01AufnahmeStart - geworfen;
        const wurf = x01BotDart(rest, x01BotSchwierigkeit.value);
        const neuerRest = rest - wurf.wert;
        const doubleOut = x01DoubleOut.value === "an";

        dartNummer++;

        if (
            neuerRest < 0 ||
            (doubleOut && neuerRest === 1) ||
            (doubleOut && neuerRest === 0 && !wurf.doppel)
        ) {
            x01DartWerte.push(wurf.wert);
            x01Meldung.textContent = "Der Bot hat einen Bust geworfen.";
            x01BotDenkt = false;
            x01AufnahmeBeenden(true);
            return;
        }

        x01DartWerte.push(wurf.wert);

        if (neuerRest === 0) {
            x01Punkte.O = 0;
            x01Aufnahmen.O++;
            x01Beendet = true;
            x01BotDenkt = false;
            x01Meldung.textContent = "Der Bot hat ausgecheckt und gewinnt!";
            x01AnzeigeAktualisieren();
            return;
        }

        if (dartNummer >= 3) {
            x01Meldung.textContent = "Der Bot hat drei Darts geworfen.";
            x01BotDenkt = false;
            x01AufnahmeBeenden();
            return;
        }

        x01AnzeigeAktualisieren();
        x01BotTimer = setTimeout(botWirftWeiter, 500);
    }

    x01BotTimer = setTimeout(botWirftWeiter, 500);
}

document.getElementById("x01Eintragen").addEventListener("click", function () {
    const multiplikator = { S: 1, D: 2, T: 3 }[x01Ring.value];
    const wert = Number(x01Zahl.value) * multiplikator;

    x01DartEintragen(wert, x01Ring.value === "D");
});

document.getElementById("x01Bull").addEventListener("click", function () {
    x01DartEintragen(25);
});

document.getElementById("x01Bullseye").addEventListener("click", function () {
    x01DartEintragen(50, true);
});

document.getElementById("x01Miss").addEventListener("click", function () {
    x01DartEintragen(0);
});

document.getElementById("x01Neustart").addEventListener("click", x01NeuesLeg);

function x01StartscoreAktualisieren() {
    x01EigeneStartzahlAktualisieren();
    x01NeuesLeg();
}

if (x01Startscore) {
    x01Startscore.addEventListener("change", x01StartscoreAktualisieren);
}

if (x01EigeneStartzahl) {
    x01EigeneStartzahl.addEventListener("change", function () {
        if (x01Startscore.value === "custom") x01NeuesLeg();
    });
}

if (x01Spielmodus) {
    x01Spielmodus.addEventListener("change", x01NeuesLeg);
}

if (x01BotSchwierigkeit) {
    x01BotSchwierigkeit.addEventListener("change", x01NeuesLeg);
}

if (x01DoubleOut) {
    x01DoubleOut.addEventListener("change", x01NeuesLeg);
}

x01EigeneStartzahlAktualisieren();
x01NeuesLeg();


/* ==========================================
   DARTFORGE – CHECKOUT-TRAINING
   Einzelspieler, Double-Out und Single-Out
   ========================================== */

const checkoutRest = document.getElementById("checkoutRest");
const checkoutAufgabe = document.getElementById("checkoutAufgabe");
const checkoutOutModus = document.getElementById("checkoutOutModus");
const checkoutRing = document.getElementById("checkoutRing");
const checkoutZahl = document.getElementById("checkoutZahl");
const checkoutDarts = document.getElementById("checkoutDarts");
const checkoutMeldung = document.getElementById("checkoutMeldung");
const checkoutWeg = document.getElementById("checkoutWeg");

let checkoutPunkte = 40;
let checkoutWuerfe = [];
let checkoutAufgabenNummer = 1;
let checkoutLetzteAufgabe = null;

const checkoutAufgabenPool = [
    2, 3, 4, 5, 6, 7, 8, 9, 10, 11,
    12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
    22, 23, 24, 25, 26, 27, 28, 29, 30, 31,
    32, 33, 34, 35, 36, 37, 38, 39, 40, 41,
    42, 43, 44, 45, 46, 47, 48, 49, 50, 51,
    52, 53, 54, 55, 56, 57, 58, 59, 60, 61,
    62, 63, 64, 65, 66, 67, 68, 69, 70, 71,
    72, 73, 74, 75, 76, 77, 78, 79, 80, 81,
    82, 83, 84, 85, 86, 87, 88, 89, 90, 91,
    92, 93, 94, 95, 96, 97, 98, 99, 100, 101
];

function checkoutTrefferErzeugen() {
    const treffer = [];

    for (let zahl = 1; zahl <= 20; zahl++) {
        treffer.push({ name: `S${zahl}`, wert: zahl, art: "S" });
        treffer.push({ name: `D${zahl}`, wert: zahl * 2, art: "D" });
        treffer.push({ name: `T${zahl}`, wert: zahl * 3, art: "T" });
    }

    treffer.push({ name: "Bull", wert: 25, art: "S" });
    treffer.push({ name: "Bullseye", wert: 50, art: "D" });
    treffer.push({ name: "Daneben", wert: 0, art: "S" });

    return treffer;
}

const checkoutTreffer = checkoutTrefferErzeugen();

function checkoutWegFinden(rest, modus) {
    if (rest <= 0 || rest > 170) return null;

    const erlaubteTreffer = checkoutTreffer.filter(t => t.wert > 0);

    function suchen(aktuellerRest, dartsUebrig, weg) {
        if (aktuellerRest === 0) return weg;

        if (dartsUebrig === 0) return null;

        for (const treffer of erlaubteTreffer) {
            if (treffer.wert > aktuellerRest) continue;

            const neuerRest = aktuellerRest - treffer.wert;

            if (neuerRest === 0) {
                if (modus === "double" && treffer.art !== "D") continue;
                return [...weg, treffer.name];
            }

            if (neuerRest === 1 && modus === "double") continue;

            const ergebnis = suchen(
                neuerRest,
                dartsUebrig - 1,
                [...weg, treffer.name]
            );

            if (ergebnis) return ergebnis;
        }

        return null;
    }

    return suchen(rest, 3, []);
}

function checkoutNeueAufgabe() {
    checkoutWuerfe = [];
    checkoutLetzteAufgabe = null;

    const modus = checkoutOutModus.value;

    const moeglicheAufgaben = checkoutAufgabenPool.filter(
        punkte => checkoutWegFinden(punkte, modus) !== null
    );

    const andereAufgaben = moeglicheAufgaben.filter(
        punkte => punkte !== checkoutLetzteAufgabe
    );

    const pool = andereAufgaben.length ? andereAufgaben : moeglicheAufgaben;

    checkoutPunkte = pool[Math.floor(Math.random() * pool.length)];
    checkoutLetzteAufgabe = checkoutPunkte;

    checkoutAufgabe.textContent =
        `Aufgabe ${checkoutAufgabenNummer} · ${modus === "double" ? "Double-Out" : "Single-Out"}`;

    checkoutAufgabenNummer++;
    checkoutWeg.hidden = true;
    checkoutWeg.textContent = "";

    checkoutMeldung.textContent = "Finde deinen Checkout!";
    checkoutAktualisieren();
}

function checkoutAktualisieren() {
    checkoutRest.textContent = checkoutPunkte;

    checkoutDarts.textContent = checkoutWuerfe.length
        ? `Deine Aufnahme: ${checkoutWuerfe.map(t => t.name).join(" + ")}`
        : "Noch keine Darts geworfen.";
}

function checkoutWurf(art, zahl) {
    if (checkoutPunkte <= 0 || checkoutWuerfe.length >= 3) return;

    let wert = zahl;

    if (art === "D") wert *= 2;
    if (art === "T") wert *= 3;

    checkoutWurfEintragen({
        name: wert === 0 ? "Daneben" : `${art}${zahl}`,
        wert,
        art
    });
}

function checkoutWurfEintragen(treffer) {
    const restNachWurf = checkoutPunkte - treffer.wert;
    const doubleOut = checkoutOutModus.value === "double";

    const bust =
        restNachWurf < 0 ||
        (doubleOut && restNachWurf === 1) ||
        (restNachWurf === 0 && doubleOut && treffer.art !== "D");

    checkoutWuerfe.push(treffer);

    if (bust) {
        checkoutPunkte = checkoutPunkte;
        checkoutMeldung.textContent =
            "Bust! Diese Aufnahme zählt nicht. Starte eine neue Aufgabe.";
        checkoutAktualisieren();
        return;
    }

    checkoutPunkte = restNachWurf;

    if (checkoutPunkte === 0) {
        checkoutMeldung.textContent =
            `Checkout geschafft! Mit ${checkoutWuerfe.length} Dart(s) ausgecheckt.`;
        checkoutAktualisieren();
        return;
    }

    if (checkoutWuerfe.length >= 3) {
        checkoutMeldung.textContent =
            `Aufnahme beendet. Es bleiben ${checkoutPunkte} Punkte. Starte eine neue Aufgabe.`;
        checkoutAktualisieren();
        return;
    }

    checkoutMeldung.textContent = `Noch ${checkoutPunkte} Punkte.`;
    checkoutAktualisieren();
}

document.getElementById("checkoutEintragen").addEventListener("click", function () {
    checkoutWurf(checkoutRing.value, Number(checkoutZahl.value));
});

document.getElementById("checkoutBull").addEventListener("click", function () {
    checkoutWurfEintragen({ name: "Bull", wert: 25, art: "S" });
});

document.getElementById("checkoutBullseye").addEventListener("click", function () {
    checkoutWurfEintragen({ name: "Bullseye", wert: 50, art: "D" });
});

document.getElementById("checkoutMiss").addEventListener("click", function () {
    checkoutWurfEintragen({ name: "Daneben", wert: 0, art: "S" });
});

document.getElementById("checkoutNeu").addEventListener("click", checkoutNeueAufgabe);

document.getElementById("checkoutHinweis").addEventListener("click", function () {
    const weg = checkoutWegFinden(checkoutPunkte, checkoutOutModus.value);

    checkoutWeg.textContent = weg
        ? `Möglicher Weg: ${weg.join(" → ")}`
        : "Für diesen Restscore wurde kein Checkout-Weg gefunden.";

    checkoutWeg.hidden = false;
});

checkoutOutModus.addEventListener("change", checkoutNeueAufgabe);

checkoutNeueAufgabe();

/* ==========================================
   AROUND THE CLOCK – TRAINING
   ========================================== */
const aroundclockVariante = document.getElementById("aroundclockVariante");
const aroundclockTrefferAnzahl = document.getElementById("aroundclockTrefferAnzahl");
const aroundclockZiel = document.getElementById("aroundclockZiel");
const aroundclockFortschritt = document.getElementById("aroundclockFortschritt");
const aroundclockMeldung = document.getElementById("aroundclockMeldung");
let aroundclockAktuellesZiel = 1;
let aroundclockTreffer = 0;

function aroundclockZielText() {
    return aroundclockAktuellesZiel <= 20 ? String(aroundclockAktuellesZiel) : "Bull";
}
function aroundclockAktualisieren() {
    const benoetigt = Number(aroundclockTrefferAnzahl.value);
    aroundclockZiel.textContent = aroundclockZielText();
    aroundclockFortschritt.textContent = `${aroundclockTreffer} von ${benoetigt} Treffern`;
}
function aroundclockReset() {
    aroundclockAktuellesZiel = 1;
    aroundclockTreffer = 0;
    aroundclockMeldung.textContent = "Training zurückgesetzt. Beginne bei 1!";
    aroundclockAktualisieren();
}
document.getElementById("aroundclockGetroffen").addEventListener("click", function () {
    if (aroundclockAktuellesZiel > 21) return;
    aroundclockTreffer++;
    const benoetigt = Number(aroundclockTrefferAnzahl.value);
    if (aroundclockTreffer >= benoetigt) {
        aroundclockAktuellesZiel++;
        aroundclockTreffer = 0;
        if (aroundclockAktuellesZiel === 22) {
            aroundclockMeldung.textContent = "🎉 Geschafft! Du hast Around the Clock abgeschlossen!";
        } else {
            aroundclockMeldung.textContent = `Ziel getroffen! Weiter zu ${aroundclockZielText()}.`;
        }
    } else {
        aroundclockMeldung.textContent = `Treffer zählt! Noch ${benoetigt - aroundclockTreffer} Treffer auf diesem Ziel.`;
    }
    aroundclockAktualisieren();
});
document.getElementById("aroundclockMiss").addEventListener("click", function () {
    if (aroundclockAktuellesZiel > 21) return;
    aroundclockMeldung.textContent = `Miss! Du bleibst bei ${aroundclockZielText()}.`;
});
document.getElementById("aroundclockReset").addEventListener("click", aroundclockReset);
[aroundclockVariante, aroundclockTrefferAnzahl].forEach(auswahl => {
    auswahl.addEventListener("change", aroundclockReset);
});
aroundclockAktualisieren();

/* ==========================================
   DOPPEL- UND TRIPLETRAINER
   ========================================== */
let zieltrainerModus = "doppeltrainer";
let zieltrainerAktuellesZiel = 20;
let zieltrainerBenoetigteTreffer = 1;
let zieltrainerTreffer = 0;
let zieltrainerLetztesZiel = "";
let zieltrainerVersucheGesamt = 0;
let zieltrainerTrefferGesamt = 0;

function zieltrainerNeuesZiel() {
    const praefix = zieltrainerModus === "doppeltrainer" ? "D" : "T";
    let zahl;
    do {
        zahl = Math.floor(Math.random() * 20) + 1;
    } while (praefix + zahl === zieltrainerLetztesZiel);
    zieltrainerAktuellesZiel = zahl;
    zieltrainerLetztesZiel = praefix + zahl;
    zieltrainerBenoetigteTreffer = Math.floor(Math.random() * 3) + 1;
    zieltrainerTreffer = 0;
    zieltrainerAktualisieren();
}

function zieltrainerAktualisieren() {
    const praefix = zieltrainerModus === "doppeltrainer" ? "D" : "T";
    document.getElementById("zieltrainerZiel").textContent = praefix + zieltrainerAktuellesZiel;
    document.getElementById("zieltrainerFortschritt").textContent = `${zieltrainerTreffer} von ${zieltrainerBenoetigteTreffer} Treffern`;
    document.getElementById("zieltrainerTitel").textContent = zieltrainerModus === "doppeltrainer" ? "🎯 Doppeltrainer" : "🎯 Tripletrainer";
    document.getElementById("zieltrainerBeschreibung").textContent = zieltrainerModus === "doppeltrainer" ? "Triff das angezeigte Doppelfeld." : "Triff das angezeigte Triplefeld.";
    zieltrainerStatistikAktualisieren();
}

function zieltrainerStatistikAktualisieren() {
    const quote = zieltrainerVersucheGesamt > 0
        ? Math.round((zieltrainerTrefferGesamt / zieltrainerVersucheGesamt) * 100)
        : 0;
    document.getElementById("zieltrainerVersuche").textContent = zieltrainerVersucheGesamt;
    document.getElementById("zieltrainerTrefferGesamt").textContent = zieltrainerTrefferGesamt;
    document.getElementById("zieltrainerQuote").textContent = quote + " %";
}

function zieltrainerStarten(modus) {
    zieltrainerModus = modus;
    zieltrainerLetztesZiel = "";
    zieltrainerVersucheGesamt = 0;
    zieltrainerTrefferGesamt = 0;
    document.getElementById("zieltrainerMeldung").textContent = "Neues Ziel – viel Erfolg!";
    zieltrainerNeuesZiel();
}

document.getElementById("zieltrainerGetroffen").addEventListener("click", function () {
    zieltrainerVersucheGesamt++;
    zieltrainerTrefferGesamt++;
    zieltrainerTreffer++;
    zieltrainerStatistikAktualisieren();
    if (zieltrainerTreffer >= zieltrainerBenoetigteTreffer) {
        document.getElementById("zieltrainerMeldung").textContent = "✅ Ziel geschafft! Das nächste Feld kommt.";
        zieltrainerNeuesZiel();
    } else {
        document.getElementById("zieltrainerMeldung").textContent = `Treffer zählt! Noch ${zieltrainerBenoetigteTreffer - zieltrainerTreffer} nötig.`;
        zieltrainerAktualisieren();
    }
});

document.getElementById("zieltrainerMiss").addEventListener("click", function () {
    zieltrainerVersucheGesamt++;
    zieltrainerStatistikAktualisieren();
    document.getElementById("zieltrainerMeldung").textContent = "Miss! Bleib beim aktuellen Ziel.";
});

document.getElementById("zieltrainerReset").addEventListener("click", function () {
    zieltrainerLetztesZiel = "";
    zieltrainerVersucheGesamt = 0;
    zieltrainerTrefferGesamt = 0;
    document.getElementById("zieltrainerMeldung").textContent = "Training und Statistik zurückgesetzt.";
    zieltrainerNeuesZiel();
});

/* ==========================================
   DARTVEXO – VEREINSZUGANG
   ========================================== */
const CLUB_SESSION_KEY = "dartvexo_club_session";
const ACCESS_API = "https://dartvexo.niclasbehrens6.workers.dev";


/* ==========================================
   DARTVEXO – PATREON-VERBINDUNG
   ========================================== */
const PATREON_SESSION_KEY = "dartvexo_patreon_session";
const patreonStatus = document.getElementById("patreonStatus");
const patreonVerbinden = document.getElementById("patreonVerbinden");
const patreonAbmelden = document.getElementById("patreonAbmelden");

function patreonAnzeigeAktualisieren(status, verbunden = false) {
    if (patreonStatus) {
        patreonStatus.textContent = status;
    }

    if (patreonVerbinden) {
        patreonVerbinden.hidden = verbunden;
    }

    if (patreonAbmelden) {
        patreonAbmelden.hidden = !verbunden;
    }
}

async function patreonSitzungPruefen() {
    const token = localStorage.getItem(PATREON_SESSION_KEY);

    if (!token) {
        patreonAnzeigeAktualisieren("Noch kein Patreon-Konto verbunden.", false);
        return;
    }

    try {
        const antwort = await fetch(ACCESS_API + "/api/auth/status", {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const daten = await antwort.json();

        if (!antwort.ok || !daten.authenticated) {
            localStorage.removeItem(PATREON_SESSION_KEY);
            patreonAnzeigeAktualisieren("Patreon-Verbindung abgelaufen. Bitte erneut verbinden.", false);
            return;
        }

        if (daten.hasAccess) {
            patreonAnzeigeAktualisieren("Patreon-Konto verbunden – Zugang ist aktiv.", true);
        } else {
            patreonAnzeigeAktualisieren("Patreon-Konto verbunden, aber aktuell ist kein aktiver Zugang vorhanden.", true);
        }
    } catch (fehler) {
        console.error("Patreon-Status konnte nicht geprüft werden:", fehler);
        patreonAnzeigeAktualisieren("Verbindung zum Patreon-Server fehlgeschlagen.", true);
    }
}

async function patreonRueckkehrVerarbeiten() {
    const url = new URL(window.location.href);
    const uebergabeCode = url.searchParams.get("patreon_code");
    const patreonFehler = url.searchParams.get("patreon_error");

    if (!uebergabeCode && !patreonFehler) {
        await patreonSitzungPruefen();
        return;
    }

    // Rückgabeparameter aus der Adresszeile entfernen.
    url.searchParams.delete("patreon_code");
    url.searchParams.delete("patreon_error");
    window.history.replaceState({}, document.title, url.pathname + url.search + url.hash);

    if (patreonFehler) {
        const fehlermeldungen = {
            invalid_state: "Die Patreon-Anmeldung ist abgelaufen oder ungültig. Bitte erneut versuchen.",
            missing_parameters: "Die Rückmeldung von Patreon war unvollständig. Bitte erneut verbinden.",
            login_failed: "Die Patreon-Anmeldung ist fehlgeschlagen. Bitte erneut versuchen."
        };

        patreonAnzeigeAktualisieren(
            fehlermeldungen[patreonFehler] || "Die Patreon-Anmeldung konnte nicht abgeschlossen werden.",
            false
        );
        return;
    }

    patreonAnzeigeAktualisieren("Patreon-Anmeldung wird abgeschlossen ...", false);

    try {
        const antwort = await fetch(ACCESS_API + "/api/auth/redeem", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ code: uebergabeCode })
        });

        const daten = await antwort.json();

        if (!antwort.ok || !daten.success || !daten.sessionToken) {
            throw new Error(daten.error || "Übergabecode konnte nicht eingelöst werden.");
        }

        localStorage.setItem(PATREON_SESSION_KEY, daten.sessionToken);
        await patreonSitzungPruefen();
    } catch (fehler) {
        console.error("Patreon-Anmeldung konnte nicht abgeschlossen werden:", fehler);
        localStorage.removeItem(PATREON_SESSION_KEY);
        patreonAnzeigeAktualisieren(
            "Patreon-Verbindung fehlgeschlagen. Bitte verbinde dein Konto erneut.",
            false
        );
    }
}

if (patreonAbmelden) {
    patreonAbmelden.addEventListener("click", async function () {
        const token = localStorage.getItem(PATREON_SESSION_KEY);

        try {
            if (token) {
                await fetch(ACCESS_API + "/api/auth/logout", {
                    method: "POST",
                    headers: {
                        "Authorization": "Bearer " + token
                    }
                });
            }
        } catch (fehler) {
            console.warn("Patreon-Abmeldung beim Server fehlgeschlagen.");
        }

        localStorage.removeItem(PATREON_SESSION_KEY);
        patreonAnzeigeAktualisieren("Patreon-Konto getrennt.", false);
    });
}

// Nach dem Rücksprung von Patreon den Übergabecode einlösen,
// ansonsten eine bereits gespeicherte Sitzung prüfen.
patreonRueckkehrVerarbeiten();
const clubCode = document.getElementById("clubCode");
const clubDeviceName = document.getElementById("clubDeviceName");
const clubAktivieren = document.getElementById("clubAktivieren");
const clubStatus = document.getElementById("clubStatus");
const clubAbmelden = document.getElementById("clubAbmelden");
const clubAktivierung = document.getElementById("clubAktivierung");

// Anzeige des Vereinszugangs aktualisieren
function clubAnzeigeAktualisieren(aktiv) {
    if (clubAktivierung) {
        clubAktivierung.hidden = aktiv;
    }

    if (clubAbmelden) {
        clubAbmelden.hidden = !aktiv;
    }

    if (clubStatus) {
        clubStatus.textContent = aktiv
            ? "Vereinszugang ist aktiv."
            : "Noch kein Vereinsgerät aktiviert.";
    }
}

// Vorhandene Sitzung überprüfen
async function clubSitzungPruefen() {
    const token = localStorage.getItem(CLUB_SESSION_KEY);

    if (!token) {
        clubAnzeigeAktualisieren(false);
        return;
    }

    try {
        const antwort = await fetch(
            ACCESS_API + "/api/auth/status",
            {
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        const daten = await antwort.json();

        if (daten.authenticated && daten.hasAccess) {
            clubAnzeigeAktualisieren(true);
        } else {
            localStorage.removeItem(CLUB_SESSION_KEY);
            clubAnzeigeAktualisieren(false);
        }
    } catch (fehler) {
        clubStatus.textContent =
            "Verbindung zum Server fehlgeschlagen.";
    }
}

// Vereinsgerät aktivieren
if (clubAktivieren) {
    clubAktivieren.addEventListener("click", async function () {
        const code = clubCode.value.trim();
        const deviceName =
            clubDeviceName.value.trim() || "Vereinsgerät";

        if (!code) {
            clubStatus.textContent =
                "Bitte gib den Aktivierungscode ein.";
            return;
        }

        clubAktivieren.disabled = true;
        clubStatus.textContent =
            "Aktivierung wird überprüft ...";

        try {
            const antwort = await fetch(
                ACCESS_API + "/api/access/activate",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        code: code,
                        deviceName: deviceName
                    })
                }
            );

            const daten = await antwort.json();

            if (!antwort.ok || !daten.success) {
                clubStatus.textContent =
                    daten.error === "INVALID_CLUB_CODE"
                        ? "Der Aktivierungscode ist falsch."
                        : "Aktivierung fehlgeschlagen.";
                return;
            }

            localStorage.setItem(
                CLUB_SESSION_KEY,
                daten.sessionToken
            );

            clubCode.value = "";
            clubAnzeigeAktualisieren(true);

        } catch (fehler) {
            clubStatus.textContent =
                "Server nicht erreichbar. Bitte erneut versuchen.";
        } finally {
            clubAktivieren.disabled = false;
        }
    });
}

// Vereinsgerät abmelden
if (clubAbmelden) {
    clubAbmelden.addEventListener("click", async function () {
        const token = localStorage.getItem(CLUB_SESSION_KEY);

        try {
            if (token) {
                await fetch(
                    ACCESS_API + "/api/auth/logout",
                    {
                        method: "POST",
                        headers: {
                            "Authorization": "Bearer " + token
                        }
                    }
                );
            }
        } catch (fehler) {
            console.warn("Abmeldung beim Server fehlgeschlagen.");
        }

        localStorage.removeItem(CLUB_SESSION_KEY);
        clubAnzeigeAktualisieren(false);
    });
}

// Beim Öffnen der App automatisch prüfen
clubSitzungPruefen();


/* ==========================================
   DARTVEXO – DART-CRICKET
   ========================================== */
const cricketSpielmodus = document.getElementById("cricketSpielmodus");
const cricketBotSchwierigkeit = document.getElementById("cricketBotSchwierigkeit");
const cricketBotEinstellungen = document.getElementById("cricketBotEinstellungen");
const cricketSpielerAnzeige = document.getElementById("cricketSpielerAnzeige");
const cricketTabelle = document.getElementById("cricketTabelle");
const cricketPunkteX = document.getElementById("cricketPunkteX");
const cricketPunkteO = document.getElementById("cricketPunkteO");
const cricketNameX = document.getElementById("cricketNameX");
const cricketNameO = document.getElementById("cricketNameO");
const cricketDarts = document.getElementById("cricketDarts");
const cricketMeldung = document.getElementById("cricketMeldung");
const cricketZiel = document.getElementById("cricketZiel");
const cricketRing = document.getElementById("cricketRing");

const cricketZiele = ["20", "19", "18", "17", "16", "15", "B"];
let cricketTreffer = { X: {}, O: {} };
let cricketPunkte = { X: 0, O: 0 };
let cricketSpieler = "X";
let cricketDartsInAufnahme = [];
let cricketBeendet = false;
let cricketBotDenkt = false;
let cricketBotTimer = null;

function cricketSpielerName(spieler) {
    if (spieler === "X") return "Spieler 1";
    return cricketSpielmodus.value === "bot" ? "Bot" : "Spieler 2";
}

function cricketTrefferAnzahl(spieler, ziel) {
    return cricketTreffer[spieler][ziel] || 0;
}

function cricketZielGeschlossen(spieler, ziel) {
    return cricketTrefferAnzahl(spieler, ziel) >= 3;
}

function cricketAlleGeschlossen(spieler) {
    return cricketZiele.every(ziel => cricketZielGeschlossen(spieler, ziel));
}

function cricketMarkenText(anzahl) {
    if (anzahl <= 0) return "○";
    if (anzahl === 1) return "/";
    if (anzahl === 2) return "×";
    return "●";
}

function cricketAnzeigeAktualisieren() {
    cricketNameX.textContent = "Spieler 1";
    cricketNameO.textContent = cricketSpielmodus.value === "bot" ? "Bot" : "Spieler 2";
    cricketPunkteX.textContent = cricketPunkte.X;
    cricketPunkteO.textContent = cricketPunkte.O;
    cricketBotEinstellungen.hidden = cricketSpielmodus.value !== "bot";

    cricketTabelle.innerHTML = "";
    cricketZiele.forEach(ziel => {
        const zeile = document.createElement("tr");
        const name = document.createElement("th");
        const x = document.createElement("td");
        const o = document.createElement("td");

        name.textContent = ziel === "B" ? "Bull" : ziel;
        x.textContent = cricketMarkenText(cricketTrefferAnzahl("X", ziel));
        o.textContent = cricketMarkenText(cricketTrefferAnzahl("O", ziel));

        if (cricketZielGeschlossen("X", ziel)) x.classList.add("cricket-geschlossen");
        if (cricketZielGeschlossen("O", ziel)) o.classList.add("cricket-geschlossen");

        zeile.append(name, x, o);
        cricketTabelle.appendChild(zeile);
    });

    if (cricketBeendet) {
        cricketSpielerAnzeige.textContent = "Spiel beendet";
    } else if (cricketBotDenkt) {
        cricketSpielerAnzeige.textContent = "Bot wirft ...";
    } else {
        cricketSpielerAnzeige.textContent = `Am Zug: ${cricketSpielerName(cricketSpieler)}`;
    }

    cricketDarts.textContent = cricketDartsInAufnahme.length
        ? `Diese Aufnahme: ${cricketDartsInAufnahme.join(" · ")}`
        : "Noch keine Darts in dieser Aufnahme.";
}

function cricketSpielNeustarten() {
    if (cricketBotTimer !== null) {
        clearTimeout(cricketBotTimer);
        cricketBotTimer = null;
    }

    cricketTreffer = { X: {}, O: {} };
    cricketPunkte = { X: 0, O: 0 };
    cricketSpieler = "X";
    cricketDartsInAufnahme = [];
    cricketBeendet = false;
    cricketBotDenkt = false;

    cricketMeldung.textContent = "Spieler 1 beginnt. Viel Erfolg!";
    cricketAnzeigeAktualisieren();
}

function cricketTrefferVerarbeiten(ziel, marken, beschreibung) {
    if (cricketBeendet || cricketBotDenkt || marken <= 0) return;
    if (cricketSpielmodus.value === "bot" && cricketSpieler === "O") return;
    if (cricketDartsInAufnahme.length >= 3) return;

    const bisher = cricketTrefferAnzahl(cricketSpieler, ziel);
    const neu = bisher + marken;
    const vorherGeschlossen = bisher >= 3;
    const zielWert = ziel === "B" ? 25 : Number(ziel);
    const neueMarken = Math.min(marken, Math.max(0, 3 - bisher));
    const ueberschuss = Math.max(0, neu - 3);

    cricketTreffer[cricketSpieler][ziel] = Math.min(3, neu);

    if (vorherGeschlossen && !cricketZielGeschlossen(cricketSpieler === "X" ? "O" : "X", ziel)) {
        cricketPunkte[cricketSpieler] += ueberschuss * zielWert;
    } else if (!vorherGeschlossen && ueberschuss > 0 &&
        !cricketZielGeschlossen(cricketSpieler === "X" ? "O" : "X", ziel)) {
        cricketPunkte[cricketSpieler] += ueberschuss * zielWert;
    }

    cricketDartsInAufnahme.push(beschreibung);
    cricketMeldung.textContent = `${cricketSpielerName(cricketSpieler)}: ${beschreibung}`;

    if (
        cricketAlleGeschlossen(cricketSpieler) &&
        cricketPunkte[cricketSpieler] >= cricketPunkte[cricketSpieler === "X" ? "O" : "X"]
    ) {
        cricketBeendet = true;
        cricketMeldung.textContent =
            `${cricketSpielerName(cricketSpieler)} gewinnt Dart-Cricket!`;
        cricketAnzeigeAktualisieren();
        return;
    }

    if (cricketDartsInAufnahme.length >= 3) {
        cricketAufnahmeBeenden();
    } else {
        cricketAnzeigeAktualisieren();
    }
}

function cricketAufnahmeBeenden() {
    cricketDartsInAufnahme = [];
    if (cricketSpielmodus.value === "two" || cricketSpielmodus.value === "bot") {
        cricketSpieler = cricketSpieler === "X" ? "O" : "X";
    }

    cricketAnzeigeAktualisieren();

    if (!cricketBeendet && cricketSpielmodus.value === "bot" && cricketSpieler === "O") {
        cricketBotAufnahme();
    } else if (!cricketBeendet) {
        cricketMeldung.textContent = `${cricketSpielerName(cricketSpieler)} ist an der Reihe.`;
    }
}

function cricketBotTrefferErmitteln() {
    const schwierigkeitsgrad = cricketBotSchwierigkeit.value;
    const trefferChance = schwierigkeitsgrad === "leicht" ? 0.42 :
        schwierigkeitsgrad === "schwer" ? 0.82 : 0.62;

    const offeneEigeneZiele = cricketZiele.filter(ziel => !cricketZielGeschlossen("O", ziel));
    const offeneGegnerZiele = cricketZiele.filter(ziel => !cricketZielGeschlossen("X", ziel));

    let ziel;
    if (offeneEigeneZiele.length > 0) {
        ziel = offeneEigeneZiele[0];
    } else if (offeneGegnerZiele.length > 0) {
        ziel = offeneGegnerZiele[0];
    } else {
        ziel = cricketZiele[Math.floor(Math.random() * cricketZiele.length)];
    }

    if (Math.random() > trefferChance) {
        return { ziel, marken: 0, text: "Daneben" };
    }

    let marken = 1;
    if (schwierigkeitsgrad === "schwer" && Math.random() < 0.5) marken = 2;
    else if (schwierigkeitsgrad === "mittel" && Math.random() < 0.25) marken = 2;
    else if (schwierigkeitsgrad === "leicht" && Math.random() < 0.12) marken = 2;

    if (ziel === "B") {
        return { ziel, marken: marken, text: marken >= 2 ? "Bullseye" : "Bull" };
    }

    return { ziel, marken, text: `${marken === 1 ? "S" : "D"}${ziel}` };
}

function cricketBotAufnahme() {
    if (cricketBeendet || cricketSpielmodus.value !== "bot" || cricketSpieler !== "O") return;

    cricketBotDenkt = true;
    cricketAnzeigeAktualisieren();
    cricketMeldung.textContent = "Der Bot überlegt sich seine Würfe ...";

    let wurfNummer = 0;
    function botWirftWeiter() {
        if (cricketBeendet || cricketSpielmodus.value !== "bot" || cricketSpieler !== "O") {
            cricketBotDenkt = false;
            return;
        }

        const wurf = cricketBotTrefferErmitteln();
        if (wurf.marken > 0) {
            const bisher = cricketTrefferAnzahl("O", wurf.ziel);
            const neu = bisher + wurf.marken;
            const ueberschuss = Math.max(0, neu - 3);
            const gegnerHatGeschlossen = cricketZielGeschlossen("X", wurf.ziel);
            cricketTreffer.O[wurf.ziel] = Math.min(3, neu);

            if (ueberschuss > 0 && !gegnerHatGeschlossen) {
                cricketPunkte.O += ueberschuss * (wurf.ziel === "B" ? 25 : Number(wurf.ziel));
            }

            cricketDartsInAufnahme.push(wurf.text);
            cricketMeldung.textContent = `Der Bot trifft ${wurf.text}.`;
        } else {
            cricketDartsInAufnahme.push("Daneben");
            cricketMeldung.textContent = "Der Bot verfehlt das Ziel.";
        }

        wurfNummer++;
        if (
            cricketAlleGeschlossen("O") &&
            cricketPunkte.O >= cricketPunkte.X
        ) {
            cricketBeendet = true;
            cricketBotDenkt = false;
            cricketDartsInAufnahme = [];
            cricketMeldung.textContent = "Der Bot gewinnt Dart-Cricket!";
            cricketAnzeigeAktualisieren();
            return;
        }

        if (wurfNummer >= 3) {
            cricketBotDenkt = false;
            cricketAufnahmeBeenden();
            return;
        }

        cricketAnzeigeAktualisieren();
        cricketBotTimer = setTimeout(botWirftWeiter, 650);
    }

    cricketBotTimer = setTimeout(botWirftWeiter, 650);
}

document.getElementById("cricketEintragen").addEventListener("click", function () {
    const ziel = cricketZiel.value;
    const marken = Number(cricketRing.value);
    const text = ziel === "B"
        ? `${marken === 1 ? "Bull" : marken === 2 ? "Bullseye" : "Bullseye"}`
        : `${marken === 1 ? "S" : marken === 2 ? "D" : "T"}${ziel}`;
    cricketTrefferVerarbeiten(ziel, marken, text);
});

document.getElementById("cricketBull").addEventListener("click", function () {
    cricketTrefferVerarbeiten("B", 1, "Bull 25");
});

document.getElementById("cricketBullseye").addEventListener("click", function () {
    cricketTrefferVerarbeiten("B", 2, "Bullseye 50");
});

document.getElementById("cricketMiss").addEventListener("click", function () {
    if (cricketBeendet || cricketBotDenkt || cricketDartsInAufnahme.length >= 3) return;
    if (cricketSpielmodus.value === "bot" && cricketSpieler === "O") return;

    cricketDartsInAufnahme.push("Daneben");
    cricketMeldung.textContent = `${cricketSpielerName(cricketSpieler)} verfehlt das Ziel.`;

    if (cricketDartsInAufnahme.length >= 3) {
        cricketAufnahmeBeenden();
    } else {
        cricketAnzeigeAktualisieren();
    }
});

document.getElementById("cricketNeustart").addEventListener("click", cricketSpielNeustarten);
cricketSpielmodus.addEventListener("change", cricketSpielNeustarten);
cricketBotSchwierigkeit.addEventListener("change", cricketSpielNeustarten);

cricketSpielNeustarten();


/* =====================================
   DartVexo – Hell-/Dunkelmodus
   ===================================== */
const dartvexoTheme = document.getElementById("dartvexoTheme");
function dartvexoThemeAktualisieren(theme) {
    const ausgewaehltesTheme = theme === "light" ? "light" : "dark";
    document.body.dataset.theme = ausgewaehltesTheme;
    localStorage.setItem("dartvexo_theme", ausgewaehltesTheme);
    if (dartvexoTheme) dartvexoTheme.value = ausgewaehltesTheme;
}
const gespeichertesTheme = localStorage.getItem("dartvexo_theme") || "dark";
dartvexoThemeAktualisieren(gespeichertesTheme);
if (dartvexoTheme) dartvexoTheme.addEventListener("change", function () {
    dartvexoThemeAktualisieren(this.value);
});
