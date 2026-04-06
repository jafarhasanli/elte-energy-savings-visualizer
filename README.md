# ELTE Energy Savings Visualizer

An interactive JavaScript project that simulates energy savings across ELTE faculties by adjusting building temperatures with sliders.

The application recalculates energy consumption in real time and updates a simple proportional chart based on the selected temperature values.

---

# Project Overview

This project was built as a front-end JavaScript assignment focused on DOM manipulation, event handling, data attributes, and dynamic style updates.

The interface allows the user to adjust the temperature of multiple faculty buildings using range sliders. Based on these values, the application calculates the current energy consumption of each building and visualizes its proportion in a chart.

The goal is to simulate how lowering building temperatures can reduce total energy consumption.

---

## Preview

![Screen](assets/preview.png)



---

# Features

- Interactive slider controls for multiple buildings
- Real-time recalculation of energy consumption
- Total yearly consumption calculation
- Dynamic building-level current consumption calculation
- Proportional chart updates based on live input
- Data-driven logic using HTML `data-*` attributes
- Clean visual layout with CSS

---

# How It Works

Each building has:

- a temperature slider
- a maximum temperature value
- a `data-consumption` attribute representing last year's energy usage

The application performs the following calculations:

## 1. Total Energy Consumption

It sums the `data-consumption` values of all buildings.

## 2. Current Consumption per Building

For each building:

```
current_consumption = (value / max) * consumption
```

## 3. Chart Update

Each chart label width is calculated as:

```
(current_consumption / total_consumption) * 100%
```

Whenever a slider changes, all values are recalculated and the chart is refreshed instantly.

---

# Technologies Used

* HTML5
* CSS3
* JavaScript (Vanilla JS)

---

# File Structure

```
elte-energy-savings-visualizer/
├── index.html
├── index.css
├── index.js
├── assets/
│   └── preview.png
├── README.md
├── .gitignore
└── LICENSE
```

---

# JavaScript Concepts Demonstrated

This project demonstrates:

* DOM querying
* event handling with `input`
* iterating over multiple elements
* reading custom `data-*` attributes
* dynamic style updates
* real-time UI refresh logic

---

# How to Run

## Option 1: Open directly in browser

Open `index.html` in any modern browser.

## Option 2: Use VS Code Live Server

You can also run the project with the Live Server extension in Visual Studio Code.

---

# Possible Improvements

* Display numerical values directly in the UI instead of only the console
* Show total current consumption on the page
* Highlight buildings with the highest energy usage
* Add animations to chart resizing
* Make the layout more responsive for mobile devices
* Add a target indicator for 25% savings

---

# Academic Context

This project was created as a university JavaScript assignment and focuses on interactive front-end logic and visual feedback..

---

# Author

Jafar Hasanli
Computer Science Student
Eötvös Loránd University (ELTE)
