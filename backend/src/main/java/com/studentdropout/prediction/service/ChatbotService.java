package com.studentdropout.prediction.service;

import com.studentdropout.prediction.model.College;
import com.studentdropout.prediction.model.Course;
import com.studentdropout.prediction.model.Scholarship;
import com.studentdropout.prediction.repository.CollegeRepository;
import com.studentdropout.prediction.repository.CourseRepository;
import com.studentdropout.prediction.repository.ScholarshipRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ChatbotService {

    @Autowired
    private CollegeRepository collegeRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private ScholarshipRepository scholarshipRepository;

    public String getChatbotResponse(String message) {
        String msg = message.toLowerCase();

        if (msg.contains("course") || msg.contains("study") || msg.contains("degree") || msg.contains("diploma")) {
            List<Course> courses = courseRepository.findAll();
            if (courses.isEmpty()) {
                return "We offer general degree, diploma, polytechnic, and ITI courses. Please check back soon for our live catalog.";
            }
            String coursesList = courses.stream()
                    .map(c -> "- " + c.getName() + " (" + c.getDuration() + "): " + c.getDescription())
                    .collect(Collectors.joining("\n"));
            return "Here are the recommended courses currently available in our admission ledger:\n" + coursesList;
        }

        if (msg.contains("college") || msg.contains("instit")) {
            List<College> colleges = collegeRepository.findAll();
            if (colleges.isEmpty()) {
                return "We recommend various central government, state government, and private colleges based on standard cutoff grades.";
            }
            String collegesList = colleges.stream()
                    .map(c -> "- " + c.getName() + " in " + c.getLocation() + " (Placement: " + c.getPlacementRate() + "%, Fees: ₹" + c.getFees() + "/yr)")
                    .collect(Collectors.joining("\n"));
            return "Here are the recommended colleges mapped in our system:\n" + collegesList + "\n\nI can recommend the best one for you if you fill out your 12th cutoff marks in your profile!";
        }

        if (msg.contains("scholarship") || msg.contains("scheme") || msg.contains("financial") || msg.contains("free")) {
            List<Scholarship> scholarships = scholarshipRepository.findAll();
            if (scholarships.isEmpty()) {
                return "There are government scholarships available, including First Graduate, Minority Welfare, BC/MBC, and SC/ST scholarships.";
            }
            String scholarshipsList = scholarships.stream()
                    .map(s -> "- " + s.getName() + " (" + s.getType() + "): Offers ₹" + s.getAmount() + " annually. Eligibility: Max income ₹" + s.getMaxFamilyIncome())
                    .collect(Collectors.joining("\n"));
            return "Here are the live scholarships you might be eligible for:\n" + scholarshipsList + "\n\nMake sure to update your family income in your profile so we can check your exact eligibility!";
        }

        if (msg.contains("admission") || msg.contains("apply") || msg.contains("join") || msg.contains("process")) {
            return "The admission process is simple:\n" +
                    "1. Complete your personal, academic, and socio-economic profile.\n" +
                    "2. Navigate to 'Document Center' and upload your 12th Marksheet, Transfer Certificate, and Income Certificate.\n" +
                    "3. Check your AI Risk Score and read the suggested colleges based on your cutoff.\n" +
                    "4. Go to 'Counseling' to book a live scheduling slot with an educational counselor.";
        }

        if (msg.contains("document") || msg.contains("upload") || msg.contains("marksheet") || msg.contains("cert")) {
            return "For admission support and counseling verification, please upload the following documents in the portal:\n" +
                    "- 12th Standard Marksheet\n" +
                    "- Transfer Certificate (TC)\n" +
                    "- Income Certificate (for financial aid/scholarships)\n" +
                    "- Community Certificate (for cutoff relaxation)\n" +
                    "- Aadhaar Card & Passport Size Photo";
        }

        if (msg.contains("hostel") || msg.contains("stay") || msg.contains("accommodation")) {
            List<College> collegesWithHostel = collegeRepository.findAll().stream()
                    .filter(c -> "Yes".equalsIgnoreCase(c.getHostelFacilities()))
                    .collect(Collectors.toList());
            if (collegesWithHostel.isEmpty()) {
                return "Most major recommended colleges offer separate girls and boys hostel accommodation. Let me know which college you are interested in!";
            }
            String hostels = collegesWithHostel.stream()
                    .map(College::getName)
                    .collect(Collectors.joining(", "));
            return "The following recommended colleges provide active in-campus hostel accommodation: " + hostels;
        }

        if (msg.contains("fee") || msg.contains("cost") || msg.contains("expense")) {
            return "Fees vary by college type:\n" +
                    "- Government Colleges: ₹3,000 - ₹10,000 per year.\n" +
                    "- Government Aided / Polytechnic: ₹10,000 - ₹25,000 per year.\n" +
                    "- Private Engineering / Arts: ₹40,000 - ₹1,200,000 per year.\n\n" +
                    "If you face financial issues, you can apply for Government Schemes like the First Graduate Scholarship to reduce your tuition fees.";
        }

        if (msg.contains("career") || msg.contains("job") || msg.contains("work") || msg.contains("aim")) {
            return "Choosing a career depends on your interest:\n" +
                    "- If you like programming & computers: Consider B.E. Computer Science, B.Sc. IT, or BCA.\n" +
                    "- If you want public sector jobs: Study B.A. History/Public Administration and prepare for UPSC/TNPSC civil services.\n" +
                    "- If you want quick job placement: Consider Polytechnic Diploma courses (Mech, EEE, ECE) or vocational ITI programs.\n" +
                    "- If you want business/finance: Consider B.Com or BBA.\n\n" +
                    "Would you like to book a slot with our human counselor to build a custom career roadmap?";
        }

        // Generic greetings
        if (msg.contains("hi") || msg.contains("hello") || msg.contains("hey") || msg.contains("greetings")) {
            return "Hello! I am your AI Career Assistant. I can guide you on courses, colleges, hostel facilities, scholarships, documents required, and the admission process. What would you like to know today?";
        }

        return "Thank you for reaching out! I can help you find suitable courses, colleges, scholarship eligibility, or schedule a counseling slot. Please ask a question related to admissions, career guidance, or scholarship support.";
    }
}
