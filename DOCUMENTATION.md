# Nimma-Guru Application Documentation

## Project Abstract
Nimma-Guru is a community-driven education and mentorship platform designed to bridge the gap between experienced educators and students in localized communities. By leveraging modern web technologies and real-time data synchronisation, the app enables teachers to create professional profiles, share educational content (problems, solutions, assignments, notes), and engage with students directly. Students can discover mentors based on subjects, location, or name, and show appreciation for their guidance.

## Problem Statement
In many rural and semi-urban communities, students often struggle to find quality mentorship and additional educational support outside of formal school hours. Conversely, many talented teachers and experts in these communities want to share their knowledge but lack a structured platform to reach interested students. Existing educational platforms are often too generic or lack localized village-level search and real-time community engagement features.

## Objectives
- To provide a localized platform for teacher-student connection.
- To enable real-time sharing of educational problems and solutions.
- To foster a culture of appreciation through a "Wall of Fame" for educators.
- To support regional languages (Kannada) alongside English for better accessibility.
- To offer a clean, mobile-first experience that is easy for beginners to navigate.

## Features
- **Modern Splash Screen**: Engaging entry point with brand identity.
- **Firebase Authentication**: Secure login via Email/Password and Google Sign-In.
- **Role-Based Experience**: Tailored interfaces for Teachers and Students.
- **Teacher Profiles**: Professionally displayed details including subject, experience, and location.
- **Real-time Educational Posts**: Teachers can post 5 types of content: Problems, Solutions, Assignments, Notes, and Announcements.
- **Subject Filtering**: Easy navigation through Math, Science, English, etc.
- **Localized Search**: Search by name, subject, or village/location.
- **Appreciation System**: Students can send thank-you notes to teachers.
- **Wall of Fame**: Real-time leaderboard of the most appreciated teachers.
- **Bi-lingual Support**: Full support for English and Kannada.

## Future Enhancements
- **Video Mentorship**: Integration for one-on-one or group video classes.
- **PDF Resource Center**: Ability to upload and download study materials as PDFs.
- **Quiz System**: Interactive quizzes for students to test their knowledge.
- **Native Android App**: Converting the platform into a native APK using Kotlin (following this prototype).
- **AI Tutoring**: Integrating Gemini AI for automated problem-solving assistance.

## Conclusion
Nimma-Guru addresses a vital need in community education by democratizing access to mentorship. Its simple design, real-time capabilities, and localized focus make it a powerful tool for improving educational outcomes in diverse communities.

---

## Viva Questions and Answers

**Q1: What architecture is used in this project?**
**A:** The project uses a component-based architecture with React, following state management patterns similar to MVVM (Model-View-ViewModel) where Firebase acts as the Model and React Hooks manage the ViewModel logic.

**Q2: Why was Firebase Firestore chosen over a SQL database?**
**A:** Firestore provides real-time updates through WebSockets (via `onSnapshot`), which is perfect for community apps. It also offers offline persistence and scales automatically without managing server infrastructure.

**Q3: How is the Bi-lingual support implemented?**
**A:** Using a custom `translations` object and a `language` state managed in the `AuthContext`. Components reactively update when the language is toggled.

**Q4: How do you ensure teacher profiles are professional?**
**A:** We use a structured Profile Setup form and Material UI design principles, ensuring a consistent layout for all profiles.

**Q5: How is the search functionality implemented?**
**A:** For the prototype, search is performed on the client side using filtered arrays derived from Firestore listeners. For larger data, Firestore indexes would be used with specific query filters.

---

## Step-by-Step Explanation for Beginners

1. **Authentication**: When you first open the app, you see a Splash screen. After that, you sign in. Your details are saved in Firebase Auth.
2. **Setup**: If it's your first time, you choose if you are a Teacher or a Student. This choice is saved in your User document in Firestore.
3. **Teacher Flow**: Teachers fill out their profile. This creates a document in the `profiles` collection. They can then click the "+" button to add posts.
4. **Student Flow**: Students see a list of subjects. Clicking a subject fetches all teachers and posts related to that subject in real-time.
5. **Engagement**: Students can search for teachers from their own village and send them appreciation notes. This increases the teacher's score on the Wall of Fame.

---

## Testing Instructions
1. **Login**: Try creating a new account or using Google Login.
2. **Role Setup**: Select "Teacher" and fill out the profile. Ensure the "Dashboard" reflects your data.
3. **Posting**: Create a "Problem" post and a "Note".
4. **Student View**: Open the app in another browser/incognito, log in as a "Student", and search for the teacher you created.
5. **Appreciation**: Send a note to the teacher and check if the teacher's appreciation count increases.
