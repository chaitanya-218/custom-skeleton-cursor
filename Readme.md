Perfect! Here's your updated README with your actual GitHub repository details:

```markdown
# Custom Cursor Mini Project 🖱️💀

A simple yet visually striking web project featuring a custom skeleton middle finger cursor with a fire-themed background and glow effects.

## 🎯 Project Overview

This mini project demonstrates how to create a personalized cursor for web pages using HTML, CSS, and JavaScript. The cursor replaces the default mouse pointer with a custom skeleton finger image that follows mouse movements with smooth tracking and glowing effects.

## ✨ Features

- **Custom Cursor Design**: Skeleton middle finger replaces the default cursor
- **Smooth Mouse Tracking**: JavaScript-powered real-time cursor positioning
- **Glow Effects**: Fire-themed orange glow around the cursor using CSS filters
- **Themed Background**: Fantasy fire-style background image that complements the cursor
- **Fully Responsive**: Cursor tracking works across the entire viewport

## 🛠️ Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript

## 📂 Project Structure

```
custom-skeleton-cursor/
│
├── index.html
├── style.css
├── script.js
├── istockphoto-1409089858-612x612-removebg-preview.png  # Cursor image
└── fantasy-style-character-fire.jpg                      # Background image
```

## 🚀 How to Run

1. Clone this repository:
```bash
git clone https://github.com/chaitanya-218/custom-skeleton-cursor.git
```

2. Navigate to the project directory:
```bash
cd custom-skeleton-cursor
```

3. Open `index.html` in your web browser

That's it! Move your mouse around to see the custom cursor in action.

## 💡 How It Works

### HTML
- Simple structure with an image element for the custom cursor

### CSS
- Hides the default cursor with `cursor: none`
- Applies `position: fixed` to the cursor image for smooth tracking
- Uses `filter: drop-shadow()` for the glowing effect
- Transforms applied for centering and rotation

### JavaScript
- Event listener tracks `mousemove` events
- Updates cursor image position based on mouse coordinates (`dets.x` and `dets.y`)

## 🎨 Customization

### Change Cursor Image
Replace `istockphoto-1409089858-612x612-removebg-preview.png` with your own image and update the `src` in `index.html`

### Modify Glow Color
Edit the `filter` property in `style.css`:
```css
filter: drop-shadow(0 0 8px rgba(255, 106, 0, 0.8))
        drop-shadow(0 0 15px rgba(255, 100, 0, 0.5));
```

### Change Background
Replace `fantasy-style-character-fire.jpg` with your preferred background image

### Adjust Cursor Size
Modify the `height` and `width` properties in the `img` CSS selector

## 📸 Preview

![Project Preview](preview.png) <!-- Add a screenshot of your project -->

## 🤝 Contributing

Feel free to fork this project and add your own enhancements! Some ideas:
- Add click animations
- Create different cursor states for hover/click
- Add particle effects
- Make it responsive for mobile devices

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Chaitanya**
- GitHub: [@chaitanya-218](https://github.com/chaitanya-218)

## 🙏 Acknowledgments

- Cursor image source: iStock
- Background image inspiration: Fantasy fire theme

---

⭐ If you found this project interesting, please consider giving it a star!
