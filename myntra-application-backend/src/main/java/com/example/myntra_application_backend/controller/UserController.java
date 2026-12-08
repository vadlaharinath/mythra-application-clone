package com.example.myntra_application_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.myntra_application_backend.entity.User;
import com.example.myntra_application_backend.service.UserService;

@RestController
@RequestMapping("/api/aut")
public class UserController {
    private UserService userService;

    @Autowired
    public UserController(UserService userService){
        this.userService=userService;

    }
    @PostMapping("/signup")
    public String signup(@RequestBody User user){
        return userService.signup(user);


    }
    @PostMapping("/login")
    public String login(@RequestBody User user){
        return userService.login(user);
    }

    
}
