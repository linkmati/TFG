# Workspace Rules & Instructions — Sons of the Sky (SOTS) dev

This repository contains the core rulebook and system mechanics for **Sons of the Sky (SOTS)**.

---

## 1. Canonical Google Docs Reference (Source of Truth)

The live design of the corebook is maintained collaboratively in Google Docs. When working on system rules, balance, or updates, agents should check this document for recent modifications:

* **Document Name:** `Core book SOTS (0.13)`
* **Google Doc ID:** `196qhAM0s8gmpKuQBylpfHiZ20ARZVh5sOBsXP2wiPpQ`
* **Google Account (MCP):** `personal`
* **Web Link:** [Core book SOTS (0.13)](https://docs.google.com/document/d/196qhAM0s8gmpKuQBylpfHiZ20ARZVh5sOBsXP2wiPpQ/edit?authuser=personal)
* **Owner:** `germangl2002@gmail.com`
* **Last Modified by:** `matibayrodriguez@gmail.com`

---

## 2. Corebook Update Verification Protocol

Whenever requested to check for updates or before making significant mechanical balance changes, follow these steps:

### Step 1: Check Live Document Metadata
Use the `google-workspace` MCP tool `getDocumentInfo`:
```json
{
  "account": "personal",
  "documentId": "196qhAM0s8gmpKuQBylpfHiZ20ARZVh5sOBsXP2wiPpQ"
}
```
* Note the **`Last Modified`** date and time.
* Compare this timestamp with the date of the local file `Core book SOTS (0.13).md` or the latest git commit (`git log -n 1 -- "Core book SOTS (0.13).md"`).

### Step 2: Inspect Recent Patch Notes / Changes
If the document has been modified more recently than the local repository:
1. Read the end of the document (where version patch notes are added) using `readGoogleDoc`:
   ```json
   {
     "account": "personal",
     "documentId": "196qhAM0s8gmpKuQBylpfHiZ20ARZVh5sOBsXP2wiPpQ",
     "format": "text"
   }
   ```
2. Search for the latest `PATCH: VERSIÓN ...` header to see what classes, attributes, or mechanics were altered.
3. If targeted changes were made to specific sections (e.g. Clases, Atributos, Combate, Arquetipos), read and compare those specific sections.

### Step 3: Update Local Markdown Files
When syncing updates from Google Docs to this repository:
* Synchronize changes into [Core book SOTS (0.13).md](file:///Users/matiasbay/Documents/Obsidian/sots-dev/Core%20book%20SOTS%20%280.13%29.md).
* If combat rules changed, update [SOTS_Combat_Mechanics.md](file:///Users/matiasbay/Documents/Obsidian/sots-dev/SOTS_Combat_Mechanics.md).
* If table of contents, chapters, or index changed, update [SOTS_Corebook_Index_Summary.md](file:///Users/matiasbay/Documents/Obsidian/sots-dev/SOTS_Corebook_Index_Summary.md).

### Step 4: Git Commit & Push
After syncing:
* Review diffs with `git diff`.
* Commit with a descriptive message noting the doc revision date:
  ```bash
  git add "Core book SOTS (0.13).md" SOTS_Combat_Mechanics.md SOTS_Corebook_Index_Summary.md
  git commit -m "docs: sync corebook updates from Google Docs (YYYY-MM-DD)"
  git push origin main
  ```

---

## 3. Game Context Lookup Rules
* **Never assume or hallucinate rules:** Always verify against [SOTS_Corebook_Index_Summary.md](file:///Users/matiasbay/Documents/Obsidian/sots-dev/SOTS_Corebook_Index_Summary.md) and [SOTS_Combat_Mechanics.md](file:///Users/matiasbay/Documents/Obsidian/sots-dev/SOTS_Combat_Mechanics.md).
* Use `grep_search` and `view_file` to locate exact wording in [Core book SOTS (0.13).md](file:///Users/matiasbay/Documents/Obsidian/sots-dev/Core%20book%20SOTS%20%280.13%29.md).
