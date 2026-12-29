# Stocked

A grocery app concept that remembers your list and your diet.

**[Try it](https://adamwilson24.github.io/stocked/)**

<img src="docs/demo.gif" width="300" alt="Demo: tapping Noodles on the shopping list, filtering for gluten-free, and adding rice noodles, which checks them off the list">

## What it does

- **Shopping list** you can open from almost any screen. Items check themselves off when a match goes in your cart.
- **Dietary filters** you set once. Search says how many items were hidden, and why.
- **Cart** that warns you when something doesn't match your diet, and shows how close you are to free delivery.
- **Reorder** past orders, skipping anything that doesn't fit your filters.

## Where it came from

It started as a group project for CS 570, Human-Computer Interaction, at UW-Madison in fall 2026, by Justin Buschke, Lochlainn Whale and Adam Wilson. We interviewed three students while they shopped, sketched two features, built a Figma prototype and tested it with three people.

This version is a later redesign based on that research. It has not been tested with users.

## Run it

Open `index.html` in a browser. There is nothing to install.

| File | What's in it |
|---|---|
| `data.js` | Products, dietary rules and delivery prices |
| `art.js` | Grocery illustrations (SVG) |
| `app.js` | Screens and behavior |
| `app.css` | Styles |

Products, prices and ingredients are made up. No order or payment is ever sent, and nothing is saved between visits.
