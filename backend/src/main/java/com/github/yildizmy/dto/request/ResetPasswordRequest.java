package com.github.yildizmy.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ResetPasswordRequest {

    @NotBlank(message = "Identifier is required")
    private String identifier;

    @NotBlank(message = "Verification code is required")
    private String otp;

    @Size(min = 6, max = 100, message = "{validation.user.password.length}")
    @NotBlank(message = "{validation.user.password.required}")
    private String newPassword;
}
