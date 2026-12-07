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

## 1. Canonical Google Docs Reference (Source of Truth)

The live design of the corebook is maintained in Google Docs. Any agent given the link can extract the `documentId` directly from the URL (the string between `/d/` and `/edit`):

* **Document Name:** `Core book SOTS (0.14)`
* **Web Link:** [Core book SOTS (0.14)](https://docs.google.com/document/d/196qhAM0s8gmpKuQBylpfHiZ20ARZVh5sOBsXP2wiPpQ/edit?authuser=personal)
* **Extracted Document ID:** `196qhAM0s8gmpKuQBylpfHiZ20ARZVh5sOBsXP2wiPpQ`
* **Google Account (MCP):** `personal`
* **Owner:** `germangl2002@gmail.com`
* **Local source of truth:** [design/Core book SOTS (0.14).md](design/Core%20book%20SOTS%20%280.14%29.md) — the 0.14 beta content is currently authored/verified against this local `.md`; use it whenever the Google Doc lags behind or its ID is still the 0.13 one.

> [!WARNING]
> **TODO (docId pendiente):** the `documentId` above (`196qhAM0s8gmpKuQBylpfHiZ20ARZVh5sOBsXP2wiPpQ`) still points to **`Core book SOTS (0.13)`**. Replace it with the real 0.14 document ID as soon as the 0.14 Google Doc is published/confirmed, and update the Web Link accordingly. Until then, treat the local [design/Core book SOTS (0.14).md](design/Core%20book%20SOTS%20%280.14%29.md) as the authoritative fallback for 0.14 rules.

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
* Compare it against the local file's latest git commit (`git log -n 1 -- "design/Core book SOTS (0.14).md"`).
* If the docId still resolves to the 0.13 document, verify the 0.14 rules against the local `design/Core book SOTS (0.14).md` instead.

### Step 2: Inspect Recent Patch Notes / Changes
If the document is newer than the local repository:
1. Read the relevant section or the end of the document with `readGoogleDoc` (`format: "text"` or `"markdown"`).
2. Locate the latest `PATCH: VERSIÓN ...` section to see what rules, classes, or stats changed.

### Step 3: Update Local Markdown Files (Local Edits Only)
* Apply updates into [design/Core book SOTS (0.14).md](design/Core%20book%20SOTS%20%280.14%29.md).
* If combat rules changed, update [design/SOTS_Combat_Mechanics.md](design/SOTS_Combat_Mechanics.md).
* If chapter layout or index changed, update [design/SOTS_Corebook_Index_Summary.md](design/SOTS_Corebook_Index_Summary.md).

### Step 4: Git Commit & Push
```bash
git add "design/Core book SOTS (0.14).md" design/SOTS_Combat_Mechanics.md design/SOTS_Corebook_Index_Summary.md AGENTS.md .agents/AGENTS.md
git commit -m "docs: sync corebook updates from Google Docs (YYYY-MM-DD)"
git push origin main
```

---

## 4. Game Context Lookup Rules
* **Never assume or hallucinate rules:** Always verify against [design/SOTS_Corebook_Index_Summary.md](design/SOTS_Corebook_Index_Summary.md) and [design/SOTS_Combat_Mechanics.md](design/SOTS_Combat_Mechanics.md).
* Use `grep_search` and `view_file` to locate exact wording in [design/Core book SOTS (0.14).md](design/Core%20book%20SOTS%20%280.14%29.md).

---

## Búsqueda y RAG local (implementado)

Herramientas locales para consultar la documentación sin leer archivos enteros ni usar la nube.

**Cuándo usar cada una**
- `tools/busqueda/buscar.py`: opción por defecto. `indice` genera el JSON de encabezados (~998 entradas); `buscar` hace BM25 léxico en memoria; `rg` busca literal/regex (ripgrep con fallback Python).
- `tools/rag/consultar.py`: preguntas semánticas o cuando el léxico no basta. Híbrido BM25 + rerank por coseno con `bge-m3`; si Ollama no responde, cae a BM25-only con aviso.

**Alcance (ambos):** `design/*.md` 0.14 (excluye 0.13), `BITACORA.md`, `docs/*.md`. **Nunca** indexar código JS/Py ni otros directorios.

**Comandos**
```bash
python tools/busqueda/buscar.py indice
python tools/busqueda/buscar.py buscar "iniciativa" --top 10
python tools/busqueda/buscar.py rg "Vanguardia" -i --glob "*.md"
python tools/rag/corpus.py      # corpus: 20 archivos, ~735 chunks
python tools/rag/indexar.py     # BM25 + vectores bge-m3
python tools/rag/consultar.py "¿Cómo gana RC Vanguardia?" --top 5
python tools/rag/consultar.py "reglas de iniciativa" --bm25-only
```

**Notas:** `tools/rag/indice/` es regenerable y está gitignored (`.gitignore` propio en `tools/rag/`): no commitearlo. Ollama usa `bge-m3` en `localhost:11434` y siempre hay fallback BM25; si falta corpus/índice, `consultar.py` avisa y reconstruye en memoria.
