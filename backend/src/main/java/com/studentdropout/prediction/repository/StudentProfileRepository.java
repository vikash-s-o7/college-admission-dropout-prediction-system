package com.studentdropout.prediction.repository;

import com.studentdropout.prediction.model.StudentProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface StudentProfileRepository extends JpaRepository<StudentProfile, Long> {
    Optional<StudentProfile> findByUserEmail(String email);
    Optional<StudentProfile> findByRollNo(String rollNo);
}
