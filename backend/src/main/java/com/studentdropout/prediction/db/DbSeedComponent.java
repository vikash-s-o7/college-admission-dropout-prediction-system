package com.studentdropout.prediction.db;

import com.studentdropout.prediction.model.*;
import com.studentdropout.prediction.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.LocalDate;

@Component
public class DbSeedComponent implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentProfileRepository studentRepository;

    @Autowired
    private CounselorProfileRepository counselorRepository;

    @Autowired
    private CollegeRepository collegeRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private ScholarshipRepository scholarshipRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            seedInitialData();
        }
    }

    private void seedInitialData() {
        System.out.println("[Database Seeder] Seeding initial setup data...");

        // 1. Create Admin
        User admin = new User("admin@college.edu", passwordEncoder.encode("password"), "Dr. Vivek Sharma", "ADMIN");
        userRepository.save(admin);

        // 2. Create Counselor
        User counselor = new User("faculty@college.edu", passwordEncoder.encode("password"), "Prof. Amit Verma", "COUNSELOR");
        counselor = userRepository.save(counselor);
        
        CounselorProfile cProfile = new CounselorProfile(counselor, "Academic & Career Counseling", 8);
        cProfile.setActiveStudentsCount(3);
        counselorRepository.save(cProfile);

        // 3. Create Students
        // Student 1: Rohan Gupta (Low Risk / Safe)
        User student1 = new User("student@college.edu", passwordEncoder.encode("password"), "Rohan Gupta", "STUDENT");
        student1 = userRepository.save(student1);
        StudentProfile p1 = new StudentProfile(student1);
        p1.setAge(18);
        p1.setGender("Male");
        p1.setAddress("123 Saket, New Delhi");
        p1.setDistrict("New Delhi");
        p1.setAreaType("Urban");
        p1.setMark10th(85.0);
        p1.setMark12th(78.0);
        p1.setAttendance(88.0);
        p1.setArrearHistory("No");
        p1.setParentEducation("College");
        p1.setParentOccupation("Service");
        p1.setFamilyIncome(650000.0);
        p1.setStudyHours(6.0);
        p1.setStudyInterest("High");
        p1.setFinancialProblems("No");
        p1.setEarlyMarriageRisk("No");
        p1.setFamilySupport("Yes");
        p1.setWorkingStudent("No");
        p1.setHealthIssues("No");
        p1.setInternetAccess("Yes");
        p1.setInterestedCourse("B.E. Computer Science");
        p1.setInterestedCollege("Madras Institute of Technology");
        p1.setCareerGoal("Software Engineer");
        p1.setEntranceScore(85.0);
        p1.setRiskScore(12.0);
        p1.setRiskCategory("LOW_RISK");
        p1.setConfidenceScore(94.0);
        p1.setReasons("High school marks, regular school attendance, and positive family backing.");
        p1.setSuggestions("Excellent academic foundation. Keep applying for competitive entrance exams.");
        studentRepository.save(p1);

        // Student 2: Aarav Mehta (Medium Risk)
        User student2 = new User("aarav@college.edu", passwordEncoder.encode("password"), "Aarav Mehta", "STUDENT");
        student2 = userRepository.save(student2);
        StudentProfile p2 = new StudentProfile(student2);
        p2.setAge(18);
        p2.setGender("Male");
        p2.setAddress("45-C Rural Hamlet, Salem");
        p2.setDistrict("Salem");
        p2.setAreaType("Rural");
        p2.setMark10th(65.0);
        p2.setMark12th(58.0);
        p2.setAttendance(65.0);
        p2.setArrearHistory("No");
        p2.setParentEducation("School");
        p2.setParentOccupation("Agriculture");
        p2.setFamilyIncome(280000.0);
        p2.setStudyHours(3.0);
        p2.setStudyInterest("Medium");
        p2.setFinancialProblems("Yes");
        p2.setEarlyMarriageRisk("No");
        p2.setFamilySupport("Yes");
        p2.setWorkingStudent("No");
        p2.setHealthIssues("No");
        p2.setInternetAccess("No");
        p2.setInterestedCourse("Diploma in Mechanical Engineering");
        p2.setInterestedCollege("Government Polytechnic Salem");
        p2.setCareerGoal("Technical Supervisor");
        p2.setEntranceScore(55.0);
        p2.setRiskScore(55.0);
        p2.setRiskCategory("MEDIUM_RISK");
        p2.setConfidenceScore(82.0);
        p2.setReasons("Lower attendance rate (65%), limited family education, and financial constraints.");
        p2.setSuggestions("Schedule a counseling meeting. Recommend applying for First Graduate fee waiver and BC/MBC scholarships.");
        studentRepository.save(p2);

        // Student 3: Priya Sen (High Risk)
        User student3 = new User("priya@college.edu", passwordEncoder.encode("password"), "Priya Sen", "STUDENT");
        student3 = userRepository.save(student3);
        StudentProfile p3 = new StudentProfile(student3);
        p3.setAge(19);
        p3.setGender("Female");
        p3.setAddress("Village Block 4, Madurai");
        p3.setDistrict("Madurai");
        p3.setAreaType("Rural");
        p3.setMark10th(48.0);
        p3.setMark12th(42.0);
        p3.setAttendance(45.0);
        p3.setArrearHistory("Yes");
        p3.setParentEducation("None");
        p3.setParentOccupation("Daily Laborer");
        p3.setFamilyIncome(120000.0);
        p3.setStudyHours(1.0);
        p3.setStudyInterest("Low");
        p3.setFinancialProblems("Yes");
        p3.setEarlyMarriageRisk("Yes");
        p3.setFamilySupport("No");
        p3.setWorkingStudent("Yes");
        p3.setHealthIssues("Yes");
        p3.setInternetAccess("No");
        p3.setInterestedCourse("Vocational Sewing / Polytechnic");
        p3.setInterestedCollege("Government Industrial Training Institute");
        p3.setCareerGoal("Self Employed / Boutique Manager");
        p3.setEntranceScore(32.0);
        p3.setRiskScore(84.0);
        p3.setRiskCategory("HIGH_RISK");
        p3.setConfidenceScore(89.0);
        p3.setReasons("Critical attendance drops (45%), early marriage pressures, family support limits, and financial necessity to work.");
        p3.setSuggestions("Urgent human counseling required. Connect with girl child welfare schemes, arrange parent interview, and refer to free state technical training centers.");
        studentRepository.save(p3);
        
        // Student 4: Sneha Nair (High Risk)
        User student4 = new User("sneha@college.edu", passwordEncoder.encode("password"), "Sneha Nair", "STUDENT");
        student4 = userRepository.save(student4);
        StudentProfile p4 = new StudentProfile(student4);
        p4.setAge(18);
        p4.setGender("Female");
        p4.setAddress("76 Ward 5, Trichy");
        p4.setDistrict("Trichy");
        p4.setAreaType("Rural");
        p4.setMark10th(52.0);
        p4.setMark12th(49.0);
        p4.setAttendance(50.0);
        p4.setArrearHistory("Yes");
        p4.setParentEducation("School");
        p4.setParentOccupation("Daily Wage");
        p4.setFamilyIncome(150000.0);
        p4.setStudyHours(2.0);
        p4.setStudyInterest("Low");
        p4.setFinancialProblems("Yes");
        p4.setEarlyMarriageRisk("Yes");
        p4.setFamilySupport("No");
        p4.setWorkingStudent("Yes");
        p4.setHealthIssues("No");
        p4.setInternetAccess("No");
        p4.setInterestedCourse("B.Sc. Nursing");
        p4.setInterestedCollege("Government Medical College Trichy");
        p4.setCareerGoal("Staff Nurse");
        p4.setEntranceScore(40.0);
        p4.setRiskScore(78.0);
        p4.setRiskCategory("HIGH_RISK");
        p4.setConfidenceScore(86.0);
        p4.setReasons("High risk of early marriage, financial constraints requiring work, and attendance drops.");
        p4.setSuggestions("Conduct family counseling to highlight Nursing scope. Connect to state educational grants.");
        studentRepository.save(p4);

        // Student 5: Karthik Raja (Low Risk)
        User student5 = new User("karthik@college.edu", passwordEncoder.encode("password"), "Karthik Raja", "STUDENT");
        student5 = userRepository.save(student5);
        StudentProfile p5 = new StudentProfile(student5);
        p5.setAge(18);
        p5.setGender("Male");
        p5.setAddress("Flat 4B Park View, Chennai");
        p5.setDistrict("Chennai");
        p5.setAreaType("Urban");
        p5.setMark10th(92.0);
        p5.setMark12th(90.0);
        p5.setAttendance(95.0);
        p5.setArrearHistory("No");
        p5.setParentEducation("PostGraduate");
        p5.setParentOccupation("Software Manager");
        p5.setFamilyIncome(1200000.0);
        p5.setStudyHours(8.0);
        p5.setStudyInterest("High");
        p5.setFinancialProblems("No");
        p5.setEarlyMarriageRisk("No");
        p5.setFamilySupport("Yes");
        p5.setWorkingStudent("No");
        p5.setHealthIssues("No");
        p5.setInternetAccess("Yes");
        p5.setInterestedCourse("B.Tech Artificial Intelligence");
        p5.setInterestedCollege("College of Engineering Guindy");
        p5.setCareerGoal("Data Scientist");
        p5.setEntranceScore(94.0);
        p5.setRiskScore(5.0);
        p5.setRiskCategory("LOW_RISK");
        p5.setConfidenceScore(98.0);
        p5.setReasons("Strong academic records, full family backing, and high financial stability.");
        p5.setSuggestions("Highly suitable for elite technology studies. Suggest writing national scholarship examinations.");
        studentRepository.save(p5);

        // 4. Seed Colleges
        collegeRepository.save(new College("PSG College of Technology", 192.5, "Coimbatore", 95000.0, "Yes", 95.0, "Yes"));
        collegeRepository.save(new College("Madras Institute of Technology", 188.0, "Chennai", 62000.0, "Yes", 92.0, "Yes"));
        collegeRepository.save(new College("Government Engineering College, Salem", 175.0, "Salem", 8500.0, "Yes", 80.0, "Yes"));
        collegeRepository.save(new College("Government Polytechnic College, Coimbatore", 130.0, "Coimbatore", 4000.0, "Yes", 75.0, "Yes"));
        collegeRepository.save(new College("Madurai Government Arts College", 110.0, "Madurai", 2500.0, "No", 60.0, "Yes"));

        // 5. Seed Courses
        courseRepository.save(new Course("B.E. Computer Science and Engineering", "4 Years", "Study of software design, computer networking, databases, algorithm structures, and artificial intelligence systems. High career potential."));
        courseRepository.save(new Course("B.Sc. Information Technology", "3 Years", "Focuses on software engineering, website development, system administration, and technical computing support."));
        courseRepository.save(new Course("Diploma in Mechanical Engineering", "3 Years", "Practical machine-shop education covering machinery operation, CAD/CAM design, robotics, and industrial manufacturing lines."));
        courseRepository.save(new Course("Bachelor of Commerce (B.Com)", "3 Years", "Covers business accounts, corporate law, ledger audit principles, economics, and corporate financial planning."));
        courseRepository.save(new Course("ITI Vocational training Program", "1 Year", "Hands-on industrial training in sewing technology, electric wiring, plumbing, or welder certificates for immediate work placement."));

        // 6. Seed Scholarships
        scholarshipRepository.save(new Scholarship("Central Sector Scholarship Scheme", "Central", 12000.0, 8.0, 450000.0, "2026-10-31", "https://scholarships.gov.in", "For high performing college students from families with income under 4.5 Lakhs."));
        scholarshipRepository.save(new Scholarship("First Graduate Tuition Fee Waiver", "State", 25000.0, 5.0, 600000.0, "2026-09-15", "https://tneaonline.org", "Full tuition fee waiver for students who are the first in their families to join college."));
        scholarshipRepository.save(new Scholarship("State MBC/BC Scholarship Scheme", "State", 8500.0, 5.0, 250000.0, "2026-11-15", "https://escholarship.tn.gov.in", "Financial aid to BC/MBC students enrolling in higher professional/vocational courses."));
        scholarshipRepository.save(new Scholarship("SC/ST Post Matric Scholarship", "State", 45000.0, 4.0, 300000.0, "2026-12-01", "https://escholarship.tn.gov.in", "Full reimbursement of academic fees, hostel fees, and monthly maintenance allowance for SC/ST students."));
        scholarshipRepository.save(new Scholarship("Girl Child Higher Education Incentive", "State", 12000.0, 5.0, 350000.0, "2026-09-30", "https://schemes.tn.gov.in", "Special monthly stipend of ₹1,000 for government school girls joining undergraduate colleges."));

        // 7. Seed Appointments
        appointmentRepository.save(new Appointment(student1, counselor, LocalDate.now().plusDays(2), "10:30 AM", "Discussion of entrance exams and scholarship forms."));
        Appointment app2 = new Appointment(student2, counselor, LocalDate.now().plusDays(3), "02:00 PM", "Review of polytechnic options and financial aid forms.");
        app2.setStatus("APPROVED");
        app2.setVideoLink("https://meet.google.com/abc-defg-hij");
        appointmentRepository.save(app2);

        // 8. Seed Notifications
        notificationRepository.save(new Notification(student1, "Welcome to the Admission Counseling System! Please complete your academic profile.", "SYSTEM"));
        notificationRepository.save(new Notification(student2, "Your appointment with Prof. Amit Verma is approved. Video meeting link: https://meet.google.com/abc-defg-hij", "COUNSELING"));
        
        System.out.println("[Database Seeder] Seeding finished successfully!");
    }
}
