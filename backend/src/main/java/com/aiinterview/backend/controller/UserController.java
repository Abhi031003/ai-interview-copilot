package com.aiinterview.backend.controller;

import com.aiinterview.backend.dto.UserRequest;
import com.aiinterview.backend.dto.UserResponse;
import com.aiinterview.backend.entity.User;
import com.aiinterview.backend.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService service;

    public UserController(UserService service) {
        this.service = service;
    }

    @PostMapping("/register")
    public UserResponse register(@RequestBody UserRequest request) {
        return service.register(request);
    }

    @GetMapping
    public List<User> getUsers() {
        return service.getAllUsers();
    }

}