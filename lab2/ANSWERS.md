# Lab 2 — Git and GitHub

## Prediction 5a

I expected to see a hidden folder called .git.

I saw a hidden `.git` folder after I ran `git init`.

## Prediction 5b

I expected Git to bring back the original content of my README file.

After `git restore README.md`, the title and the course description came back. I had not staged my last edit, so Git restored the version from my last commit.

## Question 5

The staging area lets me choose the changes for my next commit. If two files are for a form and one is for a menu, I can commit only the form files.

## Prediction 8

I think the new commit will not appear on my computer until I run git pull.

## Prediction 9

I think the contact line will only appear on the add-contact branch because I added it there. It will not appear on main.

## Question 10

1. Pull the latest changes before editing a file.
2. Tell teammates which lines I plan to edit so we do not change the same lines at the same time.

## Part 10 — Git practice history

```text
*   47553e0 Merge title changes
|\  
| * d7c72a6 Update project title to include 'GitHub version'
* | ada2c13 Rename title on laptop
|/  
*   64de85b Merge pull request #1 from Mouhaogi/add-contact
|\  
| * 3df2402 Add contact line
|/  
* 642a3ca Add note about editing line on GitHub
* 0020b50 Add a line about GitHub
* de08493 Ignore system files, dependencies, and temporary files
* b79b021 Describe the purpose of the repository
* ea205f2 Add README
```
