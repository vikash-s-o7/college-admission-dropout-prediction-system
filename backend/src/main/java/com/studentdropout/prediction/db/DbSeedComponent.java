package com.studentdropout.prediction.db;

import com.studentdropout.prediction.model.*;
import com.studentdropout.prediction.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DbSeedComponent implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentProfileRepository studentRepository;

    @Autowired
    private CounselingAppointmentRepository appointmentRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0 || studentRepository.count() == 0) {
            appointmentRepository.deleteAll();
            studentRepository.deleteAll();
            userRepository.deleteAll();
            
            // Seed Admin User
            User admin = User.builder()
                    .email("admin@college.edu")
                    .password(passwordEncoder.encode("password"))
                    .name("Dr. Vivek Sharma")
                    .role(User.Role.ADMIN)
                    .department("Administration")
                    .build();
            userRepository.save(admin);

            // Seed Faculty User
            User faculty = User.builder()
                    .email("faculty@college.edu")
                    .password(passwordEncoder.encode("password"))
                    .name("Prof. Amit Verma")
                    .role(User.Role.FACULTY)
                    .department("Computer Science")
                    .build();
            userRepository.save(faculty);

            // Seed Student User
            User student = User.builder()
                    .email("student@college.edu")
                    .password(passwordEncoder.encode("password"))
                    .name("Rohan Gupta")
                    .role(User.Role.STUDENT)
                    .department("Computer Science")
                    .build();
            User savedStudent = userRepository.save(student);

            // Seed Student Profile
            StudentProfile profile = StudentProfile.builder()
                    .user(savedStudent)
                    .rollNo("CS202305")
                    .department("Computer Science")
                    .year("3rd")
                    .semester("6th")
                    .section("A")
                    .gender("Male")
                    .dob("2004-05-12")
                    .phone("+91 98765 43210")
                    .parentName("Sanjay Gupta")
                    .parentPhone("+91 98765 00112")
                    .address("123, Saket, New Delhi")
                    .attendance(88)
                    .internalMarks(78)
                    .semGpa(8.1)
                    .assignmentScore(85)
                    .behavior(85)
                    .feeStatus("Paid")
                    .health("Excellent")
                    .participation("Active")
                    .familyIncome(650000.0)
                    .travelDistance(3.0)
                    .studyHours(6.0)
                    .placementInterest("Yes")
                    .riskScore(12)
                    .riskCategory("SAFE")
                    .confidenceScore(94)
                    .reasons("High attendance, excellent internal grades, and regular assignment submissions.")
                    .suggestion("Excellent progress. Continue participating in technical clubs.")
                    .build();
            studentRepository.save(profile);

            // Seed Counseling Appointment
            CounselingAppointment appointment = CounselingAppointment.builder()
                    .studentId(profile.getUser().getId())
                    .studentName(profile.getUser().getName())
                    .counselor("Dr. Vivek Sharma")
                    .date("2026-07-09")
                    .time("10:30 AM")
                    .reason("Career Guidance and Placement Strategy")
                    .mode("Online")
                    .status("APPROVED")
                    .notes("Rohan has strong aptitude. Suggested focusing on system design topics.")
                    .recommendations("Practice on Leetcode, create 2 full-stack projects.")
                    .followUpDate("2026-07-20")
                    .build();
            appointmentRepository.save(appointment);
            
            System.out.println(">>> Database Seeded Successfully with default accounts.");
        }
    }
}
