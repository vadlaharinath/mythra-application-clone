package com.example.myntra_application_backend.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.web.bind.annotation.RestController;

import com.example.myntra_application_backend.entity.User;

@RestController
public interface UserRepo extends JpaRepository<User,Integer> {
    static Optional<User> findByNumber(String number) {
        return null;
    }


    
}
