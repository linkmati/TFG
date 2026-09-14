# Workspace Rules & Instructions — Sons of the Sky (SOTS) dev

This repository contains the core rulebook and system mechanics for **Sons of the Sky (SOTS)**.

---

## ⚠️ STRICT RULE: GOOGLE DOC IS STRICTLY READ-ONLY (NO WRITES/EDITS)

> [!CAUTION]
> **UNDER NO CIRCUMSTANCES should any agent edit, alter, delete, append to, or modify the live Google Document.**
>
> * **STRICTLY PROHIBITED TOOLS:** Never call `editGoogleDoc`, `insertText`, `deleteRange`, `appendToGoogleDoc`, `applyTextStyle`, `applyParagraphStyle`, `insertTable`, `editTableCell`, `deleteDocument`, or any write/edit tool on this document.
> * **READ-ONLY ACCESS ONLY:** Agents are strictly permitted to inspect, read, and pull updates using read-only tools: `getDocumentInfo`, `readGoogleDoc`, `listDocumentTabs`, and search tools.
> * The Google Doc is edited solely by human authors. Changes flow in one direction only: **Google Docs → Local Markdown Files**.

---

## 🤖 OPENCODE DEEPSEEK ROUTER / SWARM PROTOCOL

> [!IMPORTANT]
> **Use the OpenCode DeepSeek router (`http://127.0.0.1:8080`) for swarms ONLY when explicitly requested by the user.**
>
> * **Location & Setup:** Configured at `/Users/matiasbay/Documents/Opencode Deepseek Router`.
> * **Daemon Status:** Managed by LaunchAgent `com.opencode.deepseek-router`, auto-running when T3 Code is active.
> * **Endpoint:** `http://127.0.0.1:8080/v1/chat/completions`
> * **Primary Models:** `deepseek-v4.1-flash`, `deepseek-v4-pro`.
> * **Discipline:** Do NOT spawn DeepSeek swarms or route background swarm tasks through this tunnel unprompted. Use only when the user explicitly triggers or commands it.

---

## 1. Canonical Google Docs Reference (Source of Truth)

The live design of the corebook is maintained in Google Docs. Any agent given the link can extract the `documentId` directly from the URL (the string between `/d/` and `/edit`):

* **Document Name:** `Core book SOTS (0.13)`
* **Web Link:** [Core book SOTS (0.13)](https://docs.google.com/document/d/196qhAM0s8gmpKuQBylpfHiZ20ARZVh5sOBsXP2wiPpQ/edit?authuser=personal)
* **Extracted Document ID:** `196qhAM0s8gmpKuQBylpfHiZ20ARZVh5sOBsXP2wiPpQ`
* **Google Account (MCP):** `personal`
* **Owner:** `germangl2002@gmail.com`

---

## 2. Connecting to Docs via Link (How the LLM Reads It)

When provided with a Google Docs link, the LLM with MCP tools connects by:
1. Parsing the URL to extract the `documentId`:
   $$\text{URL: } \dots\text{/d/}\underbrace{\text{196qhAM0s8gmpKuQBylpfHiZ20ARZVh5sOBsXP2wiPpQ}}_{\text{documentId}}\text{/edit}\dots$$
2. Using the `google-workspace` MCP server with `account: "personal"` to call read-only operations:
   * `getDocumentInfo(account="personal", documentId="...")`
   * `readGoogleDoc(account="personal", documentId="...", format="text"|"markdown")`

---

## 3. Corebook Update Verification Protocol

Follow this protocol to verify and pull updates:

### Step 1: Check Live Document Metadata
Use `getDocumentInfo`:
```json
{
  "account": "personal",
  "documentId": "196qhAM0s8gmpKuQBylpfHiZ20ARZVh5sOBsXP2wiPpQ"
}
```
* Read the **`Last Modified`** timestamp.
* Compare it against the local file's latest git commit (`git log -n 1 -- "Core book SOTS (0.13).md"`).

### Step 2: Inspect Recent Patch Notes / Changes
If the document is newer than the local repository:
1. Read the relevant section or the end of the document with `readGoogleDoc` (`format: "text"` or `"markdown"`).
2. Locate the latest `PATCH: VERSIÓN ...` section to see what rules, classes, or stats changed.

### Step 3: Update Local Markdown Files (Local Edits Only)
* Apply updates into [Core book SOTS (0.13).md](Core%20book%20SOTS%20%280.13%29.md).
* If combat rules changed, update [SOTS_Combat_Mechanics.md](SOTS_Combat_Mechanics.md).
* If chapter layout or index changed, update [SOTS_Corebook_Index_Summary.md](SOTS_Corebook_Index_Summary.md).

### Step 4: Git Commit & Push
```bash
git add "Core book SOTS (0.13).md" SOTS_Combat_Mechanics.md SOTS_Corebook_Index_Summary.md
git commit -m "docs: sync corebook updates from Google Docs (YYYY-MM-DD)"
git push origin main
```

---

## 4. Game Context Lookup Rules
* **Never assume or hallucinate rules:** Always verify against [SOTS_Corebook_Index_Summary.md](SOTS_Corebook_Index_Summary.md) and [SOTS_Combat_Mechanics.md](SOTS_Combat_Mechanics.md).
* Use `grep_search` and `view_file` to locate exact wording in [Core book SOTS (0.13).md](Core%20book%20SOTS%20%280.13%29.md).
