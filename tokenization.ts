import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

async function exploreTokenization() {
  const testCases = [
    // Same semantic content, different forms
    { label: "Plain prose", text: "The cat sat on the mat." },
    { label: "Same, uppercase", text: "THE CAT SAT ON THE MAT." },
    { label: "CamelCase identifier", text: "theCatSatOnTheMat" },
    { label: "Snake_case identifier", text: "the_cat_sat_on_the_mat" },

    // Code vs prose
    {
      label: "TypeScript function",
      text: `function greet(name: string): string {\n  return \`Hello, \${name}!\`;\n}`,
    },
    {
      label: "English equivalent",
      text: "A function called greet that takes a name string and returns a greeting.",
    },

    // Rare / compound words
    { label: "Common word", text: "running" },
    { label: "Rare word", text: "pneumonoultramicroscopicsilicovolcanoconiosis" },
    { label: "Your company name", text: "Gentrack" },

    // Numbers
    { label: "Small number", text: "42" },
    { label: "Large number", text: "9999999999999999" },
    { label: "Number as words", text: "nine billion nine hundred ninety-nine million" },
  ];

  console.log("=== Tokenization Explorer ===\n");
  console.log("Input".padEnd(35) + "Tokens".padEnd(10) + "Chars".padEnd(10) + "Ratio");
  console.log("-".repeat(65));

  for (const { label, text } of testCases) {
    const response = await client.messages.countTokens({
      model: "claude-opus-4-5",
      messages: [{ role: "user", content: text }],
    });

    const tokens = response.input_tokens;
    const chars = text.length;
    const ratio = (chars / tokens).toFixed(1);

    console.log(
      label.padEnd(35) +
        String(tokens).padEnd(10) +
        String(chars).padEnd(10) +
        `${ratio} chars/token`
    );
  }

  // Practical: estimate cost before a big prompt
  console.log("\n=== Practical Cost Estimation ===\n");

  const systemPrompt = `You are an expert TypeScript developer. 
  Answer questions clearly and concisely with working code examples.`;

  const userMessage = `Explain the difference between interface and type in TypeScript, 
  with examples of when to use each one.`;

  const costEstimate = await client.messages.countTokens({
    model: "claude-opus-4-8",
    system: systemPrompt,
    messages: [{ role: "user", content: userMessage }],
  });

  // claude-opus-4-5 input pricing: $3 per million tokens (as of mid-2025)
  const costPer1M = 3.0;
  const estimatedCost = (costEstimate.input_tokens / 1_000_000) * costPer1M;

  console.log(`System prompt + user message: ${costEstimate.input_tokens} tokens`);
  console.log(`Estimated input cost: $${estimatedCost.toFixed(6)}`);
  console.log(`(Output tokens billed separately on actual call)`);
}

exploreTokenization();
