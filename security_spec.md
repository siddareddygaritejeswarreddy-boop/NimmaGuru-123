# Security Specification for Nimma-Guru

## Data Invariants
- A Teacher Profile must be owned by the user who created it (userId == auth.uid).
- A Post must be created by a valid Teacher.
- An Appreciation can be created by any authenticated user (Student/Teacher) but usually by Students.
- Users can only edit their own profile and posts.

## The Dirty Dozen Payloads (Negative Tests)
1. Creating a user document for a different UID.
2. Updating a user's role after it's set (if we want to lock it).
3. Creating a teacher profile with `userId` not matching `auth.uid`.
4. Updating another teacher's profile.
5. Updating another teacher's post.
6. Injecting a massive string into a post title (> 100 chars).
7. Creating an appreciation note as a non-authenticated user.
8. Deleting someone else's appreciation note.
9. Modifying `appreciationCount` in a profile directly from the client.
10. Creating a post with an invalid `type` (not in enum).
11. Bypassing the subject categories for posts.
12. Setting a future date for `createdAt` manually.

## Test Cases
- [ ] Deny write to `users/{otherId}`
- [ ] Allow read to `profiles/{id}` for all signed-in
- [ ] Deny update to `profiles/{id}` if `userId != auth.uid`
- [ ] Enforce max size for post descriptions.
