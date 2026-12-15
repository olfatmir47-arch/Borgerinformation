package DTO.Address;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.regex.Pattern;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter

public class CreateAddressDTO {
    private String streetName;
    private String number;
    private String floor;
    private String door;
    private String postalCode;
    private String cityName;

    private static final Pattern STREET_PATTERN =
            Pattern.compile("[a-zA-ZæøåÆØÅ0-9.'\\- ]+");

    public void validate() {
        if (streetName == null || streetName.isBlank()) {
            throw new IllegalArgumentException("Street name is required");
        }
        if (streetName.length() > 100 || !STREET_PATTERN.matcher(streetName).matches()) {
            throw new IllegalArgumentException("Street name is not valid");
        }

        if (number == null || number.isBlank()) {
            throw new IllegalArgumentException("Street number is required");
        }
        // fx 12, 12A, 12B
        if (!number.matches("\\d{1,4}[A-Za-z]?")) {
            throw new IllegalArgumentException("Street number is not valid (fx 12 or 12A)");
        }

        if (floor != null && !floor.isBlank() && floor.length() > 10) {
            throw new IllegalArgumentException("Floor is not valid");
        }

        if (postalCode == null || !postalCode.matches("\\d{4}")) {
            throw new IllegalArgumentException("Postal code must be 4 digits");
        }

        if (cityName == null || cityName.isBlank()) {
            throw new IllegalArgumentException("City name is required");
        }
        if (cityName.length() > 50 || !cityName.matches("[a-zA-ZæøåÆØÅ'\\- ]+")) {
            throw new IllegalArgumentException("City name is not valid");
        }
    }
}
