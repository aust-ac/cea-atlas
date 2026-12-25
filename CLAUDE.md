# Rules for anyone changing this repository

This repository is public. Its owner stays anonymous.

- Never put an email address or any personal information in a file, a commit, a commit message, a pull request or an issue. That includes your own address, a no-reply address and `Co-Authored-By` lines.
- Commit as `CEA Atlas` with an empty email: `git -c user.name="CEA Atlas" -c user.email="" commit ...`
- Push commits straight to `main`. Never use GitHub's merge or squash button, or the merge API. GitHub signs those with the account that presses them.
- Before pushing, check: `git log --format='%an <%ae> %cn <%ce>'` shows only `CEA Atlas <>`, and `git grep -E '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}'` finds nothing.
- Screenshots use made-up people and units only.
