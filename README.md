# algebra-a-exams
Επαναληπτικά quiz — Άλγεβρα Α΄ Λυκείου (νεο επικεντρο).

- `quiz.html` — αρχική σελίδα με τα επαναληπτικά quiz· `quiz.html?quiz=<id>` ένα quiz.
- `quizzes/<id>.js` — **μόνο** εκφωνήσεις και επιλογές· `quizzes/list.js` ο κατάλογος.
  Παράγονται από ιδιωτική πηγή (`quiz-src/build.py`, δεν ανεβαίνει εδώ). Οι σωστές απαντήσεις και οι εξηγήσεις
  βρίσκονται μόνο στο `QUIZ_KEYS` του Google Apps Script «Algebra A - Prosomoiwseis».
- `config.js` — η διεύθυνση του Apps Script web app.
- Μία υποβολή ανά μαθητή και quiz· υποβολή πριν το άνοιγμα απορρίπτεται και από το Apps Script.
