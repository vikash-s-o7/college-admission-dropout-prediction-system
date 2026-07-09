package com.studentdropout.prediction.controller;

import com.studentdropout.prediction.model.*;
import com.studentdropout.prediction.repository.*;
import com.studentdropout.prediction.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

public class Controllers {
    // Container class
}

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
class AuthController {
    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, Object> payload) {
        try {
            return ResponseEntity.ok(authService.registerStudent(payload));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> payload) {
        try {
            String email = payload.get("email");
            String password = payload.get("password");
            String role = payload.get("role");
            return ResponseEntity.ok(authService.login(email, password, role));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }
}

@RestController
@RequestMapping("/api/student")
@CrossOrigin
class StudentController {
    @Autowired
    private StudentProfileRepository studentRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private ScholarshipRepository scholarshipRepository;
    @Autowired
    private CollegeRepository collegeRepository;
    @Autowired
    private AppointmentRepository appointmentRepository;
    @Autowired
    private DocumentRepository documentRepository;
    @Autowired
    private NotificationRepository notificationRepository;
    @Autowired
    private MlPredictionService mlService;

    private String getCurrentUserEmail() {
        return (String) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    }

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile() {
        String email = getCurrentUserEmail();
        Optional<StudentProfile> profile = studentRepository.findByUserEmail(email);
        if (profile.isPresent()) {
            return ResponseEntity.ok(profile.get());
        }
        return ResponseEntity.badRequest().body(Map.of("message", "Profile not found"));
    }

    @PostMapping("/profile")
    public ResponseEntity<?> updateProfile(@RequestBody StudentProfile updatedProfile) {
        String email = getCurrentUserEmail();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        StudentProfile profile = studentRepository.findByUserEmail(email)
                .orElse(new StudentProfile(user));

        profile.setAge(updatedProfile.getAge());
        profile.setGender(updatedProfile.getGender());
        profile.setAddress(updatedProfile.getAddress());
        profile.setDistrict(updatedProfile.getDistrict());
        profile.setAreaType(updatedProfile.getAreaType());
        profile.setMark10th(updatedProfile.getMark10th());
        profile.setMark12th(updatedProfile.getMark12th());
        profile.setAttendance(updatedProfile.getAttendance());
        profile.setArrearHistory(updatedProfile.getArrearHistory());
        profile.setParentEducation(updatedProfile.getParentEducation());
        profile.setParentOccupation(updatedProfile.getParentOccupation());
        profile.setFamilyIncome(updatedProfile.getFamilyIncome());
        profile.setStudyHours(updatedProfile.getStudyHours());
        profile.setStudyInterest(updatedProfile.getStudyInterest());
        profile.setFinancialProblems(updatedProfile.getFinancialProblems());
        profile.setEarlyMarriageRisk(updatedProfile.getEarlyMarriageRisk());
        profile.setFamilySupport(updatedProfile.getFamilySupport());
        profile.setWorkingStudent(updatedProfile.getWorkingStudent());
        profile.setHealthIssues(updatedProfile.getHealthIssues());
        profile.setInternetAccess(updatedProfile.getInternetAccess());
        profile.setInterestedCourse(updatedProfile.getInterestedCourse());
        profile.setInterestedCollege(updatedProfile.getInterestedCollege());
        profile.setCareerGoal(updatedProfile.getCareerGoal());
        profile.setEntranceScore(updatedProfile.getEntranceScore());

        studentRepository.save(profile);
        return ResponseEntity.ok(profile);
    }

    @GetMapping("/predict")
    public ResponseEntity<?> getPrediction() {
        String email = getCurrentUserEmail();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        try {
            return ResponseEntity.ok(mlService.getPrediction(user.getId()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/scholarships")
    public ResponseEntity<?> getScholarships() {
        String email = getCurrentUserEmail();
        StudentProfile profile = studentRepository.findByUserEmail(email)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        double gpa = (profile.getMark12th() / 10.0); // Convert marks to GPA scale roughly
        double income = profile.getFamilyIncome();
        
        List<Scholarship> eligible = scholarshipRepository.findAll().stream()
                .filter(s -> gpa >= s.getMinimumGpa() && income <= s.getMaxFamilyIncome())
                .collect(Collectors.toList());

        return ResponseEntity.ok(eligible);
    }

    @GetMapping("/colleges")
    public ResponseEntity<?> getColleges() {
        String email = getCurrentUserEmail();
        StudentProfile profile = studentRepository.findByUserEmail(email)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        double marks = profile.getMark12th();
        
        // Simple cutoff recommendation: recommends colleges where marks >= cutoff - 15 marks
        List<College> recommended = collegeRepository.findAll().stream()
                .filter(c -> marks >= (c.getCutoff() - 15.0))
                .sorted(Comparator.comparingDouble(College::getCutoff).reversed())
                .collect(Collectors.toList());

        return ResponseEntity.ok(recommended);
    }

    @GetMapping("/appointments")
    public ResponseEntity<?> getAppointments() {
        String email = getCurrentUserEmail();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(appointmentRepository.findByStudentId(user.getId()));
    }

    @PostMapping("/appointments")
    public ResponseEntity<?> bookAppointment(@RequestBody Map<String, String> payload) {
        String email = getCurrentUserEmail();
        User student = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        // Select the first counselor available in the system
        List<User> counselors = userRepository.findByRole("COUNSELOR");
        if (counselors.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "No counselor currently registered in system"));
        }
        User counselor = counselors.get(0);

        LocalDate date = LocalDate.parse(payload.get("date"));
        String time = payload.get("time");
        String reason = payload.get("reason");

        Appointment appointment = new Appointment(student, counselor, date, time, reason);
        appointmentRepository.save(appointment);

        // Add a notification for counselor
        notificationRepository.save(new Notification(counselor, "New counseling session booked by student " + student.getName() + " on " + date, "COUNSELING"));

        return ResponseEntity.ok(appointment);
    }

    @GetMapping("/notifications")
    public ResponseEntity<?> getNotifications() {
        String email = getCurrentUserEmail();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(notificationRepository.findByUserId(user.getId()));
    }

    @PostMapping("/notifications/{id}/read")
    public ResponseEntity<?> readNotification(@PathVariable Long id) {
        Notification notif = notificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found"));
        notif.setRead(true);
        notificationRepository.save(notif);
        return ResponseEntity.ok(Map.of("message", "Notification read"));
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadDocument(@RequestParam("file") MultipartFile file, @RequestParam("type") String fileType) {
        String email = getCurrentUserEmail();
        User student = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "File is empty"));
        }

        try {
            // Save locally inside uploads directory
            String uploadDir = "uploads";
            File directory = new File(uploadDir);
            if (!directory.exists()) {
                directory.mkdir();
            }

            String fileName = student.getId() + "_" + fileType + "_" + file.getOriginalFilename();
            Path path = Paths.get(uploadDir + File.separator + fileName);
            Files.write(path, file.getBytes());

            String fileUrl = "/uploads/" + fileName;
            Document doc = new Document(student, file.getOriginalFilename(), fileType, fileUrl);
            documentRepository.save(doc);

            return ResponseEntity.ok(doc);
        } catch (IOException e) {
            return ResponseEntity.internalServerError().body(Map.of("message", "Failed to save file: " + e.getMessage()));
        }
    }

    @GetMapping("/documents")
    public ResponseEntity<?> getDocuments() {
        String email = getCurrentUserEmail();
        User student = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(documentRepository.findByStudentId(student.getId()));
    }
}

@RestController
@RequestMapping("/api/counselor")
@CrossOrigin
class CounselorController {
    @Autowired
    private StudentProfileRepository studentRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private AppointmentRepository appointmentRepository;
    @Autowired
    private NotificationRepository notificationRepository;

    private String getCurrentUserEmail() {
        return (String) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    }

    @GetMapping("/students")
    public ResponseEntity<?> getStudents() {
        // Return all student profiles along with their risk classifications
        List<StudentProfile> profiles = studentRepository.findAll();
        return ResponseEntity.ok(profiles);
    }

    @GetMapping("/appointments")
    public ResponseEntity<?> getAppointments() {
        String email = getCurrentUserEmail();
        User counselor = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(appointmentRepository.findByCounselorId(counselor.getId()));
    }

    @PostMapping("/appointments/{id}")
    public ResponseEntity<?> manageAppointment(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        String status = payload.get("status");
        if (status != null) {
            appointment.setStatus(status);
        }
        if (payload.containsKey("videoLink")) {
            appointment.setVideoLink(payload.get("videoLink"));
        }
        if (payload.containsKey("notes")) {
            appointment.setNotes(payload.get("notes"));
        }
        if (payload.containsKey("recommendations")) {
            appointment.setRecommendations(payload.get("recommendations"));
        }

        appointmentRepository.save(appointment);

        // Notify Student
        notificationRepository.save(new Notification(
                appointment.getStudent(),
                "Your appointment status with Prof. Amit Verma has been updated to: " + appointment.getStatus(),
                "COUNSELING"
        ));

        return ResponseEntity.ok(appointment);
    }
}

@RestController
@RequestMapping("/api/admin")
@CrossOrigin
class AdminController {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private StudentProfileRepository studentRepository;
    @Autowired
    private CollegeRepository collegeRepository;
    @Autowired
    private CourseRepository courseRepository;
    @Autowired
    private ScholarshipRepository scholarshipRepository;
    @Autowired
    private MlPredictionService mlService;

    @GetMapping("/analytics")
    public ResponseEntity<?> getAnalytics() {
        long totalStudents = userRepository.findByRole("STUDENT").size();
        
        List<StudentProfile> profiles = studentRepository.findAll();
        long highRiskCount = profiles.stream().filter(p -> "HIGH_RISK".equalsIgnoreCase(p.getRiskCategory())).count();
        long mediumRiskCount = profiles.stream().filter(p -> "MEDIUM_RISK".equalsIgnoreCase(p.getRiskCategory())).count();
        long lowRiskCount = profiles.stream().filter(p -> "LOW_RISK".equalsIgnoreCase(p.getRiskCategory())).count();

        long counselorCount = userRepository.findByRole("COUNSELOR").size();
        long collegeCount = collegeRepository.count();
        long courseCount = courseRepository.count();
        long scholarshipCount = scholarshipRepository.count();

        double avg12thMarks = profiles.stream().mapToDouble(StudentProfile::getMark12th).average().orElse(0.0);

        Map<String, Object> data = new HashMap<>();
        data.put("totalStudents", totalStudents);
        data.put("highRiskStudents", highRiskCount);
        data.put("mediumRiskStudents", mediumRiskCount);
        data.put("lowRiskStudents", lowRiskCount);
        data.put("counselors", counselorCount);
        data.put("collegesCount", collegeCount);
        data.put("coursesCount", courseCount);
        data.put("scholarshipsCount", scholarshipCount);
        data.put("averageMarks", Math.round(avg12thMarks * 10.0) / 10.0);

        return ResponseEntity.ok(data);
    }

    // College Catalog CRUD
    @GetMapping("/colleges")
    public ResponseEntity<?> getColleges() { return ResponseEntity.ok(collegeRepository.findAll()); }
    
    @PostMapping("/colleges")
    public ResponseEntity<?> addCollege(@RequestBody College college) {
        collegeRepository.save(college);
        return ResponseEntity.ok(college);
    }

    @DeleteMapping("/colleges/{id}")
    public ResponseEntity<?> deleteCollege(@PathVariable Long id) {
        collegeRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "College deleted"));
    }

    // Course Catalog CRUD
    @GetMapping("/courses")
    public ResponseEntity<?> getCourses() { return ResponseEntity.ok(courseRepository.findAll()); }

    @PostMapping("/courses")
    public ResponseEntity<?> addCourse(@RequestBody Course course) {
        courseRepository.save(course);
        return ResponseEntity.ok(course);
    }

    @DeleteMapping("/courses/{id}")
    public ResponseEntity<?> deleteCourse(@PathVariable Long id) {
        courseRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Course deleted"));
    }

    // Scholarship Catalog CRUD
    @GetMapping("/scholarships")
    public ResponseEntity<?> getScholarships() { return ResponseEntity.ok(scholarshipRepository.findAll()); }

    @PostMapping("/scholarships")
    public ResponseEntity<?> addScholarship(@RequestBody Scholarship scholarship) {
        scholarshipRepository.save(scholarship);
        return ResponseEntity.ok(scholarship);
    }

    @DeleteMapping("/scholarships/{id}")
    public ResponseEntity<?> deleteScholarship(@PathVariable Long id) {
        scholarshipRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Scholarship deleted"));
    }

    // ML Model Status and Retraining
    @GetMapping("/model")
    public ResponseEntity<?> getModelMetrics() {
        return ResponseEntity.ok(mlService.trainModel("Random Forest")); // Returns metrics
    }

    @PostMapping("/model/train")
    public ResponseEntity<?> trainModel(@RequestBody Map<String, String> payload) {
        String algo = payload.getOrDefault("algorithm", "Random Forest");
        return ResponseEntity.ok(mlService.trainModel(algo));
    }
}

@RestController
@RequestMapping("/api/chatbot")
@CrossOrigin
class ChatbotController {
    @Autowired
    private ChatbotService chatbotService;

    @PostMapping
    public ResponseEntity<?> chatbotResponse(@RequestBody Map<String, String> payload) {
        String message = payload.get("message");
        if (message == null || message.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("reply", "Please send a valid message."));
        }
        String reply = chatbotService.getChatbotResponse(message);
        return ResponseEntity.ok(Map.of("reply", reply));
    }
}
