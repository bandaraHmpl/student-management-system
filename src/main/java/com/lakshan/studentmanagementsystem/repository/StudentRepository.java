package com.lakshan.studentmanagementsystem.repository;

import com.lakshan.studentmanagementsystem.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long>{
}
