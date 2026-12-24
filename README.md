# Fridge Roulette

Tick what's in your kitchen once. Then spin for one dish tonight, or plan the whole week with a shopping list that leaves off what you already have. Every dish is vegetarian.

[Try it](https://lakshmiprasanna93.github.io/fridge-roulette/) · [Plan a week](https://lakshmiprasanna93.github.io/fridge-roulette/week.html)

## Tonight

There are 32 dishes, mostly Indian, each with the things it needs and the things that are nice to have. Yours are matched against them, then filtered by the time you've got.

- **The spin isn't quite random.** Dishes that use more of what you have come up more often, so things get used before they go off. You won't get the same dish twice running, unless it's the only one.
- **One smart purchase.** It finds the single ingredient that would open up the most new dishes.
- **Each dish has one line of advice**, on the step that usually goes wrong.

## This week

Choose how many people, which meals, and how long you'll cook on a weekday. You get seven days of meals and one shopping list with amounts, sorted by where things are in a shop. Keep the meals you like and plan again to change the rest.

- **Your kitchen counts.** Meals that use what you ticked are preferred, and those things are left off the list. You can switch this off.
- **Cook the spinach first.** You shop once, on Sunday. Spinach, okra and mushrooms keep for three days, so they only appear early in the week.
- **No long recipes on weekdays.** Rajma waits for the weekend.
- **Don't repeat.** Repeated meals are avoided first, then the same kind of food two days running.
- **Round up to what shops sell.** Nobody can buy 137 g of peas.

## Choices I made

- **One project, not two.** I first built the week plan as a separate tool. Both ask the same question, "what's for dinner?", and need to know what's in your kitchen, so they now share it.
- **It decides for you.** A list of 12 options is the same problem you walked in with. The full list is there, but folded away.
- **A gap is better than a bad answer.** If nothing fits your limits for the week, the slot says so instead of breaking your rules.
- **It remembers your kitchen** in your browser, and nowhere else.

## How it was made

| | |
|---|---|
| **My contribution** | I chose the problem, decided to merge tonight's dinner and the week plan into one product, and decided what shipped. |
| **Development** | AI-assisted, under my direction. |
| **AI in the product** | **None.** Dishes are matched and planned with rules. |
| **Evidence and docs** | 24 tests. No PRD, and no user testing yet. |

## What it can't do

It doesn't know how much you have, so "rice" means enough rice, both tonight and for the week. Amounts and keeping times are estimates. Don't rely on it for allergies.

Tonight and This week keep separate dish lists, because the week needs amounts for each person. 27 of the 32 dishes in Tonight are also in the week's list.

## Run it

Open `index.html`. For the 24 tests, with Node 18 or later:

```bash
node --test
```

| File | What it holds |
|---|---|
| `engine.js` | Tonight: the kitchen shelves, the dishes and the spin. To add a dish, add one line to `DISHES` |
| `week.js` | This week: meals with amounts for one person, the plan and the shopping list. To add a meal, add one entry to `MEALS` |
| `index.html`, `week.html` | The two pages |

## What I'd add next

- "Use this first", for the spinach that won't last until tomorrow
- Using up leftovers the next day
