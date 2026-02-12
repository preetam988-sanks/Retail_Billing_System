package com.myapp.retail.config;

import com.myapp.retail.Filters.JwtRequestFilters;
import com.myapp.retail.service.implementation.AppUserDetailsService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.filter.CorsFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import java.util.List;


@Configuration
@EnableWebSecurity
//@RequiredArgsConstructor
public class SecurityConfig {
    private final AppUserDetailsService detailsService;
    private final JwtRequestFilters filters;
    @Autowired
    public SecurityConfig(AppUserDetailsService detailsService,JwtRequestFilters filters) {
        this.detailsService = detailsService;
        this.filters = filters;
    }

   @Bean
   public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
      return  http.cors(Customizer.withDefaults())
               .csrf(AbstractHttpConfigurer::disable)
               .authorizeHttpRequests(auth->auth.requestMatchers("/encode","/logins","/error").permitAll()
                       .requestMatchers("/catagories","/items","/orders","/payments","/dashboard").hasAnyRole("USER","ADMIN")
                       .requestMatchers("/admin/**","/admin/**").hasAnyRole("ADMIN")
                       .anyRequest().authenticated())
              .addFilterBefore(filters, UsernamePasswordAuthenticationFilter.class)
               .sessionManagement(session->session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)).build();
    }
   @Bean
   public PasswordEncoder passwordEncoder(){
       return new BCryptPasswordEncoder();
   }

    @Deprecated
    @Bean
    public CorsFilter corsFilter() {
        return new CorsFilter(corsConfigurationSource());

    }

    @Bean
    public UrlBasedCorsConfigurationSource corsConfigurationSource() {
             CorsConfiguration config=new CorsConfiguration();
             config.setAllowedOrigins(List.of("http://localhost:5173"));
             config.setAllowedMethods(List.of("GET","POST","PUT","DELETE"));
             config.setAllowedHeaders(List.of("Authorization","Content-Type"));
             config.setAllowCredentials(true);
             UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
             source.registerCorsConfiguration("/**",config);
             return source;

    }
    @Bean
    public AuthenticationManager authenticationManagerBean(AppUserDetailsService appUserDetailsService) throws Exception {
       DaoAuthenticationProvider authenticationProvider = new DaoAuthenticationProvider();
       authenticationProvider.setUserDetailsService(appUserDetailsService);
       authenticationProvider.setPasswordEncoder(passwordEncoder());
       return new ProviderManager(authenticationProvider);
    }

}
