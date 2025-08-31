package com.backend.visiter_management.controller;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.visiter_management.dto.VisitorDTO;
import com.backend.visiter_management.entity.Admin;
import com.backend.visiter_management.entity.Visitor;
import com.backend.visiter_management.repository.AdminRepository;
import com.backend.visiter_management.repository.VisitorRepository;
import com.backend.visiter_management.security.UserDetailsImpl;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/visitor")
public class VisitorController {
    @Autowired
    VisitorRepository visitorRepository;

    @Autowired
    AdminRepository adminRepository;

    @PostMapping("/add")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<?> addVisitor(@RequestBody VisitorDTO visitorDTO) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        Admin admin = adminRepository.findByUsername(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Error: Admin not found."));

        Visitor visitor = new Visitor();
        visitor.setName(visitorDTO.getName());
        visitor.setContactNumber(visitorDTO.getContactNumber());
        visitor.setReasonForVisit(visitorDTO.getReasonForVisit());
        visitor.setEntryTime(LocalDateTime.now());
        visitor.setAdmin(admin);

        visitorRepository.save(visitor);

        return ResponseEntity.ok("Visitor added successfully!");
    }

    @PostMapping("/exit")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<?> markExit(@RequestBody Long visitorId) {
        Visitor visitor = visitorRepository.findById(visitorId)
                .orElseThrow(() -> new RuntimeException("Error: Visitor not found."));

        visitor.setExitTime(LocalDateTime.now());
        visitorRepository.save(visitor);

        return ResponseEntity.ok("Exit time recorded successfully!");
    }

    @GetMapping("/all")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<?> getAllVisitors() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        List<Visitor> visitors = visitorRepository.findByAdminId(userDetails.getId());

        return ResponseEntity.ok(visitors);
    }
}