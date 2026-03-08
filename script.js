const display = document.getElementById('display');

const buttons = document.querySelectorAll('.number, .operation');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (value === 'C') {
            display.value = '';
        } else if (value === 'del') {
            display.value = display.value.slice(0, -1);
        } else if (value === '=') {
            try {
                const expression = display.value.replace(/x/g, '*').replace(/÷/g, '/').replace(/%/g, '/100');
                display.value = eval(expression);
            } catch {
                display.value = 'Error';
            }
        } else if (button.classList.contains('number')) {
            display.value += value;
        } else if (button.classList.contains('operation')) {
            const lastChar = display.value.slice(-1);
            if (lastChar && !['+', '-', 'x', '÷', '%'].includes(lastChar)) {
                display.value += ` ${value} `;
            }
        }
    });
});