ONLINE EXAMINATION SYSTEM
=========================

Technology:
- HTML5
- CSS3
- Vanilla JavaScript
- Browser LocalStorage (for result history)

HOW TO RUN
1. Extract the ZIP file.
2. Open the folder named online_examination_system.
3. Double-click index.html.
4. Enter any student name and roll number.
5. Select a subject and start the examination.

FEATURES
- Student details form
- Three sample MCQ question sets
- 15-minute countdown timer
- Previous/next question navigation
- Question palette
- Answered/unanswered counter
- Manual submission confirmation
- Automatic submission when time expires
- Score, percentage, pass/fail result
- Answer review
- Recent result history saved in the current browser

CUSTOMIZATION
Open script.js and edit the questionSets object to add or change questions.
Each question has:
  q: "Question text",
  options: ["Option A", "Option B", "Option C", "Option D"],
  answer: 0
The answer value is a zero-based option index (0 means the first option).

IMPORTANT LIMITATION
This is a front-end demonstration project. Student data and exam answers are
handled in the browser. It does not have server-side authentication, a central
database, or secure proctoring. Do not use it for high-stakes examinations.
