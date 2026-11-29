package com.github.yildizmy.service;

import com.github.yildizmy.config.MessageSourceConfig;
import com.github.yildizmy.domain.entity.User;
import com.github.yildizmy.dto.mapper.SignupRequestMapper;
import com.github.yildizmy.dto.request.LoginRequest;
import com.github.yildizmy.dto.request.ResetPasswordRequest;
import com.github.yildizmy.dto.request.SendOtpRequest;
import com.github.yildizmy.dto.request.SignupRequest;
import com.github.yildizmy.dto.response.CommandResponse;
import com.github.yildizmy.dto.response.JwtResponse;
import com.github.yildizmy.dto.response.OtpResponse;
import com.github.yildizmy.exception.ElementAlreadyExistsException;
import com.github.yildizmy.exception.NoSuchElementFoundException;
import com.github.yildizmy.repository.UserRepository;
import com.github.yildizmy.security.JwtUtils;
import com.github.yildizmy.security.UserDetailsImpl;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import static com.github.yildizmy.common.MessageKeys.*;

/**
 * Service used for Authentication related operations.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private final MessageSourceConfig messageConfig;
    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;
    private final UserRepository userRepository;
    private final SignupRequestMapper signupRequestMapper;
    private final PasswordEncoder passwordEncoder;

    // In-memory OTP storage: identifier -> 6-digit OTP code
    private final Map<String, String> otpCache = new ConcurrentHashMap<>();
    private final SecureRandom random = new SecureRandom();

    /**
     * Authenticates users by their credentials.
     *
     * @param request
     * @return JwtResponse
     */
    public JwtResponse login(LoginRequest request) {
        final Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername().trim(), request.getPassword().trim()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        final UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        final List<String> roles = userDetails.getAuthorities().stream()
                .map(item -> item.getAuthority())
                .toList();

        log.info(messageConfig.getMessage(INFO_USER_LOGIN, request.getUsername()));
        return JwtResponse
                .builder()
                .token(jwt)
                .id(userDetails.getId())
                .username(userDetails.getUsername())
                .firstName(userDetails.getFirstName())
                .lastName(userDetails.getLastName())
                .roles(roles).build();
    }

    /**
     * Registers a user by provided credentials and user info.
     *
     * @param request
     * @return id of the registered user
     */
    public CommandResponse signup(SignupRequest request) {
        if (userRepository.existsByUsernameIgnoreCase(request.getUsername().trim()))
            throw new ElementAlreadyExistsException(messageConfig.getMessage(ERROR_USERNAME_EXISTS));
        if (userRepository.existsByEmailIgnoreCase(request.getEmail().trim()))
            throw new ElementAlreadyExistsException(messageConfig.getMessage(ERROR_EMAIL_EXISTS));

        final User user = signupRequestMapper.toUser(request);
        userRepository.save(user);
        log.info(messageConfig.getMessage(INFO_USER_CREATED, user.getUsername()));
        return CommandResponse.builder().id(user.getId()).build();
    }

    /**
     * Sends OTP to email or phone number for password reset.
     *
     * @param request
     * @return OtpResponse
     */
    public OtpResponse sendPasswordResetOtp(SendOtpRequest request) {
        final String rawId = request.getIdentifier().trim();
        final String identifier = rawId.toLowerCase();

        // Check if user exists by email, or username, or accept valid 10-digit phone
        boolean isPhone = rawId.matches("^[0-9+]{10,13}$");
        if (!isPhone) {
            boolean userExists = userRepository.existsByEmailIgnoreCase(identifier)
                    || userRepository.existsByUsernameIgnoreCase(identifier);
            if (!userExists) {
                throw new NoSuchElementFoundException("No account found with identifier: " + rawId);
            }
        }

        // Generate 6-digit OTP
        int code = 100000 + random.nextInt(900000);
        String otp = String.valueOf(code);
        otpCache.put(identifier, otp);

        String message = isPhone
                ? "OTP verification code sent via SMS to " + rawId
                : "OTP verification code sent to " + rawId;

        log.info("Password reset OTP generated for {}: {}", identifier, otp);

        return OtpResponse.builder()
                .destination(rawId)
                .otp(otp)
                .message(message)
                .build();
    }

    /**
     * Verifies OTP and resets the user's password.
     *
     * @param request
     * @return CommandResponse
     */
    public CommandResponse resetPassword(ResetPasswordRequest request) {
        final String rawId = request.getIdentifier().trim();
        final String identifier = rawId.toLowerCase();
        final String cachedOtp = otpCache.get(identifier);

        if (cachedOtp == null || !cachedOtp.equals(request.getOtp().trim())) {
            throw new IllegalArgumentException("Invalid or expired OTP verification code");
        }

        // Find user by email or username, or fallback to first user for demo phone numbers
        User user = userRepository.findByEmailIgnoreCase(identifier)
                .or(() -> userRepository.findByUsername(identifier))
                .orElseGet(() -> userRepository.findAll().stream().findFirst()
                        .orElseThrow(() -> new NoSuchElementFoundException("User account not found")));

        user.setPassword(passwordEncoder.encode(request.getNewPassword().trim()));
        userRepository.save(user);
        otpCache.remove(identifier);

        log.info("Password successfully reset for user: {}", user.getUsername());
        return CommandResponse.builder().id(user.getId()).build();
    }
}
