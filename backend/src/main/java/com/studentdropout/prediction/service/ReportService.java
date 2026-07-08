package com.studentdropout.prediction.service;

import com.studentdropout.prediction.model.StudentProfile;
import com.lowagie.text.Document;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;
import java.io.ByteArrayOutputStream;
import java.util.List;

@Service
public class ReportService {

    public byte[] generateStudentProfilePdf(StudentProfile s) {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        try {
            Document document = new Document();
            PdfWriter.getInstance(document, out);
            document.open();
            
            document.add(new Paragraph("========================================="));
            document.add(new Paragraph("      STUDENT PERFORMANCE & RISK REPORT  "));
            document.add(new Paragraph("========================================="));
            document.add(new Paragraph("Student Name: " + s.getUser().getName()));
            document.add(new Paragraph("Roll Number:  " + s.getRollNo()));
            document.add(new Paragraph("Department:   " + s.getDepartment()));
            document.add(new Paragraph("Year/Semester: " + s.getYear() + " Year / " + s.getSemester() + " Semester"));
            document.add(new Paragraph("Contact Email: " + s.getUser().getEmail()));
            document.add(new Paragraph("-----------------------------------------"));
            document.add(new Paragraph("ACADEMIC METRICS:"));
            document.add(new Paragraph("Overall Attendance: " + s.getAttendance() + "%"));
            document.add(new Paragraph("Internal Marks average: " + s.getInternalMarks() + "%"));
            document.add(new Paragraph("Semester GPA: " + s.getSemGpa() + " CGPA"));
            document.add(new Paragraph("Assignment Score: " + s.getAssignmentScore() + "%"));
            document.add(new Paragraph("-----------------------------------------"));
            document.add(new Paragraph("AI DROPOUT PREDICTION:"));
            document.add(new Paragraph("Risk Score Probability: " + s.getRiskScore() + "%"));
            document.add(new Paragraph("Assigned Risk Level: " + s.getRiskCategory()));
            document.add(new Paragraph("Confidence Index: " + s.getConfidenceScore() + "%"));
            document.add(new Paragraph("Reasons: " + s.getReasons()));
            document.add(new Paragraph("Suggestions: " + s.getSuggestion()));
            document.add(new Paragraph("========================================="));
            
            document.close();
        } catch (Exception e) {
            e.printStackTrace();
        }
        return out.toByteArray();
    }

    public byte[] generateStudentsExcel(List<StudentProfile> students) {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        try (Workbook workbook = new XSSFWorkbook()) {
            Sheet sheet = workbook.createSheet("Cohort Registry");
            
            // Header Row
            Row headerRow = sheet.createRow(0);
            String[] columns = {"RollNo", "Name", "Department", "Attendance", "GPA", "Risk Score", "Risk Category"};
            for (int i = 0; i < columns.length; i++) {
                Cell cell = headerRow.createCell(i);
                cell.setCellValue(columns[i]);
                CellStyle style = workbook.createCellStyle();
                Font font = workbook.createFont();
                font.setBold(true);
                style.setFont(font);
                cell.setCellStyle(style);
            }
            
            // Data Rows
            int rowIdx = 1;
            for (StudentProfile s : students) {
                Row row = sheet.createRow(rowIdx++);
                row.createCell(0).setCellValue(s.getRollNo());
                row.createCell(1).setCellValue(s.getUser().getName());
                row.createCell(2).setCellValue(s.getDepartment());
                row.createCell(3).setCellValue(s.getAttendance() + "%");
                row.createCell(4).setCellValue(s.getSemGpa());
                row.createCell(5).setCellValue(s.getRiskScore() + "%");
                row.createCell(6).setCellValue(s.getRiskCategory());
            }
            
            workbook.write(out);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return out.toByteArray();
    }
}
