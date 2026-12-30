# tomaw FAQ

Frequently asked questions about tomaw, the TypeScript helper for percent stats on measured quantities, with short direct answers.

**Does tomaw modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one quantity at a time where the format allows, so memory stays roughly flat.

**Why only percent stats?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

