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
