/* Επαναληπτικό quiz 1 — Πράξεις και διάταξη — Άλγεβρα Α΄, διαγώνισμα 7/1/2027
   Μόνο εκφωνήσεις, επιλογές και σχήματα. Οι σωστές απαντήσεις και οι εξηγήσεις βρίσκονται ΜΟΝΟ στο Google Apps Script.
   Παράγεται αυτόματα (build.py) — μην το διορθώνεις με το χέρι. */
window.QUIZZES = window.QUIZZES || {};
window.QUIZZES["epan-jan-praxeis"] = {
 "id": "epan-jan-praxeis",
 "title": "Επαναληπτικό quiz 1 — Πράξεις και διάταξη",
 "subtitle": "Για το διαγώνισμα της Πέμπτης 7/1",
 "opens": "2027-01-04T00:00:00+02:00",
 "sections": [
  {
   "title": "Θέμα Α — Πολλαπλής επιλογής",
   "intro": [],
   "groups": [
    {
     "title": "",
     "intro": [],
     "items": [
      {
       "id": "A1",
       "label": "1",
       "type": "choice",
       "stem": "Για κάθε \\(\\alpha,\\beta\\in\\mathbb{R}\\) η παράσταση \\((\\alpha+\\beta)^2\\) ισούται με",
       "options": [
        "\\(\\alpha^2+\\beta^2\\)",
        "\\(\\alpha^2+\\alpha\\beta+\\beta^2\\)",
        "\\(\\alpha^2+2\\alpha\\beta+\\beta^2\\)",
        "\\(\\alpha^2-2\\alpha\\beta+\\beta^2\\)"
       ]
      },
      {
       "id": "A2",
       "label": "2",
       "type": "choice",
       "stem": "Η παράσταση \\(\\alpha^2-\\beta^2\\) γράφεται",
       "options": [
        "\\((\\alpha-\\beta)(\\alpha+\\beta)\\)",
        "\\((\\alpha-\\beta)^2\\)",
        "\\((\\alpha+\\beta)^2\\)",
        "\\(\\alpha(\\alpha-\\beta^2)\\)"
       ]
      },
      {
       "id": "A3",
       "label": "3",
       "type": "choice",
       "stem": "Αν \\(\\alpha<\\beta\\), τότε",
       "options": [
        "\\(\\alpha-3>\\beta-3\\)",
        "\\(\\alpha-3=\\beta-3\\)",
        "\\(3-\\alpha<3-\\beta\\)",
        "\\(\\alpha-3<\\beta-3\\)"
       ]
      },
      {
       "id": "A4",
       "label": "4",
       "type": "choice",
       "stem": "Αν \\(\\alpha<\\beta\\), τότε",
       "options": [
        "\\(-2\\alpha<-2\\beta\\)",
        "\\(-2\\alpha>-2\\beta\\)",
        "\\(-2\\alpha=-2\\beta\\)",
        "\\(2\\alpha>2\\beta\\)"
       ]
      },
      {
       "id": "A5",
       "label": "5",
       "type": "choice",
       "stem": "Αν \\(0<\\alpha<\\beta\\), τότε",
       "options": [
        "\\(\\dfrac1\\alpha>\\dfrac1\\beta\\)",
        "\\(\\dfrac1\\alpha<\\dfrac1\\beta\\)",
        "\\(\\dfrac1\\alpha=\\dfrac1\\beta\\)",
        "\\(\\dfrac1\\alpha<0\\)"
       ]
      },
      {
       "id": "A6",
       "label": "6",
       "type": "choice",
       "stem": "Η δύναμη \\((-2)^3\\) ισούται με",
       "options": [
        "\\(8\\)",
        "\\(-6\\)",
        "\\(-8\\)",
        "\\(6\\)"
       ]
      },
      {
       "id": "A7",
       "label": "7",
       "type": "choice",
       "stem": "Η δύναμη \\(2^{-3}\\) ισούται με",
       "options": [
        "\\(-8\\)",
        "\\(-6\\)",
        "\\(-\\dfrac18\\)",
        "\\(\\dfrac18\\)"
       ]
      },
      {
       "id": "A8",
       "label": "8",
       "type": "choice",
       "stem": "Αν \\(\\alpha\\cdot\\beta>0\\), τότε οι αριθμοί \\(\\alpha\\) και \\(\\beta\\)",
       "options": [
        "είναι ετερόσημοι.",
        "είναι ομόσημοι.",
        "είναι και οι δύο θετικοί.",
        "είναι αντίθετοι."
       ]
      },
      {
       "id": "A9",
       "label": "9",
       "type": "choice",
       "stem": "Για κάθε \\(\\alpha,\\beta\\in\\mathbb{R}\\) ισχύει",
       "options": [
        "\\(\\alpha^2+\\beta^2\\geq2\\alpha\\beta\\)",
        "\\(\\alpha^2+\\beta^2\\leq2\\alpha\\beta\\)",
        "\\(\\alpha+\\beta\\geq2\\alpha\\beta\\)",
        "\\(\\alpha^2+\\beta^2=2\\alpha\\beta\\)"
       ]
      },
      {
       "id": "A10",
       "label": "10",
       "type": "choice",
       "stem": "Αν \\(\\alpha>0\\) και \\(\\beta<0\\), τότε το \\(\\alpha\\cdot\\beta\\) είναι",
       "options": [
        "θετικό.",
        "μηδέν.",
        "αρνητικό.",
        "θετικό ή αρνητικό, ανάλογα με τους αριθμούς."
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Θέμα Α — Σωστό / Λάθος",
   "intro": [],
   "groups": [
    {
     "title": "",
     "intro": [],
     "items": [
      {
       "id": "A11",
       "label": "11",
       "type": "tf",
       "stem": "Αν \\(\\alpha^2=\\beta^2\\), τότε \\(\\alpha=\\beta\\)."
      },
      {
       "id": "A12",
       "label": "12",
       "type": "tf",
       "stem": "Αν \\(\\alpha<\\beta\\) και \\(\\gamma<\\delta\\), τότε \\(\\alpha+\\gamma<\\beta+\\delta\\)."
      },
      {
       "id": "A13",
       "label": "13",
       "type": "tf",
       "stem": "Αν \\(\\alpha<\\beta\\) και \\(\\gamma<\\delta\\), τότε \\(\\alpha-\\gamma<\\beta-\\delta\\)."
      },
      {
       "id": "A14",
       "label": "14",
       "type": "tf",
       "stem": "Για κάθε \\(\\alpha\\in\\mathbb{R}\\) ισχύει \\(\\alpha^2\\geq0\\)."
      },
      {
       "id": "A15",
       "label": "15",
       "type": "tf",
       "stem": "Αν \\(\\alpha^2+\\beta^2=0\\), τότε \\(\\alpha=\\beta=0\\)."
      },
      {
       "id": "A16",
       "label": "16",
       "type": "tf",
       "stem": "Για κάθε \\(\\alpha,\\beta\\in\\mathbb{R}\\) ισχύει \\((\\alpha+\\beta)^2=\\alpha^2+\\beta^2\\)."
      },
      {
       "id": "A17",
       "label": "17",
       "type": "tf",
       "stem": "Αν \\(0<\\alpha<1\\), τότε \\(\\alpha^2<\\alpha\\)."
      },
      {
       "id": "A18",
       "label": "18",
       "type": "tf",
       "stem": "Αν \\(\\alpha<\\beta\\), τότε \\(\\alpha^2<\\beta^2\\)."
      }
     ]
    }
   ]
  },
  {
   "title": "Θέμα Β — Επιλογή και αιτιολόγηση",
   "intro": [],
   "groups": [
    {
     "title": "",
     "intro": [
      "Επιλέγεις τη σωστή απάντηση εδώ και γράφεις την αιτιολόγηση στο τετράδιό σου."
     ],
     "items": [
      {
       "id": "A19",
       "label": "19",
       "type": "choice",
       "stem": "Αν \\(2<x<5\\) και \\(1<y<3\\), τότε",
       "options": [
        "\\(2<x+y<5\\)",
        "\\(3<x+y<15\\)",
        "\\(1<x+y<8\\)",
        "\\(3<x+y<8\\)"
       ]
      },
      {
       "id": "A20",
       "label": "20",
       "type": "choice",
       "stem": "Με τα δεδομένα της ερώτησης 19, ισχύει",
       "options": [
        "\\(1<x-y<2\\)",
        "\\(-1<x-y<4\\)",
        "\\(-1<x-y<2\\)",
        "\\(1<x-y<4\\)"
       ]
      },
      {
       "id": "A21",
       "label": "21",
       "type": "choice",
       "stem": "Για \\(x\\neq3\\), η παράσταση \\(\\dfrac{x^2-9}{x-3}\\) ισούται με",
       "options": [
        "\\(x-3\\)",
        "\\(x+9\\)",
        "\\(x+3\\)",
        "\\(3\\)"
       ]
      },
      {
       "id": "A22",
       "label": "22",
       "type": "choice",
       "stem": "Αν \\(\\alpha>1\\), τότε η παράσταση \\(\\alpha^2-\\alpha\\) είναι",
       "options": [
        "θετική.",
        "αρνητική.",
        "μηδέν.",
        "μικρότερη από \\(\\alpha\\)."
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Θέμα Γ — Παράσταση",
   "intro": [],
   "groups": [
    {
     "title": "",
     "intro": [
      "Δίνεται η παράσταση \\(A=(x+2)^2-(x-2)^2\\), \\(x\\in\\mathbb{R}\\)."
     ],
     "items": [
      {
       "id": "A23",
       "label": "23",
       "type": "choice",
       "stem": "Η \\(A\\) απλοποιείται στη μορφή",
       "options": [
        "\\(A=2x^2+8\\)",
        "\\(A=8x\\)",
        "\\(A=8\\)",
        "\\(A=4x\\)"
       ]
      },
      {
       "id": "A24",
       "label": "24",
       "type": "choice",
       "stem": "Για \\(x=-\\dfrac34\\) η τιμή της \\(A\\) είναι",
       "options": [
        "\\(6\\)",
        "\\(-3\\)",
        "\\(-\\dfrac32\\)",
        "\\(-6\\)"
       ]
      },
      {
       "id": "A25",
       "label": "25",
       "type": "choice",
       "stem": "Αν \\(1<x<2\\), τότε",
       "options": [
        "\\(1<A<2\\)",
        "\\(9<A<10\\)",
        "\\(8<A<16\\)",
        "\\(8<A<10\\)"
       ]
      },
      {
       "id": "A26",
       "label": "26",
       "type": "choice",
       "stem": "Η \\(A\\) είναι θετική αν και μόνο αν",
       "options": [
        "\\(x>0\\)",
        "\\(x>2\\)",
        "\\(x<0\\)",
        "\\(x>-2\\)"
       ]
      }
     ]
    }
   ]
  }
 ]
};
