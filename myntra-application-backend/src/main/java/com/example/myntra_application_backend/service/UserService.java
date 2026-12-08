package com.example.myntra_application_backend.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.myntra_application_backend.entity.User;
import com.example.myntra_application_backend.repository.UserRepo;

@Service
public class UserService {
    private UserRepo userRepo;
    private BCryptPasswordEncoder passwordEncoder;

   @Autowired
    public UserService(UserRepo userRepo, BCryptPasswordEncoder passwordEncoder) {
        this.userRepo = userRepo;
        this.passwordEncoder = passwordEncoder;
    }
    
     public String signup(User user){
        Optional<User> existUser=UserRepo.findByNumber(user.getNumber());
        if(existUser.isPresent()){
            return "User already exists";
        }else{
            user.setPassword(passwordEncoder.encode(user.getPassword()));
            userRepo.save(user);
            return "User registered successfully";
        }
        
    }
    public String login(User user){
        Optional<User> dbUser=UserRepo.findByNumber(user.getNumber());
        if(dbUser.isEmpty()){
            return "Username does not exist";
        }
        if (!passwordEncoder.matches(user.getPassword(), dbUser.get().getPassword())) {
            return "Password is wrong";
        }
        return "Login Successfully";
    }
      
    

}
