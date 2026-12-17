package DTO.Event;

import DTO.Address.AddressDTO;
import DTO.Category.CategoryDTO;
import entities.Event;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class AdminEventDTO {
    private int id;
    private String name;
    private String description;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private AddressDTO address;
    private CategoryDTO category;   
    private LocalDateTime createdAt;
    private String createdBy;

    public AdminEventDTO(Event event) {
        this.id = event.getId();
        this.name = event.getNameOfOccurrence();
        this.description = event.getDescription();
        this.startTime = event.getStartTime();
        this.endTime = event.getEndTime();
        this.address = new AddressDTO(event.getAddress());
        this.category = new CategoryDTO(event.getCategory());
        this.createdAt = event.getCreatedAt();
       // this.createdBy = event.getUser().getFirstName() + " " + event.getUser().getLastName();
    
        if (event.getUser() != null) {
    this.createdBy = event.getUser().getFirstName() + " "
            + event.getUser().getLastName();
} else {
    this.createdBy = "Ukendt";
}
    } 
}
