const boardEl = document.getElementById("board");
const clearBtn = document.getElementById("clearBtn");

const ICONS = {
  white: { pishak: "♙", tura: "♖", kin: "♘", slon: "♗", ferz: "♕", korol: "♔" },
  black: { pishak: "♟", tura: "♜", kin: "♞", slon: "♝", ferz: "♛", korol: "♚" }
};
let selectedType = "ferz";
let color = "white";
let piecePos = null;

const canPlace = (r) => selectedType !== "pishak" || (color === "white" ? r < 7 : r > 0);

function addRay(moves, r, c, dr, dc) {
  let nr = r + dr, nc = c + dc;
  while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
    moves.push(nr + "," + nc);
    nr += dr;
    nc += dc;
  }
}

function getMoves(type, r, c) {
  const moves = [];
  const pushIfInside = (nr, nc) => {
    if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) moves.push(nr + "," + nc);
  };

  switch (type) {
    case "pishak":
      if (color === "white") {
        pushIfInside(r - 1, c);
        if (r === 6) pushIfInside(r - 2, c);
      } else {
        pushIfInside(r + 1, c);
        if (r === 1) pushIfInside(r + 2, c);
      }
      break;
    case "tura":
      for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) addRay(moves, r, c, dr, dc);
      break;
    case "kin":
      for (const [dr, dc] of [[2,1],[2,-1],[-2,1],[-2,-1],[1,2],[1,-2],[-1,2],[-1,-2]]) pushIfInside(r + dr, c + dc);
      break;
    case "slon":
      for (const [dr, dc] of [[1,1],[1,-1],[-1,1],[-1,-1]]) addRay(moves, r, c, dr, dc);
      break;
    case "ferz":
      for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]) addRay(moves, r, c, dr, dc);
      break;
    case "korol":
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr !== 0 || dc !== 0) pushIfInside(r + dr, c + dc);
        }
      }
      break;
  }
  return moves;
}

function render() {
  boardEl.innerHTML = "";
  if (piecePos && !canPlace(piecePos.r)) piecePos = null;
  const moves = piecePos ? getMoves(selectedType, piecePos.r, piecePos.c) : [];

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const btn = document.createElement("button");
      btn.className = "cell";
      if ((r + c) % 2 === 1) btn.classList.add("dark");
      if (moves.includes(r + "," + c)) btn.classList.add("move");
      if (piecePos && piecePos.r === r && piecePos.c === c) btn.textContent = ICONS[color][selectedType];

      btn.onclick = () => {
        if (!canPlace(r)) return;
        piecePos = { r, c };
        render();
      };
      boardEl.appendChild(btn);
    }
  }
}

document.querySelectorAll("[data-piece]").forEach(btn => {
  btn.onclick = () => { selectedType = btn.dataset.piece; render(); };
});

document.querySelectorAll("[data-color]").forEach(btn => {
  btn.onclick = () => {
    color = btn.dataset.color;
    document.querySelectorAll("[data-color]").forEach(b => b.classList.toggle("active", b === btn));
    render();
  };
});

clearBtn.onclick = () => { piecePos = null; render(); };

render();
