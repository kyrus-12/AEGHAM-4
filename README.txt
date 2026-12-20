FORCE, MOTION AND ENERGY - LOGIN WITH TEACHER-MADE PINs
=======================================================

FILES (all in the SAME folder - the root of your repository):
  index.html            the lessons + login + Teacher Panel  (this is ENHANCED.html, renamed)
  students-config.js    YOUR CLASS FILE (the only file you normally edit)
  sw.js                 makes it work offline
  manifest.json, icon-192.png, icon-512.png    "Install app" info
  README.txt            this guide

HOW IT WORKS
  1. The teacher logs in (I am a TEACHER), opens the Teacher Panel and taps CREATE PIN for each student.
  2. The teacher taps COPY PIN CODE, pastes it in students-config.js (PIN_HASHES) and uploads the file.
  3. The teacher gives each student his/her PIN (tap COPY PIN LIST to get the list).
  4. The student chooses STUDENT, types their name, taps their name, types the PIN in the
     PASSWORD box and taps LOG IN. Their name shows at the top.
  - There is no Request PIN and no online database any more. Nothing needs the internet to log in
    (after the site has been opened once).
  - A PIN stays the same until you tap NEW PIN for that student.
  - TAKE BACK a PIN: delete that student's line inside PIN_HASHES and upload. The student is logged out
    the next time they open the site and cannot log in again until you give a new PIN.
  - A student with no PIN cannot log in ("ask your teacher").
  - The teacher side never opens by itself: you must type the teacher password every time
    you open the site in a new browser/tab.

A) SET YOUR TEACHER PASSWORD (once)
   Open the site > I am a TEACHER > "Create or change teacher password" > type the password
   you want > Copy code > paste it in students-config.js:  TEACHER_PASSWORD_HASH: 'paste-here',

B) CREATE THE STUDENTS' PINs
   Teacher Panel > pick a section > "Create PIN for students without one" (or CREATE PIN per student)
   > Copy PIN code > paste it in students-config.js replacing:
        PIN_HASHES: {
        },
   > upload students-config.js (and change fme-app-v4 to fme-app-v5 in sw.js, upload sw.js too).
   IMPORTANT: the PINs you create are remembered only on the device you used in the Teacher Panel.
   Keep using the same device/browser, or copy the PIN list (Copy PIN list) and keep it safe.
   The numbers themselves are never written in students-config.js, only coded versions of them.

C) ENROLL / REMOVE STUDENTS  (students-config.js > STUDENTS)
   Add a line:     { name: 'Juan Dela Cruz', section: 'Grade 8 - Rizal' },
   Remove a line:  delete the student's line (they can no longer log in).
   A new student: add the line, upload, then create a PIN for him/her in the Teacher Panel
   and paste the new PIN code again (it keeps everybody else's PINs).

D) STOP A STUDENT FROM PROCEEDING (failed a lesson / topic)
   blockedLessons: [2, 3]     locks Lesson 2 and Lesson 3
   blockedTopics:  ['1.3']    locks only Lesson 1 > Section 3
   Example:  { name: 'Mario Reyes', section: 'Grade 8 - Bonifacio', blockedLessons: [2, 3] },
   To let the student continue again: delete the lock and upload.

E) ADD QUESTIONS FOR SELECTED STUDENTS ONLY (students-config.js > EXTRA_QUESTIONS)
   Use  students: ['Name']  and/or  sections: ['Grade 8 - Rizal'].
   Nobody else sees those questions. Examples are inside the file.

F) AFTER EVERY CHANGE TO FILES
   Upload the changed file(s), then in sw.js change the number (fme-app-v4 -> v5 -> v6 ...).
   Each device updates the next time it opens the site while online.

PUT IT ONLINE (Render): New > Static Site > your repository. Build Command: (empty). Publish Directory: .

IMPORTANT - PLEASE READ
  - This is a classroom lock, not bank security. The site has no private server: students-config.js
    is visible to anyone who knows how to look. The PINs are only stored there in coded form, but a
    technical student could still work out a 4-digit PIN. It keeps normal students out.
    Never put private information in these files.
  - Worksheet download password is 1234 (search WS_PASS in index.html to change it).
