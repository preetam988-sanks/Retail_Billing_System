package com.myapp.retail.controller;

import com.myapp.retail.io.UserRequest;
import com.myapp.retail.io.UserResponse;
import com.myapp.retail.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@ResponseStatus(HttpStatus.CREATED)
@RequiredArgsConstructor
@RequestMapping("/admin")
public class UserController {
    private final UserService userService;
    @PostMapping("/register")
   public UserResponse registerUser(@RequestBody UserRequest userRequest){
        try{
             return userService.createUser(userRequest);
        }
        catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Unable To create User "+e.getMessage());
        }
    }
@GetMapping("/users")
    public List<UserResponse> readUsers(){
        return userService.readUser();
    }
    @DeleteMapping("/users/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteUser(@PathVariable String id){
       try {
           userService.deleteUser(id);
       }
       catch (Exception e) {
       throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Unable to delete User "+e.getMessage());}
    }

}

