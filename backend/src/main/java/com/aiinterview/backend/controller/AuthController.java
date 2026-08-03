package com.aiinterview.backend.controller;

import com.aiinterview.backend.dto.LoginRequest;
import com.aiinterview.backend.dto.UserRequest;
import com.aiinterview.backend.dto.UserResponse;
import com.aiinterview.backend.service.AuthService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService service;

    public AuthController(AuthService service) {
        this.service = service;
    }

    @PostMapping("/register")
    public UserResponse register(@RequestBody UserRequest request) {
        return service.register(request);
    }

    @PostMapping("/login")
    public String login(@RequestBody LoginRequest request) {
        return service.login(request);
    }
}