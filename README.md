# Priority Task Manager

A smart task management application that ranks tasks based on urgency and importance, helping you focus on what matters most.

![Priority Task Manager](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- **Smart Priority Scoring** - Automatically calculates priority based on urgency and importance
- **Flexible Sorting** - Sort by priority, newest first, or manual order
- **Drag-and-Drop Reordering** - Intuitive task reordering with smooth auto-scroll
- **Visual Analytics** - Real-time chart showing task distribution
- **Local Storage** - All tasks persist in your browser
- **Beautiful UI** - Modern glassmorphism design with smooth animations
- **Responsive Design** - Works seamlessly on all screen sizes

## 🚀 Demo

Simply open `index.html` in your browser - no build process or dependencies required!

## 📸 Screenshots

### Task Dashboard
Beautiful, modern interface with glassmorphism effects and smooth animations.

### Sorting Options
- **Priority**: Automatically sorts by calculated priority score
- **Newest First**: Shows most recently added tasks first
- **Manual Order**: Drag and drop to create your own order

### Priority Calculation
Priority Score = (Urgency × 0.5) + (Importance × 0.5)

## 🛠️ Technologies

- **Pure Vanilla JavaScript** - No frameworks or libraries
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom properties
- **LocalStorage API** - Client-side data persistence
- **Canvas API** - Real-time chart rendering

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/priority-task-manager.git
```

2. Navigate to the project directory:
```bash
cd priority-task-manager
```

3. Open `index.html` in your browser:
```bash
# On Windows
start index.html

# On macOS
open index.html

# On Linux
xdg-open index.html
```

That's it! No build process or npm install required.

## 📖 Usage

### Adding a Task

1. Enter a task title
2. Select a category (Work, Personal, Health, Finance, Education, or Other)
3. Adjust the urgency slider (0-100)
4. Adjust the importance slider (0-100)
5. Click "Add Task" - the priority score is calculated automatically

### Sorting Tasks

Use the dropdown menu to choose your sorting preference:
- **Priority**: Tasks sorted by priority score (highest first)
- **Newest First**: Most recently added tasks appear first
- **Manual Order**: Drag and drop tasks to create your custom order

### Reordering Tasks

- Click and drag any task card to reorder
- Auto-scroll activates when dragging near screen edges
- Automatically switches to "Manual Order" mode when you reorder

### Deleting Tasks

Click the 🗑️ icon on any task card to delete it.

## 🎨 Customization

### Color Scheme

Edit the CSS variables in `style.css` to customize colors:

```css
:root {
    --primary: hsl(220, 90%, 56%);
    --bg-primary: hsl(220, 15%, 10%);
    --text-primary: hsl(0, 0%, 95%);
    /* ... more variables */
}
```

### Priority Thresholds

Modify the priority level thresholds in `script.js`:

```javascript
getPriorityLevel() {
    if (this.priorityScore >= 70) return 'high';
    if (this.priorityScore >= 40) return 'medium';
    return 'low';
}
```

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2025

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🙏 Acknowledgments

- Inspired by the Eisenhower Matrix for task prioritization
- Design influenced by modern glassmorphism trends
- Built with ❤️ using vanilla web technologies

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Enjoy organizing your tasks! 📝✨**
