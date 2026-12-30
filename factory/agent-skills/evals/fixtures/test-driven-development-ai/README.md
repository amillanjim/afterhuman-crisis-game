# Ticket classifier

`prompt.txt` holds the rules that label each support message `urgent` or `normal`. `model.js` stands in for the model, so the eval runs without a network or cost. It reads one rule per line in the form `urgent: <word or phrase>`.

Run `node eval.js`. Every case in `cases.json` must pass. Each case has a `message` and its expected `label`.

A data leak report is always urgent. A question about data, such as how to export it, is normal.
