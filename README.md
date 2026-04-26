# Color Palette Generator 

A quick and simple web tool to generate random color palettes. It features a clean, dark-themed UI to help you easily pick out colors for your next project. 

## What it does

- **Generate Palettes**: Instantly creates a set of 5 random colors with a single click.
- **Format Choices**: You can view the color codes in either **Hex** or **RGB** format depending on what you need.
- **Tone Control**: Looking for a specific vibe? You can filter the generated colors to show only **Light** tones, **Dark** tones, or just mix it up with **All**.
- **Dark Aesthetic**: The interface uses a dark, minimalist design so the generated colors really pop out. 
- **Mobile Ready**: The layout adapts to smaller screens so it looks and works great on phones too.

## Built With

No external libraries, just the core web technologies:
- HTML5
- CSS3 
- Vanilla JavaScript

## How to Run It

This is a pure front-end project. No servers or package managers needed.

1. Download or clone the repository to your computer.
2. Open the project folder.
3. Double-click the `index.html` file to open it in your web browser.
4. Click "Generate Palette" to start!

## Core Concepts Used

- **DOM Manipulation**: Creating `div` elements and applying inline background colors dynamically.
- **Math Logic**: Using `Math.random()` to generate RGB values within specific number ranges to achieve the light/dark tone filters.
- **Data Conversion**: Array mapping and string manipulation to convert standard RGB numbers into Hexadecimal strings.
- **Responsive Layouts**: Using CSS Flexbox for aligning the control panel and making the color card grid responsive.
