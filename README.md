# Advanced Calculator App

A fully functional, modern calculator web application built with HTML, CSS, and JavaScript. This project demonstrates advanced DOM manipulation, event handling, input parsing, and error handling techniques.

## ✨ Features

### Core Calculator Functions
- **Basic Operations**: Addition, subtraction, multiplication, division
- **Decimal Support**: Full decimal number handling
- **Percentage Calculations**: Convert numbers to percentages
- **Clear & Delete**: AC (All Clear) and DEL (Delete) functionality
- **Chained Operations**: Perform multiple calculations in sequence

### Advanced Features
- **Keyboard Support**: Full keyboard input handling
- **Error Handling**: Comprehensive error detection and user feedback
- **Input Validation**: Robust input parsing and validation
- **Theme Toggle**: Dark/Light mode switching
- **Responsive Design**: Works on all device sizes
- **Visual Feedback**: Button press animations and hover effects

### User Experience
- **Modern UI**: Clean, professional design with smooth animations
- **Real-time Display**: Live calculation display with previous operation history
- **Error Messages**: Clear error notifications for invalid operations
- **Accessibility**: Keyboard navigation and focus management
- **Local Storage**: Theme preference persistence

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software required

### Installation
1. Download or clone the project files
2. Open `index.html` in your web browser
3. Start calculating!

### File Structure
```
calculator-app/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and themes
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 📱 How to Use

### Mouse/Touch Input
- **Numbers**: Click number buttons (0-9)
- **Operators**: Click +, -, ×, ÷ buttons
- **Decimal**: Click . button
- **Equals**: Click = button or press Enter
- **Clear**: Click AC button or press Escape
- **Delete**: Click DEL button or press Backspace
- **Percent**: Click % button

### Keyboard Shortcuts
- **Numbers**: 0-9 keys
- **Operators**: +, -, *, / keys
- **Decimal**: . (period) key
- **Equals**: Enter or = key
- **Clear**: Escape key
- **Delete**: Backspace key
- **Percent**: % key

### Theme Switching
- Click the moon/sun icon in the header to toggle between light and dark themes
- Theme preference is automatically saved

## 🔧 Technical Implementation

### DOM Manipulation
- **Event Delegation**: Efficient event handling for all calculator buttons
- **Dynamic Updates**: Real-time display updates without page refresh
- **Element Selection**: Strategic use of getElementById and querySelector
- **Class Manipulation**: Dynamic CSS class management for visual feedback

### Event Handling
- **Click Events**: Mouse and touch input handling
- **Keyboard Events**: Full keyboard support with preventDefault()
- **Event Bubbling**: Proper event propagation management
- **Visual Feedback**: Button press animations and state changes

### Input Parsing
- **Number Validation**: Proper decimal and integer handling
- **Operator Validation**: Prevents invalid operator sequences
- **Input Sanitization**: Removes invalid characters
- **Format Validation**: Ensures proper mathematical expression format

### Error Handling
- **Division by Zero**: Prevents and handles division by zero errors
- **Invalid Operations**: Detects and reports invalid calculations
- **Overflow/Underflow**: Handles extremely large or small numbers
- **Input Validation**: Validates user input before processing
- **Graceful Degradation**: Continues operation after error recovery

### Arithmetic Operations
- **Precision Handling**: Maintains calculation precision
- **Number Formatting**: Proper display formatting with commas
- **Chained Calculations**: Supports multiple operations in sequence
- **Memory Management**: Efficient memory usage for calculations

## 🎨 Design Features

### Visual Design
- **Modern Interface**: Clean, professional calculator design
- **Color-coded Buttons**: Different colors for different button types
- **Smooth Animations**: Hover effects and button press animations
- **Typography**: Clear, readable fonts with proper sizing
- **Icons**: Font Awesome icons for better visual communication

### Theme System
- **Light Theme**: Clean, bright interface for daytime use
- **Dark Theme**: Easy on the eyes for low-light environments
- **CSS Variables**: Dynamic theme switching with CSS custom properties
- **Persistent Settings**: Theme preference saved in localStorage

### Responsive Design
- **Mobile-first**: Optimized for mobile devices
- **Flexible Layout**: Adapts to different screen sizes
- **Touch-friendly**: Large buttons and touch targets
- **Viewport Optimization**: Proper viewport meta tags

## 🔍 Code Structure

### JavaScript Architecture
```javascript
class Calculator {
    constructor() {
        // Initialize calculator state
    }
    
    // DOM manipulation methods
    initializeElements()
    updateDisplay()
    
    // Event handling methods
    bindEvents()
    handleButtonClick()
    handleKeyboardInput()
    
    // Calculation methods
    compute()
    chooseOperation()
    appendNumber()
    
    // Utility methods
    formatNumber()
    showError()
    toggleTheme()
}
```

### Key Methods Explained

#### `handleButtonClick(button)`
- Processes button clicks with visual feedback
- Routes to appropriate action handlers
- Updates display after each action

#### `handleKeyboardInput(e)`
- Maps keyboard keys to calculator actions
- Prevents default browser behavior
- Provides visual feedback for keyboard input

#### `compute()`
- Performs mathematical calculations
- Handles error cases (division by zero, overflow)
- Updates calculator state after computation

#### `showError(message)`
- Displays user-friendly error messages
- Prevents invalid operations
- Provides clear feedback for debugging

## 🛠️ Customization

### Styling
The calculator uses CSS custom properties for easy customization:
- Change colors in the `:root` variables
- Modify animations and transitions
- Adjust button sizes and spacing
- Customize theme colors

### Functionality
The JavaScript is modular and extensible:
- Add new mathematical operations
- Implement memory functions
- Add scientific calculator features
- Integrate with external APIs

## 📋 Future Enhancements

Potential features for future versions:
- **Scientific Functions**: Trigonometry, logarithms, exponentials
- **Memory Functions**: Store and recall values
- **History**: View calculation history
- **Unit Conversion**: Length, weight, temperature conversions
- **Currency Conversion**: Real-time currency rates
- **Keyboard Shortcuts**: Additional keyboard combinations
- **Export Results**: Save calculations to file
- **Multiple Displays**: Split-screen for complex calculations

## 🧪 Testing

### Manual Testing Checklist
- [ ] All number buttons work correctly
- [ ] All operators function properly
- [ ] Decimal point handling
- [ ] Clear and delete functions
- [ ] Keyboard input support
- [ ] Error handling for invalid operations
- [ ] Theme switching
- [ ] Responsive design on different screen sizes
- [ ] Chained calculations
- [ ] Division by zero error handling

### Browser Compatibility
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## 🤝 Contributing

Feel free to contribute to this project:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Font Awesome for the beautiful icons
- Modern CSS techniques for responsive design
- Local Storage API for theme persistence

---

**Happy Calculating! 🧮** 