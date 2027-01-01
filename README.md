# Reopen

The site behind [reopenmarkets.com](https://reopenmarkets.com/): a report on every US stock market reopen, across the crypto exchanges that trade stock perps.

US stocks close on nights, weekends and holidays. Perpetual futures on those stocks keep trading, and exchanges keep liquidating positions at the perp's price. Reopen records those exchanges and, once the stock is trading again, checks the liquidations it can against where the stock really traded.

## Phantom liquidations

A phantom liquidation is when an exchange closes a trader's position at a price the real stock never hit, from the last close to an hour after it reopens.

We take the mark that triggered each liquidation and compare it with every price the stock traded at from its last close to 10:30am on the day it reopened. That includes after-hours, overnight and premarket trading. If the mark is more than 1% outside those prices, we call the liquidation phantom. Over a weekend, the mark must also be more than 1% outside what Hyperliquid's perps on the stock traded at the night before the open.

We can only tell once the stock has reopened. A phantom liquidation doesn't mean the exchange broke its rules or that its price feed failed.

[See one happen](https://reopenmarkets.com/tour/), minute by minute.

## What's here

| Path | What it is |
|---|---|
| [`daily/<date>/`](daily) | The report on that day's reopen, with its PDF |
| [`weekly/<date>/`](weekly) | The Reopen Weekly for the week that reopen ended |
| `tour/` | One phantom liquidation, step by step |
| `<date>/`, `weekly/<date>/board/` | Older addresses, which send you on to the ones above |

Dates are the day the stock market reopened. Each PDF is `reopen-<date>.pdf`, beside its page.

The easiest way to read them is on [the site](https://reopenmarkets.com/), which lists every report by week.

## Good to know

- A program builds and publishes these pages after each reopen, replacing the last commit each time. Please don't send pull requests: the next publish would overwrite them.
- Dollar figures are positions closed, not trader losses.
- An exchange's own report is private to it and is never published here.
- The code and the recordings aren't in this repository.

Something look wrong, or run an exchange? Message [@kamranwithak](https://x.com/kamranwithak) on X.

Not financial advice. Reopen publishes research on how exchanges liquidate stock perpetuals. Nothing here is a recommendation to buy, sell or hold any asset, or to trade on any exchange.

© 2026 Reopen Markets. All rights reserved.
