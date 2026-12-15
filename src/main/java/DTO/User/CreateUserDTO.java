package DTO.User;

import DTO.Address.CreateAddressDTO;
import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.regex.Pattern;

@Getter
@AllArgsConstructor
@NoArgsConstructor

public class CreateUserDTO {
    private String firstName;
    private String lastName;
    @JsonFormat(pattern = "dd-MM-yyyy")
    private LocalDate birthDate;
    private String email;
    private String password;
    private CreateAddressDTO address;

    private static final Pattern NAME_PATTERN =
            Pattern.compile("[a-zA-ZæøåÆØÅ'\\- ]+");
    private static final Pattern EMAIL_PATTERN =
            Pattern.compile("^[A-Za-z0-9._%+\\-]+@[A-Za-z0-9.\\-]+\\.[A-Za-z]{2,}$");

    public void validate() {
        validateName(firstName, "Firstname");
        validateName(lastName, "Lastname");
        validateBirthDate();
        validateEmail();
        validatePassword();

        if (address == null) {
            throw new IllegalArgumentException("Address is required");
        }
        address.validate();
    }

    private void validateName(String name, String fieldName) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException(fieldName + " is required");
        }
        if (name.length() > 50) {
            throw new IllegalArgumentException(fieldName + " must be at most 50 characters");
        }
        if (!NAME_PATTERN.matcher(name).matches()) {
            throw new IllegalArgumentException(fieldName + " must contain only letters");
        }
    }

    private void validateBirthDate() {
        if (birthDate == null) {
            throw new IllegalArgumentException("Birthdate is required (format: dd-MM-yyyy, fx 01-01-1999)");
        }
        if (birthDate.isAfter(LocalDate.now())) {
            throw new IllegalArgumentException("Birthdate cannot be in the future");
        }
        if (birthDate.isBefore(LocalDate.of(1900, 1, 1))) {
            throw new IllegalArgumentException("Birthdate is not valid");
        }
        // Valgfrit: minimumsalder
        // if (birthDate.isAfter(LocalDate.now().minusYears(13))) {
        //     throw new IllegalArgumentException("You must be at least 13 years old");
        // }
    }

    private void validateEmail() {
        if (email == null || email.isBlank()) {
            throw new IllegalArgumentException("Email is required");
        }
        if (email.length() > 100) {
            throw new IllegalArgumentException("Email must be at most 100 characters");
        }
        if (!EMAIL_PATTERN.matcher(email).matches()) {
            throw new IllegalArgumentException("Email is not valid");
        }
    }

    private void validatePassword() {
        if (password == null || password.isEmpty()) {
            throw new IllegalArgumentException("Password is required");
        }
        if (password.length() < 8) {
            throw new IllegalArgumentException("Password must be at least 8 characters");
        }
        if (password.length() > 72) {
            // BCrypt ignorerer alt efter 72 bytes
            throw new IllegalArgumentException("Password must be at most 72 characters");
        }
        if (!password.matches(".*[A-Za-z].*") || !password.matches(".*\\d.*")) {
            throw new IllegalArgumentException("Password must contain at least one letter and one digit");
        }
    }
}


