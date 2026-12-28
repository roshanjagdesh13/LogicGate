# LogicGate

**3,356 Logic Valley levels · 89 Premium Problems · 1,446 Job Problems**<br>
An offline Android app for learning algorithms through puzzles. Answers are checked on the device, which also saves progress and notes.

[![LogicGate for Android showing the Two Sum walkthrough and Premium Problems path](docs/LogicGate-cover.png)](docs/LogicGate-cover.png)

*Interface previews from the LogicGate Stitch designs.*

**[Download LogicGate.apk](https://github.com/roshanjagdesh13/LogicGate/raw/HEAD/LogicGate.apk)** · [SHA-256 checksum](LogicGate.apk.sha256)

## Install on Android

Install LogicGate.apk on Android 8 or newer. Choose Update over an existing installation to keep local progress and notes. Uninstalling clears these records. The app and shared installer display the name LogicGate. Android retains version metadata for updates. Open Settings & Sharing from the header or Progress to share only the installer. Keep build/test.jks private for future local updates.

## Screen guide

Open Library → Solved or Progress → View Solved Problems to search wins across Logic Valley, Premium Problems and Job Problems. A completed challenge saves the best stars for each exercise. Multiple wins on the same problem occupy one row per route. Replays move that row to the top. Existing wins without a date remain listed after dated wins. A job problem shared across companies appears once in Jobs. Practice and bookmarks do not count as wins.

The first launch offers a doubling puzzle. Continue Playing opens the current problem from the chapter path. Tap a checkpoint for details, then use Start Playing to choose Practice or Challenge. The Two Sum walkthrough uses 2 and 7, while Pair Detective generates different values for each round. Tap two tiles, check the equation and count the checks in the second step. Practice offers five hints. A challenge awards stars and unlocks the next stop. The completion page includes a solution walkthrough.

Use Library for search, recent activity, saved problems and topic groups. Topic groups are inferred from problem titles. Explore Puzzle Interfaces opens four interactive examples for strings, trees, stacks and matrices. Progress shows local statistics and earned achievements. Settings & Sharing contains the dark theme, motion and text size choices. Preferences are saved separately for each route.

## Job Problems

Open Routes and choose Job Problems. Search by company, bookmark it using the star or find it in Recent. Popular starts with the eight companies featured in the design, followed by remaining companies in descending problem count. The supplied company marks and illustrations are bundled offline. Other companies use a building icon. Open a company and select a problem by title or number. All company problems are open. Combined includes every period once per ID. Scroll the filter strip for period and progress options. The period filters refer to historical lists in the archive. Each company slug is kept intact, even when a company also has a second name. Solve a challenge once to count the same ID across companies. Job progress and notes are independent of other routes.

The supplied archive from https://github.com/harlleybastos/leetcode-premium-questions covers 537 CSVs, 200 company keys, 20,453 source rows, 7,134 company and ID pairs and 1,446 unique IDs. 1,260 reuse LogicGate lessons and 186 have new practice exercises. Across the three routes there are 3,631 distinct IDs. These are original, simplified offline learning exercises. Use the company data for personal educational interview preparation as described in the repository.

jobs/snapshot.json holds the parsed records. jobs/import.ps1 takes the source archive path. Run node jobs/generate.cjs to regenerate job assets after the other two packs. jobs/compare.ps1 takes the same archive to independently check every membership. The import is pinned to the supplied snapshot counts. New datasets require revalidation and stable ID migration before updating progress. Job tests cover 20 rounds per exercise.

## Premium Problems

Open Routes and choose Premium Problems. Use the back arrow to return to the main route. Progress, XP, notes, settings and bookmarks use separate storage on each track. The original track keeps its existing storage keys.

The topic list comes from https://github.com/AkashSingh3031/Complete-LeetCode-Premium-Problems. The snapshot in premium.cjs has 93 numbered directories. Four are duplicate topics (758 maps to 426, 765 to 428, 771 to 431 and 865 to 489). All 89 distinct topics have original offline exercises. Each uses a bounded example or a subproblem. No third-party solution code or problem statements are included.

The new route adds 267 exercises to the 10,070 on the public route. The 707 other premium IDs in the local source index are outside this repository snapshot. To regenerate both datasets run node generate.cjs followed by node premium.cjs. The build runs both automatically.

## Logic Valley

This pack covers 3,356 public levels. The first ten have 32 exercises. For each additional level there are three ways to practice one specific rule.

- Result Builder uses tiles to construct the outcome for multiple boards.
- Match Lab assigns results to inputs. Several boards can share an answer.
- Fault Finder asks players to select all the cards that violate the rule.

These are three forms of reasoning, not three different algorithms. Many exercises isolate a subproblem, use small inputs, or ask for a count instead of an entire solution set. For example the Sudoku lessons use a 4 by 4 grid and the queen lessons use constrained first columns. The exercises do not provide a complete coding judge or a reproduction of any external platform.

Solve one challenge at each stop to advance. A hint switches the round to practice. After three mistakes the current round also becomes practice. Replay with new boards for credit. Best stars determine XP. Completed levels and notes persist locally. Interrupted rounds restart. Old notes for unimplemented numbers remain stored but hidden.

## Development

Run ./build.ps1 in PowerShell from this folder. It uses Node.js, the installed JDK, ANDROID_HOME platform 36 and build tools 37.0.0, and Kotlin 2.3.20 in the Gradle 9.5.0 cache. It compiles the board pack, runs tests, builds, aligns and signs locally. On a new machine the script creates a new test key if missing. Use a secure release key for public distribution.

- generate.cjs and packs/ contain standalone original puzzle solvers and deterministic test-board generators.
- src/Engine.kt contains the first pack, move validation and the sequential progression gates.
- src/Lessons.kt generates challenge rounds from the compiled boards. src/Main.kt contains the native Android UI.
- tests/Tests.kt checks generated rounds and progression, validates label matching and error flags, and cross-checks selected algorithms with independent calculations.
- catalog-source.tsv is a development inventory only. Of 4,152 titles, 3,356 are marked free. IDs 156–159 are premium. The next public ID is 160. Public IDs are separate from internal slots. The final playable ID is 4151.
- The APK packages the full public index in assets/catalog.tsv and the board data. No web navigation is included. Title metadata adapted from Doocs LeetCode Wiki contributors, CC BY-SA 4.0. The index has been reformatted and corrected. License and attribution apply to the adapted index.

No physical device UI, sharing, installation, learning efficacy or low-memory benchmark has been verified.


Run ./verify.ps1 and ./check-release.ps1 after building to check the signed package and its embedded data. If LogicGate-v0.7.apk is available alongside it, the scripts also compare signing certificates and all seven game data files. A fresh local key cannot update an existing installation signed with the original key.

The build checks all public IDs and validates the board format. Independent solvers check a sample of answers. The JVM tests generate 200 rounds per public and premium exercise and 20 rounds per Job Problems exercise. These checks do not establish that every puzzle rule and answer is correct.


## Checking answers

Answers are checked on the device. A correct intermediate step shows the submitted answer and waits for Next Step. Incorrect answers show a clue and Try Again. Reading these messages is excluded from the round timer. The final screen shows Congratulations! You solved it! and confirms whether the round was a challenge saved to Solved or practice. Open Why it works to review the accepted answers.
