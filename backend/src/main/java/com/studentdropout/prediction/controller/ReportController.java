package com.studentdropout.prediction.controller;

import com.studentdropout.prediction.model.StudentProfile;
import com.studentdropout.prediction.repository.StudentProfileRepository;
import com.studentdropout.prediction.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:5173")
public class ReportController {

    @Autowired
    private StudentProfileRepository studentRepository;

    @Autowired
    private ReportService reportService;

    @GetMapping("/student/{id}/pdf")
    public ResponseEntity<byte[]> downloadStudentPdf(@PathVariable Long id) {
        return studentRepository.findById(id)
                .map(s -> {
                    byte[] contents = reportService.generateStudentProfilePdf(s);
                    return ResponseEntity.ok()
                            .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=" + s.getUser().getName().replace(" ", "_") + "_Report.pdf")
                            .contentType(MediaType.APPLICATION_PDF)
                            .body(contents);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/faculty/excel")
    public ResponseEntity<byte[]> downloadFacultyExcel() {
        List<StudentProfile> list = studentRepository.findAll();
        byte[] contents = reportService.generateStudentsExcel(list);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=Students_Cohort_Risk_Registry.xlsx")
                .contentType(MediaType.parseMediaType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))
                .body(contents);
    }
}
