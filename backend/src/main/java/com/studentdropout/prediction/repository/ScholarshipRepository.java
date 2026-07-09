package com.studentdropout.prediction.repository;

import com.studentdropout.prediction.model.Scholarship;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ScholarshipRepository extends JpaRepository<Scholarship, Long> {
    List<Scholarship> findByMinimumGpaLessThanEqualAndMaxFamilyIncomeGreaterThanEqual(double gpa, double income);
}
