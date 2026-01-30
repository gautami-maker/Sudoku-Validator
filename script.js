const gridElement = document.getElementById('grid');
const validateBtn = document.getElementById('validateBtn');
const resetBtn = document.getElementById('resetBtn');
const darkModeBtn = document.getElementById('darkModeBtn');
const result = document.getElementById('result');

for (let i = 0; i < 81; i++) {
    const input = document.createElement('input');

    const row = Math.floor(i / 9);
    const col = i % 9;

    if (
        Math.floor(row / 3) % 2 ===
        Math.floor(col / 3) % 2
    ) {
        input.classList.add('box');
    }

    input.maxLength = 1;

    input.addEventListener('input', () => {
        if (!/^[1-9]$/.test(input.value)) {
            input.value = '';
        }
    });

    gridElement.appendChild(input);
}


function getBoard() {
    const inputs = document.querySelectorAll('#grid input');
    const board = [];

    for (let i = 0; i < 9; i++) {
        board.push([]);
        for (let j = 0; j < 9; j++) {
            board[i][j] = inputs[i * 9 + j].value || '.';
        }
    }
    return board;
}

function clearHighlights() {
    document.querySelectorAll('#grid input').forEach(i => i.classList.remove('error'));
}

function highlight(a, b) {
    const inputs = document.querySelectorAll('#grid input');
    inputs[a].classList.add('error');
    inputs[b].classList.add('error');
}

function isValidRows(board) {
    for (let i = 0; i < 9; i++) {
        const map = {};
        for (let j = 0; j < 9; j++) {
            const v = board[i][j];
            if (v === '.') continue;
            if (map[v] !== undefined) {
                highlight(i * 9 + j, i * 9 + map[v]);
                return false;
            }
            map[v] = j;
        }
    }
    return true;
}

function isValidColumns(board) {
    for (let j = 0; j < 9; j++) {
        const map = {};
        for (let i = 0; i < 9; i++) {
            const v = board[i][j];
            if (v === '.') continue;
            if (map[v] !== undefined) {
                highlight(i * 9 + j, map[v] * 9 + j);
                return false;
            }
            map[v] = i;
        }
    }
    return true;
}

function isValidBoxes(board) {
    for (let r = 0; r < 9; r += 3) {
        for (let c = 0; c < 9; c += 3) {
            const map = {};
            for (let i = 0; i < 3; i++) {
                for (let j = 0; j < 3; j++) {
                    const row = r + i;
                    const col = c + j;
                    const v = board[row][col];
                    if (v === '.') continue;
                    const idx = row * 9 + col;
                    if (map[v] !== undefined) {
                        highlight(idx, map[v]);
                        return false;
                    }
                    map[v] = idx;
                }
            }
        }
    }
    return true;
}

validateBtn.onclick = () => {
    clearHighlights();
    const board = getBoard();

    if (!isValidRows(board)) {
        result.textContent = "Row duplicate found";
        result.className = "invalid";
        return;
    }

    if (!isValidColumns(board)) {
        result.textContent = "Column duplicate found";
        result.className = "invalid";
        return;
    }

    if (!isValidBoxes(board)) {
        result.textContent = "3x3 box duplicate found";
        result.className = "invalid";
        return;
    }

    result.textContent = "Sudoku is Valid ";
    result.className = "valid";
};

resetBtn.onclick = () => {
    document.querySelectorAll('#grid input').forEach(i => {
        i.value = '';
        i.classList.remove('error');
    });
    result.textContent = '';
};

darkModeBtn.onclick = () => {
    document.body.classList.toggle('dark');
    inner = document.body.classList.contains('dark') ? 'Light Mode' : 'Dark Mode';
    darkModeBtn.textContent = inner;
};