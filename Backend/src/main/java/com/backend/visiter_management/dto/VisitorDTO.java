package com.backend.visiter_management.dto;

import java.time.LocalDateTime;

import lombok.Data;

@Data
public class VisitorDTO {
    private String name;
    private String contactNumber;
    private String reasonForVisit;
    private LocalDateTime entryTime;
    private LocalDateTime exitTime;
}