package com.studentdropout.prediction.repository;

import com.studentdropout.prediction.model.CounselingAppointment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CounselingAppointmentRepository extends JpaRepository<CounselingAppointment, Long> {
    List<CounselingAppointment> findByStudentId(Long studentId);
}
