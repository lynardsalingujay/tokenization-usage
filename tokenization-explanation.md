# Tokenization Script Explanation

## Overview

This script is a **tokenization explorer** — a learning tool that shows how Claude "sees" text. Tokens are chunks Claude uses to read text (roughly 3–4 characters each), and they directly determine your API bill.

---

## Imports & Setup

```ts
import Anthropic from "@anthropic-ai/sdk";
```
Loads the official Anthropic SDK so you can talk to Claude's API.

```ts
const client = new Anthropic();
```
Creates an API client. It automatically reads your `ANTHROPIC_API_KEY` from your environment variables.

---

## Part 1: Tokenization Explorer

### Test Cases

```ts
const testCases = [ ... ]
```

An array of text samples grouped by theme — each has a `label` (what it is) and `text` (the actual string to count tokens for).

| Group | Purpose |
|---|---|
| Plain prose / uppercase / camelCase / snake_case | Same meaning, different formatting — does casing affect token count? |
| TypeScript function vs English description | Does code cost more tokens than prose? |
| Common word / rare word / company name | Familiar words = fewer tokens; rare words get split up |
| Small number / large number / number as words | How numbers are tokenized |

### Printing the Header

```ts
console.log("=== Tokenization Explorer ===\n");
console.log("Input".padEnd(35) + "Tokens".padEnd(10) + ...);
console.log("-".repeat(65));
```

Just formatting — prints a table header with padded columns.

### The Loop

```ts
for (const { label, text } of testCases) {
```
Loops over every test case one by one.

```ts
const response = await client.messages.countTokens({
  model: "claude-opus-4-5",
  messages: [{ role: "user", content: text }],
});
```
Calls Claude's **token counting API** — this does NOT send a real message or cost you output tokens. It just counts how many input tokens the text would use.

```ts
const tokens = response.input_tokens;
const chars = text.length;
const ratio = (chars / tokens).toFixed(1);
```

- `tokens` — how many tokens Claude sees
- `chars` — how many characters the raw string has
- `ratio` — chars ÷ tokens (e.g. `3.5 chars/token`)

```ts
console.log(
  label.padEnd(35) + String(tokens).padEnd(10) + ...
);
```
Prints one formatted row of the table for this test case.

---

## Part 2: Practical Cost Estimation

### The Prompt

```ts
const systemPrompt = `You are an expert TypeScript developer...`;
const userMessage = `Explain the difference between interface and type...`;
```
A realistic prompt pair — a system instruction and a user question.

### Counting Tokens

```ts
const costEstimate = await client.messages.countTokens({
  model: "claude-opus-4-8",
  system: systemPrompt,
  messages: [{ role: "user", content: userMessage }],
});
```
Counts tokens for both the system prompt AND the user message together, **before sending anything**. No output is generated, so no output cost is incurred here.

### Calculating Cost

```ts
const costPer1M = 3.0;
const estimatedCost = (costEstimate.input_tokens / 1_000_000) * costPer1M;
```
Calculates the dollar cost using the formula:

```
tokens ÷ 1,000,000 × $3.00
```

### Printing the Result

```ts
console.log(`System prompt + user message: ${costEstimate.input_tokens} tokens`);
console.log(`Estimated input cost: $${estimatedCost.toFixed(6)}`);
console.log(`(Output tokens billed separately on actual call)`);
```
Prints the token count and estimated cost. The note reminds you this only covers *input* — you'd also pay for whatever Claude responds with.

---

## Entry Point

```ts
exploreTokenization();
```
Calls the function to actually run everything.

---

## Key Takeaway

Tokens are how Claude (and all LLMs) measure text, and they directly determine your API bill. This script helps you build intuition for which kinds of text are "expensive" vs "cheap" to send — and how to estimate costs before making a real API call.
