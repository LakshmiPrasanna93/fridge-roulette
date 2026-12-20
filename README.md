# Fridge Roulette

Tick what's in your kitchen, press Spin, and cook what it lands on. Every dish is vegetarian, and it only offers what you can make.

[Try it](https://lakshmiprasanna93.github.io/fridge-roulette/)

## How it works

There are 32 dishes, mostly Indian, each with the things it needs and the things that are nice to have. Yours are matched against them, then filtered by the time you've got.

- **The spin isn't quite random.** Dishes that use more of what you have come up more often, so things get used before they go off. You won't get the same dish twice running, unless it's the only one.
- **One smart purchase.** It finds the single ingredient that would open up the most new dishes.
- **Each dish has one line of advice**, on the step that usually goes wrong.

## Choices I made

- **It decides for you.** A list of 12 options is the same problem you walked in with. The full list is there, but folded away.
- **Basics are assumed.** Oil, salt, garlic, ginger and common spices aren't on the shelves, because ticking them every time is a chore.
- **It remembers your kitchen** in your browser, and nowhere else.

## What it can't do

It doesn't know amounts, so "rice" means enough rice. The one-line tips assume you roughly know the dish. Don't rely on it for allergies.

## Run it

Open `index.html`. For the 10 tests, with Node 18 or later:

```bash
node --test
```

To add a dish, add one line to `DISHES` in `engine.js`. A test checks that every ingredient exists on a shelf.

## What I'd add next

- "Use this first", for the spinach that won't last until tomorrow
- A spin for two people with different kitchens
