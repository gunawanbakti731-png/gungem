# Security Specification & Hardening Audit

## 1. Data Invariants
1. Setiap dokumen `/users/{userId}` harus dimiliki oleh `userId == request.auth.uid`, tidak menyimpan email/PII kontak langsung, dan peran (`role`) tidak dapat diubah menjadi `admin` oleh pengguna biasa.
2. PII email disimpan terpisah di `/users/{userId}/private/contact` dan hanya dapat dibaca oleh pemilik (`isOwner`) atau `isAdmin()`.
3. Dokumen `/admins/{userId}` hanya dapat dibuat, diubah, dibaca daftarnya, atau dihapus oleh `isAdmin()` (email admin terverifikasi `gunawanbakti731@gmail.com` atau pemilik dokumen admin sah).
4. Dokumen `/learnerProgress/{userId}` hanya boleh dibuat/diubah oleh siswa pemilik (`uid == request.auth.uid`) tanpa field `teacherNote`, sementara admin/guru (`isAdmin()`) berhak membaca seluruh daftar hasil (`list`) dan memperbarui `teacherNote`.
5. Subkoleksi `/learnerProgress/{userId}/missions/{gameId}` mewajibkan dokumen induk `/learnerProgress/{userId}` ada (`existsAfter` saat create), `uid == userId`, `gameId` cocok dengan ID dokumen (`^[A-Z0-9_]+$`), dan `completedStages.size() <= 5`.
6. Dokumen `/appSettings/progression` hanya dapat dibaca pengguna terautentikasi (`get`) dan hanya dapat ditulis oleh `isAdmin()`.
7. Semua timestamp (`createdAt`, `updatedAt`) wajib sama dengan `request.time`.

## 2. "Dirty Dozen" Attack Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Write**: Create `/learnerProgress/user1` when `request.auth == null`.
2. **Unverified Email Write**: Create `/users/user1` with `email_verified: false`.
3. **Self-Assigned Admin Role**: Student creates `/users/student1` with `role: "admin"`.
4. **Privilege Escalation Update**: Student updates `/users/student1` to set `role: "admin"`.
5. **Shadow Field Injection**: Create `/learnerProgress/student1` with unexpected field `isVerified: true` or `teacherNote: "Lulus"` by student.
6. **Identity Spoofing**: Student A (`uid: "a"`) writes `/learnerProgress/studentB` with `uid: "b"`.
7. **PII Blanket Read / Scrape**: Student A calls `get` on `/users/studentB/private/contact` or `list` on `/users` or `/learnerProgress`.
8. **Email Spoofing Admin Bypass**: Attacker signs in with `email: "gunawanbakti731@gmail.com"` and `email_verified: false` to read `/learnerProgress`.
9. **ID Poisoning**: Write `/learnerProgress/student1/missions/invalid!id` or 500-char doc ID.
10. **Orphan Subcollection Write**: Write `/learnerProgress/nonexistent/missions/TECH` without creating parent `/learnerProgress/nonexistent`.
11. **Timestamp Forgery**: Create `/learnerProgress/student1` with `createdAt` in the past (`createdAt != request.time`).
12. **Type/Array Poisoning**: Write `completedStages: ["hack"]` or `completedStages: [1,2,3,4,5,6]` or 2KB `studentName`.
