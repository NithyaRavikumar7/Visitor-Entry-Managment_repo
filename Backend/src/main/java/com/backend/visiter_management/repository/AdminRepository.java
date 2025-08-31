package com.backend.visiter_management.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.visiter_management.entity.Admin;
import java.util.Optional;

public interface AdminRepository extends JpaRepository<Admin, Long> {
    Optional<Admin> findByUsername(String username);

    Boolean existsByUsername(String username);
}