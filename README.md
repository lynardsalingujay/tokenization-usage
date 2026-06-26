## Running the script in VS Code

### 1. Make sure you have the prerequisites

Open your VS Code terminal and check:

```bash
node --version    # needs v18+
npm --version
```

---

### 2. Set up your project folder

```bash
mkdir tokenization-explorer
cd tokenization-explorer
npm init -y
npm install @anthropic-ai/sdk
```

---

### 3. Configure TypeScript

```bash
npm install -D typescript ts-node @types/node
npx tsc --init
```

---

### 4. Set your API key

```bash
# Mac/Linux
export ANTHROPIC_API_KEY="your_key_here"

# Windows (Command Prompt)
set ANTHROPIC_API_KEY="your_key_here"

# Windows (PowerShell)
$env:ANTHROPIC_API_KEY="your_key_here"
```

You can find your API key at **console.anthropic.com → API Keys**.

---

### 5. Create the file

In VS Code, create a new file called `tokenization.ts` and paste the script into it.

---

### 6. Run it

```bash
npx tsx tokenization.ts
```

You should see the table print out in your terminal.

```
=== Tokenization Explorer ===

Input                              Tokens    Chars     Ratio
-----------------------------------------------------------------
Plain prose                        14        23        1.6 chars/token
Same, uppercase                    17        23        1.4 chars/token
CamelCase identifier               16        17        1.1 chars/token
Snake_case identifier              18        22        1.2 chars/token
TypeScript function                30        68        2.3 chars/token
English equivalent                 22        72        3.3 chars/token
Common word                        8         7         0.9 chars/token
Rare word                          23        45        2.0 chars/token
Your company name                  10        8         0.8 chars/token
Small number                       9         2         0.2 chars/token
Large number                       14        16        1.1 chars/token
Number as words                    16        45        2.8 chars/token

=== Practical Cost Estimation ===

System prompt + user message: 72 tokens
Estimated input cost: $0.000216
(Output tokens billed separately on actual call)
```
