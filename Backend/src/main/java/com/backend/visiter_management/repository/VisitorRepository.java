package com.backend.visiter_management.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.backend.visiter_management.entity.Visitor;
import java.util.List;

public interface VisitorRepository extends JpaRepository<Visitor, Long> {
    List<Visitor> findByAdminId(Long adminId);
}