# Maximizing Cursor IDE for Split-Pay Agent Development

## 🎯 Leveraging Cursor's Agent Skills Structure

Your project is set up with Cursor's Agent Skills standard, which means Cursor's AI understands your project structure automatically.

### 1. **Use the SKILL.md as Your "Brain"**

The `.cursor/skills/split-pay/SKILL.md` file is your agent's "brain" that Cursor reads:

**How to use it:**
- **In Chat**: Reference it directly: "According to SKILL.md, implement the parser.ts script"
- **In Composer**: The AI automatically knows your workflow from SKILL.md
- **Update it**: When adding new capabilities, update SKILL.md first, then ask Cursor to implement

**Example prompts:**
```
"Based on SKILL.md, implement the parser.ts script for receipt parsing"
"Add a new script for calculating bill splits and update SKILL.md"
```

### 2. **Cursor Chat Commands**

Use these patterns for maximum effectiveness:

#### **Context-Aware Requests**
```
"Implement parser.ts using OpenAI GPT-4o as specified in SKILL.md"
"Create x402-pay.ts following the input/output format in SKILL.md"
```

#### **Multi-File Operations**
```
"Update identity.ts to use the new Celo client from lib/celo-client.ts"
"Refactor all scripts to use zod schemas for validation"
```

#### **Architecture Questions**
```
"How should I structure the payment flow according to Celo Agent Skills?"
"What's the best way to handle errors in the x402 payment script?"
```

### 3. **Using Cursor Composer**

Composer is perfect for multi-file changes:

**Best practices:**
1. **Select related files** before opening Composer
2. **Reference SKILL.md** in your request
3. **Be specific** about the workflow you want

**Example:**
```
"Implement the complete bill splitting workflow:
1. Parse receipt (parser.ts)
2. Lookup users (identity.ts) 
3. Calculate splits
4. Send payments (x402-pay.ts)
Reference SKILL.md for the exact interfaces"
```

### 4. **Inline AI Assistance**

**Cmd+K (Mac) / Ctrl+K (Windows)** for quick edits:
- Select code → Cmd+K → "Add error handling"
- Select function → Cmd+K → "Add zod validation"
- Select import → Cmd+K → "Use the shared Celo client instead"

### 5. **Codebase-Aware Development**

Cursor understands your project structure:

**What Cursor knows automatically:**
- ✅ Your `lib/` utilities (celo-client.ts, create-wallet.ts)
- ✅ Your script structure in `skills/split-pay/scripts/`
- ✅ Your ERC-8004 metadata in `agent-card.json`
- ✅ Your TypeScript config and dependencies

**How to leverage this:**
```
"Use the existing getAgentByUsername function from identity.ts"
"Follow the same pattern as buildRegisterAgentTx for the payment script"
"Import from lib/celo-client.ts like identity.ts does"
```

### 6. **Agent Development Workflow**

#### **Step 1: Define in SKILL.md**
Update SKILL.md with new capabilities, then:
```
"Implement the features I just added to SKILL.md"
```

#### **Step 2: Implement Scripts**
```
"Create parser.ts following the spec in SKILL.md"
```

#### **Step 3: Wire Everything Together**
```
"Update agent.ts to orchestrate all scripts according to SKILL.md workflow"
```

### 7. **Advanced Cursor Features**

#### **A. Codebase Search (Cmd+Shift+F)**
- Search for patterns: "How do we handle Address types?"
- Find usages: "Where is celoPublicClient used?"

#### **B. Terminal Integration**
Cursor's terminal understands your project:
```bash
npm run create-wallet  # Cursor knows this script
npm run dev            # Cursor can help debug errors
```

#### **C. File Tree Context**
- Right-click files → "Explain this file"
- Right-click functions → "Add documentation"
- Select imports → "Find all usages"

### 8. **Project-Specific Tips**

#### **For Blockchain Development:**
```
"Add proper error handling for failed Celo transactions"
"Use viem's Address type for all wallet addresses"
"Add transaction receipt logging"
```

#### **For Agent Orchestration:**
```
"Implement the workflow from SKILL.md in agent.ts"
"Add retry logic for failed identity lookups"
"Create a state machine for the bill splitting flow"
```

#### **For Testing:**
```
"Create test fixtures for mock receipts"
"Add unit tests for the identity lookup function"
"Mock the Celo client for testing"
```

### 9. **Cursor Settings to Enable**

In Cursor Settings (Cmd+,):

1. **Enable TypeScript strict mode** (already in tsconfig.json)
2. **Enable inline suggestions** (Cmd+K)
3. **Enable codebase indexing** (helps with large codebases)
4. **Enable multi-file editing** (for Composer)

### 10. **Quick Reference Commands**

| Action | Shortcut | Use Case |
|--------|----------|----------|
| Chat | Cmd+L | Ask questions, get help |
| Composer | Cmd+I | Multi-file changes |
| Inline Edit | Cmd+K | Quick code changes |
| Explain | Right-click → Explain | Understand code |
| Generate | Cmd+K on empty line | Generate new code |

### 11. **Example Workflow: Adding a New Feature**

**Scenario**: Add receipt validation

1. **Update SKILL.md**:
   ```
   "Add a validation step to the parser workflow in SKILL.md"
   ```

2. **Create validation schema**:
   ```
   "Create a zod schema for parsed receipts in lib/receipt-schema.ts"
   ```

3. **Update parser.ts**:
   ```
   "Add validation using the receipt schema to parser.ts"
   ```

4. **Test it**:
   ```
   "Add error handling for invalid receipts in parser.ts"
   ```

### 12. **Debugging with Cursor**

**Ask Cursor to help debug:**
```
"Explain why this transaction is failing"
"Add logging to trace the payment flow"
"Help me debug the identity lookup error"
```

**Cursor can:**
- Explain error messages
- Suggest fixes
- Add debugging code
- Trace execution flow

### 13. **Documentation Generation**

```
"Generate JSDoc comments for all exported functions"
"Create API documentation for the identity.ts module"
"Add usage examples to README.md"
```

### 14. **Refactoring**

```
"Refactor identity.ts to use async/await consistently"
"Extract common error handling into lib/errors.ts"
"Update all scripts to use the new error handling pattern"
```

## 🚀 Pro Tips

1. **Keep SKILL.md updated** - It's Cursor's primary context source
2. **Use descriptive prompts** - Reference files and functions by name
3. **Leverage existing code** - Ask Cursor to follow existing patterns
4. **Iterate in small steps** - Use Cmd+K for quick changes, Composer for larger refactors
5. **Ask for explanations** - "Why does this code work?" helps you learn

## 📚 Resources

- Your SKILL.md: `.cursor/skills/split-pay/SKILL.md`
- Project README: `README.md`
- Cursor Rules: `.cursorrules` (this helps guide AI behavior)

---

**Remember**: Cursor's AI is most effective when it understands your project structure. Your Agent Skills setup makes this automatic! 🎉
