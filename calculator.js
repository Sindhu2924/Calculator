const display = document.getElementById("display");
    const buttons = document.querySelectorAll("button");

    // Button click handling
    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        if (btn.classList.contains("clear")) {
          display.value = "";
        } else if (btn.classList.contains("equal")) {
          try {
            display.value = eval(display.value) || "";
          } catch {
            display.value = "Error";
          }
        } else {
          display.value += btn.textContent;
        }
      });
    });

    // Keyboard input handling
    document.addEventListener("keydown", (event) => {
      const allowedKeys = "0123456789+-*/().";
      if (allowedKeys.includes(event.key)) {
        display.value += event.key;
      } else if (event.key === "Enter") {
        try {
          display.value = eval(display.value) || "";
        } catch {
          display.value = "Error";
        }
      } else if (event.key === "Backspace") {
        display.value = display.value.slice(0, -1);
      } else if (event.key.toLowerCase() === "c") {
        display.value = "";
      }
    });