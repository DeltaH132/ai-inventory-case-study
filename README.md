# The Monday Read · Aaron Caldo

[Explore the demo](https://aaron-caldo-ai-inventory.onrender.com/monday/) · [Read the case study](https://aaron-caldo-ai-inventory.onrender.com/)

Two fictional jackets each missed plan by 339 units. The Puffer Jacket has uneven climate coverage. The Wool-Blend Coat has 12.1 weeks of supply and more inventory coming. Which one belongs in a markdown discussion?

## Reproduce the review

Open monday/index.html in a browser. The page includes all 17 synthetic programs and runs locally. Select Jackets to reconcile the weekly sales gap, inspect program histories and compare climate coverage. Review notes are temporary and downloadable. The question box matches keywords to calculations. AI assisted development. There is no hosted LLM or live company connection.

In the simulator, select last week’s pace, no change in demand and a two-week January delay. The eight-week increase in unmet demand is 18,161 units across four programs. Export the CSV to inspect the 136 weekly rows. On-time and delayed paths use identical demand. Stock starts at stores plus DC. Weekly sales are capped by available units. Unfilled demand expires each week. December receipts land at week 2 and January receipts at week 6 plus the delay. This optimistic pooled model ignores sizes, transit and store constraints.

The optional pooled regression estimates weekly growth from the prior growth rate. Rolling one-week tests across the last three sample weeks yield 160.9 units of mean absolute error versus 210.9 when repeating last week. These 51 synthetic observations offer no evidence of performance in production.

Run `node check.cjs` from the repository root to test the page scripts and inventory accounting across 17 programs, five delays, three sales paces and eleven demand shifts. These checks use a minimal simulated DOM.

## Separate public study

The root page visualizes existing results from DataCo Smart Supply Chain and USAID SCMS. Records may repeat an order. DataCo’s supplied late flag and a calculated gap over one day are distinct measures. The historical SCMS classifier used a random holdout. Test on a later period before using it for forecasting.

Both pages are standalone static HTML. Render publishes main. Keep private files and credentials out of the published directory.

All data is public or made up for the demo. Nothing from my employer. Views are my own.
