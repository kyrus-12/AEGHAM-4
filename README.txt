FME FOR AEGHAM (FORCE, MOTION AND ENERGY) - LOGIN WITH TEACHER-MADE PINs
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
  - LOGIN IS PER TAB: a reload keeps the student logged in, but opening the link in a new tab or
    window, another browser, another phone, or after closing the app always shows the login first
    (students and teacher). The saved answers are not lost: they come back after logging in again.

A) SET YOUR TEACHER PASSWORD (once)
   Open the site > I am a TEACHER > "Create or change teacher password" > type the password
   you want > Copy code > paste it in students-config.js:  TEACHER_PASSWORD_HASH: 'paste-here',

B) CREATE THE STUDENTS' PINs
   Teacher Panel > pick a section > "Create PIN for students without one" (or CREATE PIN per student)
   > Copy PIN code > paste it in students-config.js replacing:
        PIN_HASHES: {
        },
   > upload students-config.js (nothing else is needed).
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

E) EXTRA QUESTIONS AND DIFFERENT SETS (students-config.js > EXTRA_QUESTIONS)
   You can add questions or whole SETS of every type (mc, id, fib, tf):
   - for EVERYONE: write neither students nor sections
   - for a SECTION:  sections: ['Grade 8 - Rizal']
   - for CHOSEN STUDENTS: students: ['Name One', 'Name Two']
   Add  set: 'Set B'  to make a separate set. When a student opens that question type,
   he/she chooses "Original questions" or "Set B". Without  set  the question is just added
   to the original questions. Use  items: [ ... ]  to write many questions at once.
   Examples are inside the file. After editing, upload only students-config.js.

E2) THE STUDENTS' ANSWERS ARE SAVED
   Every answer, score and finished quiz is saved on the student's own device, separately for
   each student, each question type and each set. It stays after Logout, reload, closing the app
   or turning off the phone. "Retake These Questions" and "Restart this section" clear the
   saved answers of that part.
   Note: the answers are saved in that device's browser only (there is no online database), so
   a student who uses a different phone/browser starts fresh, and clearing the browser data
   erases the saved answers.

F) AFTER EVERY CHANGE TO FILES - NO NEED TO RELOAD EVERYTHING
   Just upload the file(s) you changed. You do NOT change any version number any more.
   Each time a student opens the site with internet, the app asks the server which files changed:
   only the new or changed file is downloaded (for example only students-config.js, a few KB).
   Everything else (lessons, pictures, sounds) stays saved and is not downloaded again.
   The student's own progress and login stay saved too.
   A change shows the next time the student opens (or refreshes) the site while online.
   (Only the very first time after this update, each device downloads the files once.)

PUT IT ONLINE (Render): New > Static Site > your repository. Build Command: (empty). Publish Directory: .

IMPORTANT - PLEASE READ
  - This is a classroom lock, not bank security. The site has no private server: students-config.js
    is visible to anyone who knows how to look. The PINs are only stored there in coded form, but a
    technical student could still work out a 4-digit PIN. It keeps normal students out.
    Never put private information in these files.
  - Worksheet download password is 1234 (search WS_PASS in index.html to change it).
