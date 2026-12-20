// Made-up student and made-up projects. Nothing here describes a real person.
window.STUDENT = {
  name: "Maya Okonjo-Lind", initials: "MO",
  line: "Riverbend State University · Information Systems, class of 2027",
  about: "I like finding out why a number looks wrong. Most of my projects start with messy data from a campus club or a part-time job."
};
window.PROJECTS = [
  ["p1","Library Seat Finder","A phone page that shows which library floors have free seats, updated from door counters every five minutes.",["Web apps","Python"],"2026-11"],
  ["p2","Bake Sale Poster Set","Three posters for the spring bake sale, printed at A3 and cropped for social posts.",["Design"],"2026-10"],
  ["p3","Why Did Bus 14 Run Late?","Cleaned 9 weeks of campus bus logs and found most delays began at one stop with a shared loading bay.",["Data analysis","Python","SQL"],"2026-10"],
  ["p4","Club Budget Tracker","A shared sheet that flags any club expense without a receipt before the treasurer closes the month.",["Spreadsheets"],"2026-09"],
  ["p5","Flashcards from Lecture Notes","Turns pasted notes into question cards and keeps the source line next to every answer.",["Web apps","AI tools"],"2026-09"],
  ["p6","Cafe Waste Dashboard","Shows which menu items the campus cafe throws away most, by weekday, with the cost of each.",["Data analysis","SQL"],"2026-08"],
  ["p7","Intro Video for the Robotics Club","A 40-second clip edited from phone footage for the club fair.",["Video"],"2026-08"],
  ["p8","Roommate Chore Wheel","A small page that rotates chores fairly, even when someone is away for a week.",["Web apps"],"2026-07"],
  ["p9","Survey: Who Uses Evening Tutoring?","Wrote, ran and analysed a 212-answer survey. Commuters wanted later hours, residents did not.",["Data analysis","Research"],"2026-06"],
  ["p10","Help Desk Reply Assistant","Drafts first replies to common IT tickets and refuses when the ticket mentions a password.",["AI tools","Python"],"2026-05"],
  ["p11","Photo Essay: The 6 a.m. Market","Twelve photos with captions from a Saturday produce market.",["Design"],"2026-04"],
  ["p12","Lab Equipment Checkout","Students scan a code to borrow equipment; staff see what is overdue.",["Web apps","SQL"],"2026-03"],
  ["p13","Reading List Summariser","Summarises assigned readings and links each sentence back to its page.",["AI tools"],"2026-02"],
  ["p14","Enrolment Forecast, Version 2","Rebuilt a class-size forecast after version 1 ignored dropped courses. Average miss fell from 11 seats to 4.",["Data analysis","Python","Spreadsheets"],"2026-01"]
].map(([id,title,text,skills,date])=>({id,title,text,skills,date}));
