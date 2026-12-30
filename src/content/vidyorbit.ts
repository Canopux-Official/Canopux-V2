/** Everything you will edit for Vidyorbit lives in this file. */
export const vidyorbit = {
    url: "https://vidyorbit.canopux.org/",
    /** Add the date, e.g. "15 January 2027". Empty shows "To be announced". */
    launchDate: "",

    /** Put files in public/vidyorbit/ and set the path, e.g. "/vidyorbit/dashboard.webp" */
    screenshots: [
        { label: "Student Directory", src: "/vidyorbit/student-directory.png" },
        { label: "Attendance", src: "/vidyorbit/attendance.png" },
        { label: "Branding", src: "/vidyorbit/branding.png" },
        { label: "Landing Page Management", src: "/vidyorbit/landing.png" },
    ],

    /** Paste a YouTube or Google Drive link into url. */
    videos: [
        { title: "Student Directory", url: "https://res.cloudinary.com/dbsskv4bf/video/upload/v1792390478/sms_canopux/student_directory.mp4" },
        { title: "Marking attendance", url: "https://res.cloudinary.com/dbsskv4bf/video/upload/v1798471383/attendence_edited_zun39t.mp4" },
        { title: "Tests and results", url: "https://res.cloudinary.com/dbsskv4bf/video/upload/v1792390484/sms_canopux/marks_exams.mp4" },
        { title: "Session Manager", url: "https://res.cloudinary.com/dbsskv4bf/video/upload/v1792390461/sms_canopux/session_manager.mp4" },
        { title: "Notice Board", url: "https://res.cloudinary.com/dbsskv4bf/video/upload/v1792390455/sms_canopux/notices_broadcast.mp4" },
        { title: "Material Management", url: "https://res.cloudinary.com/dbsskv4bf/video/upload/v1792390439/sms_canopux/upload_materials.mp4" },


    ],

    features: [
        {
            title: "Students Directory",
            text: "Add students individually or bulk-import via Excel, with auto-generated enrollment numbers. Filter by class, stream, target exam, or session.",
        },
        {
            title: "Attendance",
            text: "Mark the whole class present in one click, update absences, and save the day. Students see their own attendance month by month on a yearly calendar.",
        },
        {
            title: "Tests & Results",
            text: "Create tests, enter marks, and publish when ready. Percentages and ranks are worked out automatically, and students download PDF report cards from their portal.",
        },
        {
            title: "Fees & Dues",
            text: "Set fee structures and instalments for each class or exam, apply discounts with notes, and record cash, UPI, card, bank transfer, or cheque payments with receipt numbers. Export your dues list to Excel anytime.",
        },
        {
            title: "Study Material & Notices",
            text: "Keep folders organized by class, stream, subject, and exam, and send notices to everyone or specific batches.",
        },
    ],
};