
package com.example.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class TestController {

    @GetMapping("/public")
    public String publicApi(){
        return "Public API";
    }

    @GetMapping("/user")
    public String userApi(){
        return "User Content";
    }

    @GetMapping("/admin")
    public String adminApi(){
        return "Admin Content";
    }
}
