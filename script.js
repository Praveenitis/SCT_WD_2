class Calculator {
    constructor() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldResetScreen = false;
        this.errorMessage = '';
        
        this.initializeElements();
        this.bindEvents();
        this.loadTheme();
    }

    initializeElements() {
        // Display elements
        this.currentOperandElement = document.getElementById('currentOperand');
        this.previousOperandElement = document.getElementById('previousOperand');
        this.errorMessageElement = document.getElementById('errorMessage');
        
        // Theme toggle
        this.themeToggle = document.getElementById('themeToggle');
        
        // All calculator buttons
        this.buttons = document.querySelectorAll('.btn');
    }

    bindEvents() {
        // Button click events
        this.buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleButtonClick(e.target);
            });
        });

        // Keyboard events
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardInput(e);
        });

        // Theme toggle
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
    }

    handleButtonClick(button) {
        const action = button.dataset.action;
        const value = button.dataset.value;

        // Add visual feedback
        this.addButtonPressEffect(button);

        // Handle different button actions
        switch (action) {
            case 'number':
                this.appendNumber(value);
                break;
            case 'decimal':
                this.appendDecimal();
                break;
            case 'operator':
                this.chooseOperation(value);
                break;
            case 'equals':
                this.compute();
                break;
            case 'clear':
                this.clear();
                break;
            case 'delete':
                this.delete();
                break;
            case 'percent':
                this.calculatePercent();
                break;
        }

        this.updateDisplay();
    }

    handleKeyboardInput(e) {
        e.preventDefault();

        // Map keyboard keys to calculator actions
        const keyMappings = {
            '0': { action: 'number', value: '0' },
            '1': { action: 'number', value: '1' },
            '2': { action: 'number', value: '2' },
            '3': { action: 'number', value: '3' },
            '4': { action: 'number', value: '4' },
            '5': { action: 'number', value: '5' },
            '6': { action: 'number', value: '6' },
            '7': { action: 'number', value: '7' },
            '8': { action: 'number', value: '8' },
            '9': { action: 'number', value: '9' },
            '.': { action: 'decimal', value: '.' },
            '+': { action: 'operator', value: '+' },
            '-': { action: 'operator', value: '-' },
            '*': { action: 'operator', value: '*' },
            '/': { action: 'operator', value: '/' },
            'Enter': { action: 'equals', value: '=' },
            '=': { action: 'equals', value: '=' },
            'Escape': { action: 'clear', value: 'AC' },
            'Backspace': { action: 'delete', value: 'DEL' },
            '%': { action: 'percent', value: '%' }
        };

        const mapping = keyMappings[e.key];
        if (mapping) {
            // Simulate button click for visual feedback
            const button = this.findButtonByAction(mapping.action, mapping.value);
            if (button) {
                this.addButtonPressEffect(button);
            }

            // Handle the action
            switch (mapping.action) {
                case 'number':
                    this.appendNumber(mapping.value);
                    break;
                case 'decimal':
                    this.appendDecimal();
                    break;
                case 'operator':
                    this.chooseOperation(mapping.value);
                    break;
                case 'equals':
                    this.compute();
                    break;
                case 'clear':
                    this.clear();
                    break;
                case 'delete':
                    this.delete();
                    break;
                case 'percent':
                    this.calculatePercent();
                    break;
            }

            this.updateDisplay();
        }
    }

    findButtonByAction(action, value) {
        return Array.from(this.buttons).find(button => 
            button.dataset.action === action && button.dataset.value === value
        );
    }

    addButtonPressEffect(button) {
        button.classList.add('btn-pressed');
        setTimeout(() => {
            button.classList.remove('btn-pressed');
        }, 100);
    }

    appendNumber(number) {
        if (this.shouldResetScreen) {
            this.currentOperand = '';
            this.shouldResetScreen = false;
        }

        // Prevent multiple leading zeros
        if (number === '0' && this.currentOperand === '0') return;
        if (number !== '0' && this.currentOperand === '0') {
            this.currentOperand = number;
        } else {
            this.currentOperand += number;
        }

        this.clearError();
    }

    appendDecimal() {
        if (this.shouldResetScreen) {
            this.currentOperand = '0';
            this.shouldResetScreen = false;
        }

        // Prevent multiple decimals
        if (this.currentOperand.includes('.')) return;
        
        if (this.currentOperand === '') {
            this.currentOperand = '0';
        }
        
        this.currentOperand += '.';
        this.clearError();
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        
        if (this.previousOperand !== '') {
            this.compute();
        }

        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.shouldResetScreen = true;
        this.clearError();
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);

        if (isNaN(prev) || isNaN(current)) {
            this.showError('Invalid operation');
            return;
        }

        try {
            switch (this.operation) {
                case '+':
                    computation = prev + current;
                    break;
                case '-':
                    computation = prev - current;
                    break;
                case '*':
                    computation = prev * current;
                    break;
                case '/':
                    if (current === 0) {
                        this.showError('Cannot divide by zero');
                        return;
                    }
                    computation = prev / current;
                    break;
                default:
                    return;
            }

            // Handle very large or small numbers
            if (!isFinite(computation)) {
                this.showError('Result too large or small');
                return;
            }

            this.currentOperand = this.formatNumber(computation);
            this.operation = undefined;
            this.previousOperand = '';
            this.shouldResetScreen = true;
            this.clearError();

        } catch (error) {
            this.showError('Calculation error');
        }
    }

    calculatePercent() {
        if (this.currentOperand === '') return;
        
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) {
            this.showError('Invalid number');
            return;
        }

        try {
            const result = current / 100;
            this.currentOperand = this.formatNumber(result);
            this.shouldResetScreen = true;
            this.clearError();
        } catch (error) {
            this.showError('Percent calculation error');
        }
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldResetScreen = false;
        this.clearError();
    }

    delete() {
        if (this.shouldResetScreen) return;
        
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        
        if (this.currentOperand === '') {
            this.currentOperand = '0';
        }
        
        this.clearError();
    }

    formatNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        
        let integerDisplay;
        
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', {
                maximumFractionDigits: 0
            });
        }
        
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        
        let integerDisplay;
        
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', {
                maximumFractionDigits: 0
            });
        }
        
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        this.currentOperandElement.innerText = this.getDisplayNumber(this.currentOperand);
        
        if (this.operation != null) {
            this.previousOperandElement.innerText = 
                `${this.getDisplayNumber(this.previousOperand)} ${this.getOperationSymbol(this.operation)}`;
        } else {
            this.previousOperandElement.innerText = '';
        }
    }

    getOperationSymbol(operation) {
        const symbols = {
            '+': '+',
            '-': '−',
            '*': '×',
            '/': '÷'
        };
        return symbols[operation] || operation;
    }

    showError(message) {
        this.errorMessage = message;
        this.errorMessageElement.innerText = message;
        this.errorMessageElement.style.display = 'block';
    }

    clearError() {
        this.errorMessage = '';
        this.errorMessageElement.innerText = '';
        this.errorMessageElement.style.display = 'none';
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Update theme button icon
        const icon = this.themeToggle.querySelector('i');
        if (newTheme === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }

    loadTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        // Update theme button icon
        const icon = this.themeToggle.querySelector('i');
        if (savedTheme === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }

    // Input parsing and validation
    parseInput(input) {
        // Remove any non-numeric characters except operators and decimal
        const cleaned = input.replace(/[^0-9+\-*/.%]/g, '');
        
        // Validate the expression
        try {
            // Check for balanced parentheses (if any)
            if ((cleaned.match(/\(/g) || []).length !== (cleaned.match(/\)/g) || []).length) {
                throw new Error('Unbalanced parentheses');
            }
            
            // Check for consecutive operators
            if (/[+\-*/]{2,}/.test(cleaned)) {
                throw new Error('Invalid operator sequence');
            }
            
            return cleaned;
        } catch (error) {
            this.showError('Invalid input format');
            return '';
        }
    }

    // Advanced error handling
    handleCalculationError(error) {
        console.error('Calculation error:', error);
        
        if (error.message.includes('divide by zero')) {
            this.showError('Cannot divide by zero');
        } else if (error.message.includes('overflow')) {
            this.showError('Result too large');
        } else if (error.message.includes('underflow')) {
            this.showError('Result too small');
        } else {
            this.showError('Calculation error');
        }
    }

    // Memory functions (for future enhancement)
    memoryStore() {
        if (this.currentOperand !== '') {
            localStorage.setItem('calculatorMemory', this.currentOperand);
            this.showNotification('Value stored in memory');
        }
    }

    memoryRecall() {
        const memory = localStorage.getItem('calculatorMemory');
        if (memory) {
            this.currentOperand = memory;
            this.shouldResetScreen = true;
            this.updateDisplay();
            this.showNotification('Value recalled from memory');
        }
    }

    memoryClear() {
        localStorage.removeItem('calculatorMemory');
        this.showNotification('Memory cleared');
    }

    showNotification(message) {
        // Create a simple notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--accent-color);
            color: white;
            padding: 10px 20px;
            border-radius: 5px;
            z-index: 1000;
            font-size: 14px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 2000);
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.calculator = new Calculator();
});

// Prevent context menu on calculator
document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.calculator')) {
        e.preventDefault();
    }
});

// Prevent text selection on calculator buttons
document.addEventListener('selectstart', (e) => {
    if (e.target.closest('.calculator')) {
        e.preventDefault();
    }
}); 