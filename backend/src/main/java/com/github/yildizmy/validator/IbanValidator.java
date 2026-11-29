package com.github.yildizmy.validator;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.regex.Pattern;

import static com.github.yildizmy.common.Constants.*;

/**
 * Used for validating Indian payment identifiers (UPI ID, IFSC + Account, Account Number)
 * as well as standard IBAN numbers.
 */
@Slf4j
@RequiredArgsConstructor
@Component
public class IbanValidator implements ConstraintValidator<ValidIban, String> {

    private static final Pattern UPI_PATTERN = Pattern.compile("^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$");
    private static final Pattern IFSC_ACCOUNT_PATTERN = Pattern.compile("^[A-Z]{4}0[A-Z0-9]{6}[- ]?[0-9]{9,18}$");
    private static final Pattern IFSC_PATTERN = Pattern.compile("^[A-Z]{4}0[A-Z0-9]{6}$");
    private static final Pattern ACCOUNT_NUMBER_PATTERN = Pattern.compile("^[0-9]{9,18}$");

    @Override
    public boolean isValid(String identifier, ConstraintValidatorContext context) {
        if (identifier == null || identifier.trim().isEmpty()) {
            return false;
        }
        String trimmed = identifier.trim();

        // Accept Indian UPI IDs, IFSC+Account, IFSC, or 9-18 digit Indian bank account numbers
        if (UPI_PATTERN.matcher(trimmed).matches()
                || IFSC_ACCOUNT_PATTERN.matcher(trimmed.toUpperCase()).matches()
                || IFSC_PATTERN.matcher(trimmed.toUpperCase()).matches()
                || ACCOUNT_NUMBER_PATTERN.matcher(trimmed).matches()) {
            return true;
        }

        // Fallback: standard IBAN mod-97 check
        if (trimmed.length() < IBAN_MIN_SIZE || trimmed.length() > IBAN_MAX_SIZE) {
            return false;
        }
        String reformat = trimmed.substring(4) + trimmed.substring(0, 4);
        long total = 0;

        for (int i = 0; i < reformat.length(); i++) {
            int charValue = Character.getNumericValue(reformat.charAt(i));

            if (charValue < 0 || charValue > 35)
                return false;

            total = (charValue > 9 ? total * 100 : total * 10) + charValue;

            if (total > IBAN_MAX)
                total = (total % IBAN_MODULUS);
        }
        return (total % IBAN_MODULUS) == 1;
    }
}
