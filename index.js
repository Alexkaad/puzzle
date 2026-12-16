const pioches = document.querySelectorAll('.puzzle-pioche .pioche');
const emplacements = document.querySelectorAll('.emplacement');
const zonePioche = document.querySelector('.puzzle-pioche');
let pieceEnCours = null;
const puzzlePiece = document.querySelector('.puzzle-piece');
const reset= document.querySelector('.btn-restart-puzzle');

pioches.forEach(pioche => {
    pioche.addEventListener("dragstart", () => {
        pieceEnCours = pioche;
    });
});

zonePioche.addEventListener("dragover", (e) => e.preventDefault());

zonePioche.addEventListener("drop", (e) => {
    e.preventDefault();
    zonePioche.appendChild(pieceEnCours);
});
reset.addEventListener("click", () => {
    pioches.forEach(pioche => zonePioche.appendChild(pioche));
    puzzlePiece.classList.remove('termine');
})
emplacements.forEach(emplacement => {
    emplacement.addEventListener("dragover", (e) => e.preventDefault());

    emplacement.addEventListener("drop", (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (emplacement.children.length > 0) return;   // case déjà occupée
        emplacement.appendChild(pieceEnCours);
        if (verifierPuzzle()) {
            puzzlePiece.classList.add('termine');
            confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });

        }
    });
});

function verifierPuzzle() {
    return [...emplacements].every(emplacement => {
        const piece = emplacement.firstElementChild;
        return piece !== null && piece.dataset.id === emplacement.dataset.id;
    });
}
