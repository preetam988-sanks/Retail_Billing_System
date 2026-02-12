package com.myapp.retail.service.implementation;

import com.myapp.retail.entity.UserEntity;
import com.myapp.retail.io.UserRequest;
import com.myapp.retail.io.UserResponse;
import com.myapp.retail.repo.UserRepo;
import com.myapp.retail.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserServiceIMPL implements UserService {
    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;
    @Override
    public UserResponse createUser(UserRequest request) {
        UserEntity newUser=convertToEntity(request);
        newUser=userRepo.save(newUser);
        return convertToResponse(newUser);
    }

    private UserResponse convertToResponse(UserEntity newUser) {
          return  UserResponse.builder()
                .name(newUser.getName())
                   .email(newUser.getEmail())
                   .userId(newUser.getUserId())
//                   .password(newUser.getPassword())
                   .createdAt(newUser.getCreatedAt())
                   .updatedAt(newUser.getUpdatedAt())
                   .role(newUser.getRole())
                   .build();
    }

    private UserEntity convertToEntity(UserRequest request) {
       return  UserEntity.builder()
                .userId(UUID.randomUUID().toString())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole().toUpperCase())
                .name(request.getName())
                .build();
    }

    @Override
    public String getUserRole(String email) {
        UserEntity existingUser=userRepo.findByEmail(email)
                .orElseThrow(()->new UsernameNotFoundException("User Not Found"+email));
   return existingUser.getRole();
    }

    @Override
    public List<UserResponse> readUser() {
       return userRepo.findAll()
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteUser(String Id) {
        UserEntity existingUser=userRepo.findByUserId(Id).orElseThrow(()->new UsernameNotFoundException("User Not Found"+Id));
        userRepo.delete(existingUser);

    }
}
