package com.aiinterview.backend.dto;

import lombok.Data;

@Data
public class UserRequest {

    private String fullName;

    private String email;

    private String password;

}