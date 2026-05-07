# 🧮 Calculator Project | The Odin Project

![Live Demo](https://img.shields.io/badge/demo-online-green.svg)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

A fully functional on-screen calculator web application. This is the final project of the **Fundamentals** section in [The Odin Project](https://www.theodinproject.com/) curriculum. It combines HTML, CSS, and JavaScript to create a robust tool that handles basic arithmetic operations, chained calculations, and includes a user-friendly interface with full keyboard support.

**Live Demo:** [https://sercadel.github.io/calculator-project/](https://sercadel.github.io/calculator-project/)

**GitHub Repository:** [https://github.com/sercadel/calculator-project](https://github.com/sercadel/calculator-project)

## ✨ Features

### Core Functionality
- **Basic Operations:** Addition, subtraction, multiplication, and division.
- **Chained Calculations:** Automatically evaluates previous results when a new operator is pressed. For example: `12 + 7 - 1 = 18`.
- **Decimal Support:** Allows floating-point numbers and prevents multiple decimals in a single number.
- **Error Handling:** 
  - Prevents division by zero with a snarky error message.
  - Handles invalid operations gracefully without crashing.
- **Smart Rounding:** Long decimals are rounded to a maximum of 6 decimal places to prevent display overflow.
- **Input Limits:** The display prevents excessively long numbers by switching to scientific notation when necessary.

### User Interface & Experience
- **Clean & Modern Design:** A visually appealing layout with gradients and smooth button feedback.
- **Responsive Layout:** Adapts to different screen sizes (desktop, tablet, mobile).
- **Mouse & Touch Support:** Fully usable with mouse clicks or finger taps.
- **Full Keyboard Support:** All calculator functions can be accessed via keyboard keys (see table below).

## ⌨️ Keyboard Support

| Key(s)                | Action                   |
| --------------------- | ------------------------ |
| `0-9`                 | Enter numbers            |
| `+` `-` `*` `/`       | Set operator             |
| `Enter` or `=`        | Calculate result         |
| `Backspace`           | Delete last digit        |
| `Escape`, `C`, `c` or `Delete` | Clear everything (Reset) |
| `.`                   | Insert decimal point     |

## 🚀 Live Demo

Check out the live version of the calculator here:  
➡️ [**https://sercadel.github.io/calculator-project/**](https://sercadel.github.io/calculator-project/)

Try these examples:
1. **Simple addition:** `25 + 17 = 42`
2. **Chained operation:** `12 + 7 - 1 = 18`
3. **Multiplication with decimal:** `3.5 × 2 = 7`
4. **Division by zero:** `5 / 0 = ERROR: You shall not divide by zero, human 🧐`

## 📦 Installation & Local Usage

To run this project locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone git@github.com:sercadel/calculator-project.git
   cd calculator-project
   ```

2. **Open the project:**
   - Simply double-click the `index.html` file in your file browser.
   - Or use a local development server (e.g., with VS Code Live Server or Python):
     ```bash
     # Python 3
     python -m http.server 8000
     # Then visit http://localhost:8000
     ```

## 🧪 Testing & Edge Cases

The calculator has been tested against the following scenarios:

- ✅ Division by zero.
- ✅ Multiple consecutive operators (e.g., `5 + - * 3` uses the last operator `*`).
- ✅ Unsanitized decimal usage (only one decimal allowed per number).
- ✅ Using `=` with incomplete data (e.g., `5 + =` results in `10`).
- ✅ Backspace functionality in all states.
- ✅ Clearing (`C`) during an operation or after a result.
- ✅ Starting a new calculation after pressing `=` (display resets appropriately).
- ✅ Keyboard input handling (no conflicts with browser shortcuts).

## 🗂️ Project Structure

```
calculator-project/
├── index.html      # Main HTML structure and calculator buttons
├── style.css       # Styling, layout, and responsive design
├── script.js       # All calculator logic (operations, state, keyboard)
└── README.md       # Project documentation (this file)
```

## 🛠️ Technologies Used

- **HTML5:** Semantic markup for the calculator interface.
- **CSS3:** 
  - CSS Grid and Flexbox for button layout.
  - Gradients, hover effects, and transitions for visual feedback.
  - Media queries for responsive design.
- **JavaScript (ES6+):** 
  - Pure functions for math operations.
  - State management (`firstNumber`, `secondNumber`, `currentOperator`).
  - Event listeners for mouse/keyboard input.
  - Error handling and edge-case validation.

## 📚 What I Learned

Building this calculator helped solidify core JavaScript concepts:

- **Managing application state:** Knowing when to update `firstNumber`, `secondNumber`, and `currentOperator`.
- **Implementing chained operations:** Detecting a second operator and evaluating the pending operation.
- **Input validation:** Preventing invalid states (multiple decimals, operators without numbers, etc.).
- **Handling edge cases:** Division by zero, rounding long decimals, and limiting display length.
- **Keyboard events:** Mapping physical keys (like `Enter`, `Backspace`) to custom functions.
- **DOM manipulation:** Updating the display dynamically and responding to user interactions.

## 🔮 Future Improvements (Ideas)

Although the project meets all requirements, here are some ideas for extra features:

- Add more operations: `%` (percentage), `√` (square root), `x²`, etc.
- Implement memory buttons (M+, M-, MR, MC).
- Add a calculation history log.
- Create a dark/light mode toggle.
- Include subtle sound effects for button clicks.
- Add smooth animations for the display and buttons.

## 🤝 Contributing

This is a personal project for learning purposes. However, if you have suggestions or find an issue, feel free to:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📄 License

This project is part of [The Odin Project](https://www.theodinproject.com/) curriculum. It is open-source and available for educational purposes.

## 🙏 Acknowledgements

- [The Odin Project](https://www.theodinproject.com/) for the comprehensive curriculum and project idea.
- [MDN Web Docs](https://developer.mozilla.org/) for excellent JavaScript, HTML, and CSS references.
- The TOP community on Discord for support and inspiration.

## 📬 Contact

You can find me on GitHub: [sercadel](https://github.com/sercadel)

---

**Made with ❤️ as part of [The Odin Project](https://www.theodinproject.com/)**

⭐ **If you found this project useful, please consider giving it a star on GitHub!**