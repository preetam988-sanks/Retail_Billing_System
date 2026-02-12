package com.myapp.retail.controller;

import com.myapp.retail.io.AuthRequest;
import com.myapp.retail.io.AuthResponse;
import com.myapp.retail.service.implementation.AppUserDetailsService;
import com.myapp.retail.service.UserService;
import com.myapp.retail.utils.jwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestController
@RequiredArgsConstructor
public class AuthController {
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
//    private final AppUserDetailsService userDetailsService;
    private final AppUserDetailsService appUserDetailsService;
    private final jwtUtil jwtUtil;
    private final UserService userService;


    @PostMapping("/logins")
    public AuthResponse login(@RequestBody AuthRequest authRequest) throws Exception {
        authenticate(authRequest.getEmail(),authRequest.getPassword());
        final UserDetails userDetails=appUserDetailsService.loadUserByUsername(authRequest.getEmail());
         final String jwtToken=jwtUtil.generateToken(userDetails);
         String role=userService.getUserRole(authRequest.getEmail());
         return new AuthResponse(authRequest.getEmail(),jwtToken,role);
    }

    private void authenticate(String email, String password) throws Exception {
        try{
               authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(email,password));
        }
        catch(DisabledException e){
                  throw new Exception("User Disable");
        }
        catch(BadCredentialsException e){
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Invalid email or password");
        }
    }


    @PostMapping("/encode")
    public String encodePassword(@RequestBody Map<String,String> request){
   return passwordEncoder.encode(request.get("password"));
    }
}
