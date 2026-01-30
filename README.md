# 🧩 Sudoku Validator (JavaScript)

A logic-focused **Sudoku Validator** built using **HTML, CSS, and Vanilla JavaScript**.  
This application checks whether a given 9×9 Sudoku grid is **valid** by verifying **rows, columns, and 3×3 sub-grids**, without attempting to solve the puzzle.

---

## ✨ Features

- ✅ Validates Sudoku rules:
  - Rows
  - Columns
  - 3×3 sub-grids
- 🎯 Highlights invalid cells visually
- 🌙 Dark mode toggle
- 🔄 Reset board functionality
- 🚫 Restricts input to digits 1–9 only
- ⚡ Built with pure JavaScript (no libraries)

---

## 🧠 How It Works

1. User enters numbers into the 9×9 grid.
2. On clicking **Validate**:
   - The grid is converted into a 2D array.
   - Rows, columns, and sub-grids are checked for duplicates.
   - Invalid cells are highlighted.
3. A success or error message is displayed.
4. **Reset** clears the board.
5. **Dark Mode** toggles the UI theme.

---

## 🛠 Tech Stack

- **HTML5** — structure  
- **CSS3** — styling & dark mode  
- **JavaScript (ES6)** — logic & DOM manipulation  

---

## 📂 Project Structure

sudoku-validator/
│
├── index.html
├── style.css
└── script.js
