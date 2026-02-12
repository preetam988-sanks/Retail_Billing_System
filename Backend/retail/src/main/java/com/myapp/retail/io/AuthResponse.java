package com.myapp.retail.io;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@AllArgsConstructor
//@NoArgsConstructor

public class AuthResponse {
    private String email;
//    private String password;
    private String token;
    private String role;

}
