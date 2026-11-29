---
layout: default
---

# Project Source Control

Select **Git** on the left toolbar in [Project mode](../Projects/) to open **Source Control**. The panel uses Git to track changes to the actual files in your project folder. Install Git and make it available on your system path to use these controls.

**Availability.** The **Git** panel is available in **TinyCAD v4 Desktop Project mode** on Windows, macOS and Linux. TinyCAD Web and TinyCAD v3 have no integrated Source Control panel. Git can also manage saved local drawing files through an external Git client. See [Feature Differences](../Feature-Differences/).

![Source Control panel beside an amplifier schematic with the current branch, saved changes and commit controls](/v4/Images/projects/source-control.png)

*The panel shows saved files under Changes, staged files under Staged Changes, and the current branch above both.*


## Start with an existing repository or create one

- Open a project folder already in a Git repository to see its current branch and changes.
- Choose **Initialize Repository** to start tracking changes in the open project folder.
- To work from an existing remote repository, use **Repository actions → Clone Repository…**. Enter the source and the new folder name, then choose where to create it. TinyCAD opens the cloned folder in Project mode.

## Review and commit changes

1. Save the files you want Git to see. Use **Save All** or **Save open project files** if several tabs have edits.
2. Under **Changes**, use **Stage** beside a file to include it in the next commit. Use **Unstage** under **Staged Changes** to take it out of the commit while keeping the saved edits.
3. Enter a **Commit message**, choose **Review Commit**, then check the staged files and choose **Commit**.

Staging and committing use the saved versions of files. If a tab has further edits, TinyCAD can warn that they are still unsaved. A commit records the staged snapshot in the local repository. Use **Push** when you want to send your commits to the remote.

### Video walkthrough

{% include video-player.html src="/v4/videos/projects/project-source-control.mp4" poster="/v4/Images/projects/source-control.png" caption="Stage a saved README change, review the list of staged files and create a local commit." %}


## Branches, history and remotes

Select **Current branch** to open **Branches**. The **Branch graph** shows how branch histories connect. Under **Local branches**, select a branch and choose **Switch to selected** or **Merge selected into current**. Under **Create a branch**, enter a name to start from the current branch. Save or close unsaved files before operations that can replace files on disk, such as switching branches or pulling changes. If Git reports a conflict, resolve it before committing.

Use **Repository actions → Commit History** to review earlier commits. The same menu provides **Stashes…**, **Worktrees…** and **Publish Branch…** when they apply to the repository.

Open **Synchronize repository** beside the current branch for these actions.

| Action | What it does |
| --- | --- |
| **Fetch** | Updates your view of remote branches without changing your working files. |
| **Pull** | Brings changes from the tracking branch into your local branch. |
| **Push** | Sends local commits to the remote tracking branch. |
| **Sync Changes** | Pulls and then pushes the current branch. |

Set up a remote or publish the branch before using actions that require a tracking branch. Pull updates the local branch only when it can fast-forward. If both branches have new commits, reconcile them in Git before trying again. The incoming and outgoing counts open the corresponding lists of commits.
