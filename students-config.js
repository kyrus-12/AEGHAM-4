/* =====================================================================
   STUDENTS-CONFIG.JS  -  the ONLY file you edit to manage your class
   ---------------------------------------------------------------------
   1. TEACHER_PASSWORD_HASH - your teacher password (see below)
   2. PIN_HASHES            - the students' PIN codes made in the Teacher Panel
   3. STUDENTS              - who is enrolled (add / delete lines)
   4. LOCKS                 - stop a student from opening a lesson or topic
   5. EXTRA_QUESTIONS       - questions given ONLY to the students you pick

   After editing: upload this file again to your site (GitHub / Render).
   That is all: students get only this changed file the next time they open the site online.
   ===================================================================== */

const FME_CONFIG = {

  /* ---------- 1. TEACHER PASSWORD ----------
     Open the site > I am a TEACHER > "Create or change teacher password".
     Type the password you want, copy the code it shows, and paste it
     between the quotes below. (Use a long password.)                    */
  TEACHER_PASSWORD_HASH: '4473324964776216',

  /* ---------- 2. STUDENT PINs (their password) ----------
     Open the site > I am a TEACHER > Teacher Panel > Create PIN (for each student).
     Then tap "Copy PIN code" and paste it here, replacing the empty PIN_HASHES below.
     The student types the PIN as the Password to log in. Upload this file after pasting.
     (Only coded PINs are stored here, never the real numbers.)                          */
  PIN_HASHES: {
    "grade_8_-_rizal__juan_dela_cruz": "8855933423318215",
    "grade_8_-_rizal__maria_santos": "720459604067535",
    "grade_8_-_rizal__ana_lopez": "4008351764743764"
  },

  /* The time zone (used for the date shown in the app). */
  TIMEZONE: 'Asia/Manila',

  /* ---------- 3. STUDENTS ----------
     name    : exactly how the student will spell it when searching
     section : the class section (the teacher panel groups by this)

     PINs are NOT written here as numbers. The teacher creates them in the Teacher Panel
     and pastes the PIN code in PIN_HASHES above.

     To REMOVE a student from the class: delete their line.
     To take back a student's PIN: delete their line inside PIN_HASHES and upload.
     Topic numbers are the ones shown in the lessons: 1.3 = Lesson 1, Section 3.

     ---------- 4. LOCKS (cannot proceed) ----------
     blockedLessons : [2, 3]      locks all of Lesson 2 and Lesson 3
     blockedTopics  : ['1.3']     locks only Lesson 1 > Section 3
     Example: a student who failed Lesson 1 gets  blockedLessons: [2, 3]
     To let the student continue again, delete the lock and upload.        */
  STUDENTS: [
    { name: 'Juan Dela Cruz',  section: 'Grade 8 - Rizal' },
    { name: 'Maria Santos',    section: 'Grade 8 - Rizal',      blockedTopics: ['1.3'] },
    { name: 'Mario Reyes',     section: 'Grade 8 - Bonifacio',  blockedLessons: [2, 3] },
    { name: 'Maricel Garcia',  section: 'Grade 8 - Bonifacio' },
    { name: 'Ana Lopez',       section: 'Grade 8 - Rizal' },
    { name: 'Pedro Ramos',     section: 'Grade 8 - Bonifacio' }
    // ^^^ These are SAMPLE students. Replace them with your real class list.
  ],

  /* ---------- 5. EXTRA QUESTIONS AND EXTRA SETS ----------
     You can add questions AND whole SETS of every type (mc, id, fib, tf), for
     EVERYONE, for a whole SECTION, or for chosen STUDENTS.

     topic    : '1.2' = Lesson 1, Section 2
     WHO GETS IT:
       students : ['Name One', 'Name Two']   (spelling must match STUDENTS)
       sections : ['Grade 8 - Rizal']        (everyone in that section)
       Write students, sections, or both.
       Write NEITHER and EVERYONE gets it ("in general").
     set      : (optional) the name of the set, for example 'Set B' or 'Review 1'.
                - With a set name: the questions form their own SET. The student sees the choice
                  "Original questions / Set B / ..." when opening that question type.
                  Use the same set name in many entries to put more questions in the same set.
                - Without a set name: the question is simply added to the original questions.
     type     : 'mc'  multiple choice  -> q, right, wrongs: [3 wrong answers]
                'id'  identification   -> q, a: ['answer', 'other accepted answer']
                'fib' fill in the blank-> q (use ____ for the blank), a: ['answer']
                'tf'  true or false    -> q, a: true or false, why: 'explanation'
     items    : (optional) to write MANY questions of the same set/type/topic/audience once:
                { topic:'1.1', type:'mc', set:'Set B', items: [ { q:..., right:..., wrongs:[...] }, { ... } ] }

     Each student's answers are saved on their own device, separately for each set.
     To change a question, edit its text: the old saved answer for it is simply not used any more. */
  EXTRA_QUESTIONS: [
    // 1) A single extra question for ONE student (added to the original questions)
    { students: ['Maria Santos'], topic: '1.1', type: 'id',
      q: 'What do we call a push or a pull on an object?', a: ['force'] },

    // 2) A SET for EVERYONE (no students/sections written): Multiple Choice "Set B" of Lesson 2 Section 2
    { topic: '2.2', type: 'mc', set: 'Set B', items: [
        { q: 'A car travels 100 m in 20 s. What is its speed?', right: '5 m/s', wrongs: ['2000 m/s', '0.2 m/s', '80 m/s'] },
        { q: 'A runner goes 60 m in 10 s. What is the speed?',  right: '6 m/s', wrongs: ['600 m/s', '0.6 m/s', '50 m/s'] }
    ] },

    // 3) A SET for a whole SECTION: True or False "Review 1" of Lesson 1 Section 2
    { sections: ['Grade 8 - Bonifacio'], topic: '1.2', type: 'tf', set: 'Review 1', items: [
        { q: 'Friction always helps an object move faster.', a: false,
          why: 'Friction opposes motion, so it slows moving objects down.' },
        { q: 'A push or a pull is called a force.', a: true }
    ] },

    // 4) A SET for CHOSEN STUDENTS: Fill in the Blanks "Extra practice" of Lesson 1 Section 1
    { students: ['Maria Santos', 'Juan Dela Cruz'], topic: '1.1', type: 'fib', set: 'Extra practice', items: [
        { q: 'A push or a pull is called a ____.', a: ['force'] },
        { q: 'The unit of force is the ____.', a: ['newton', 'N'] }
    ] }
    // ^^^ These are SAMPLES. Delete them or write your own.
  ]
};
