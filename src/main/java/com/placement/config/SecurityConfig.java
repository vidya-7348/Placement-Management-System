
package com.placement.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())

            .securityContext(context ->
                context.requireExplicitSave(false)
            )

            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )

            .exceptionHandling(exception -> exception
                .authenticationEntryPoint((request, response, authException) ->
                    response.setStatus(HttpStatus.UNAUTHORIZED.value())
                )
            )

            .authorizeHttpRequests(auth -> auth

                // Public frontend pages and resources
                .requestMatchers(
                    "/",
                    "/index.html",
                    "/register.html",
                    "/student-dashboard.html",
                    "/student-profile.html",
                    "/profile.html",
                    "/jobs.html",
                    "/applications.html",
                    "/admin-dashboard.html",
                    "/manage-students.html",
                    "/manage-companies.html",
                    "/manage-jobs.html",
                    "/manage-applications.html",
                    "/css/**",
                    "/js/**",
                    "/images/**"
                ).permitAll()

                // Public APIs
                .requestMatchers("/users/register", "/users/login").permitAll()

                // Students can create their own profile
                .requestMatchers(HttpMethod.POST, "/students/add")
                    .hasRole("STUDENT")

                // Students can view their own profile
                .requestMatchers(HttpMethod.GET, "/students/my-profile")
                    .hasRole("STUDENT")

                // ADMIN can manage other student operations
                .requestMatchers("/students/**")
                    .hasRole("ADMIN")

                // Companies: ADMIN and STUDENT can view
                .requestMatchers(HttpMethod.GET, "/companies/**")
                    .hasAnyRole("ADMIN", "STUDENT")

                // Companies: ADMIN can manage
                .requestMatchers("/companies/**")
                    .hasRole("ADMIN")

                // Jobs: ADMIN and STUDENT can view
                .requestMatchers(HttpMethod.GET, "/jobs/**")
                    .hasAnyRole("ADMIN", "STUDENT")

                // Jobs: ADMIN can manage
                .requestMatchers("/jobs/**")
                    .hasRole("ADMIN")

                // Students can apply for jobs
                .requestMatchers(HttpMethod.POST, "/applications/apply")
                    .hasRole("STUDENT")

                // Students can view their own applications
                .requestMatchers(HttpMethod.GET, "/applications/my-applications")
                    .hasRole("STUDENT")

                // ADMIN can manage applications
                .requestMatchers("/applications/**")
                    .hasRole("ADMIN")

                // Everything else requires authentication
                .anyRequest().authenticated()
            )

            .addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }
}
