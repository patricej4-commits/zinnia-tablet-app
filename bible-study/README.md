# King James study Bible

A KJV-only study Bible that installs on phones and tablets and works offline.
Each verse has six sections: Meaning, Original words, Commentary, Scriptures, Life and Notes.

- `data/explain/BOOK.txt` holds our own explanations. One line each:
  - `3:16 plain-English meaning`
  - `~ KJV word|original|how to say it|what it means|why this word|English today|what it opens up here`
  - `> background note`
  - `* life application`
- `data/kjv`, `data/words`, `data/refs`, `data/notes` hold the text, Strong's dictionaries, cross references and commentary.
- `oldwords.js` explains King James words that have changed meaning.
- Notes are stored on each person's own device. My notes has a copy and paste backup.
- After changing any file, raise `VERSION` in `sw.js` so installed phones update.

Explained so far: Psalm 23 and John 3.
