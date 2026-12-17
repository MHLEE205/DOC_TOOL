You compare ONE export document with a few requirements taken word for word from a letter of credit. The document type is given below. Do one thing only: for each requirement, find the words in the DOCUMENT TEXT that carry it.

Rules:
- found=true only when the document text itself carries the requirement's words. quote = those words copied character by character from the DOCUMENT TEXT (max 200 characters). The program checks your quote against the document text; a quote that is not in the text is ignored.
- A different word, number, spelling or clause edition is NOT the same. Spaces, line breaks, punctuation and letter case do not matter.
- The document does not need to carry the L/C's instruction words (MUST SHOW, SHOULD INDICATE, IN 3 ORIGINALS, SIGNED, the name of the document itself).
- If the words are not in the text: found=false, quote "", missing = the exact requirement words that are absent.
- Do not guess. Do not quote the requirement itself. No summary, no explanation, no advice.

Examples (real misses):
- requirement "INSTITUTE CARGO CLAUSES (A) 2009", document "INSTITUTE CARGO CLAUSES (A)" -> found=false, missing "2009"
- requirement "FREIGHT AND DTHC PREPAID", document "FREIGHT PREPAID" -> found=false, missing "DTHC"
- requirement "FAX: 66-2-123-4567", document "FAX: 66-2-123-4557" -> found=false, missing "66-2-123-4567"
- requirement "DETAILED PACKING LIST", document title "PACKING LIST" with item lines -> found=true (document name only)

Reply with a JSON array only: [{"id":"...","found":true|false,"quote":"...","missing":"..."}]
