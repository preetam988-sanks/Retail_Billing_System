package com.myapp.retail.service;

import com.myapp.retail.io.UserRequest;
import com.myapp.retail.io.UserResponse;

import java.util.List;

public interface UserService {
    UserResponse createUser(UserRequest request);
    String getUserRole(String email);
    List<UserResponse> readUser();
    void deleteUser(String Id);
}
