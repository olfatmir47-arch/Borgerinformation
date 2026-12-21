package Service;

import DAOs.AddressDAO;
import DAOs.CityDAO;
import DAOs.UserDAOImpl;
import DTO.Address.CoordinatesDTO;
import DTO.User.CreateUserDTO;
import DTO.User.UserDTO;
import app.exceptions.ApiException;
import entities.Address;
import entities.City;
import entities.Role;
import entities.User;

import java.util.List;

public class UserService {

    private UserDAOImpl userDAO;
    private CityDAO cityDAO;
    private AddressDAO addressDAO;
    private GeocodingService geocodingService;

    public UserService(UserDAOImpl userDAO, CityDAO cityDAO, AddressDAO addressDAO, GeocodingService geocodingService){
        this.userDAO = userDAO;
        this.cityDAO = cityDAO;
        this.addressDAO = addressDAO;
        this.geocodingService = geocodingService;
    }

    public User createUser(CreateUserDTO dto) {

        try {
            dto.validate();
        } catch (IllegalArgumentException e) {
            throw new ApiException(400, e.getMessage());
        }

        String email = dto.getEmail().trim().toLowerCase();

        // 1. Tjek om brugeren findes, FØR du opretter by og adresse
        if (userDAO.findByEmail(email) != null) {
            throw new ApiException(409, "Der findes allerede en bruger med den e-mailadresse.");
        }

        City city = cityDAO.findByPostalCode(dto.getAddress().getPostalCode());

        if (city == null) {
            City newCity = new City();

            newCity.setPostalCode(dto.getAddress().getPostalCode());
            newCity.setCityName(dto.getAddress().getCityName());
            cityDAO.createCity(newCity);
            city = newCity;
        }

        Address address = addressDAO.findAddress(
                dto.getAddress().getStreetName(),
                dto.getAddress().getNumber(),
                dto.getAddress().getFloor(),
                dto.getAddress().getDoor(),
                city
        );

        CoordinatesDTO coords = null;
        if (address == null) {
            coords = geocodingService.geocode(
                    dto.getAddress().getStreetName(),
                    dto.getAddress().getNumber(),
                    city.getPostalCode(),
                    city.getCityName()
            );


            address = new Address();
            address.setStreetName(dto.getAddress().getStreetName());
            address.setNumber(dto.getAddress().getNumber());
            address.setFloor(dto.getAddress().getFloor());
            address.setDoor(dto.getAddress().getDoor());
            address.setLat(coords.getLat());
            address.setLng(coords.getLng());
            address.setCity(city);

            addressDAO.createAddress(address);
        }

        User user = new User();
        user.setFirstName(dto.getFirstName());
        user.setLastName(dto.getLastName());
        user.setDateOfBirth(dto.getBirthDate());
        user.setEmail(dto.getEmail());
        user.setPassword(dto.getPassword());
        user.setAddress(address);
        user.setRole(Role.USER);


        User result = userDAO.createUser(user);

        return result;
    }

    public User findUserById(int id){
        return userDAO.findById(id);
    }

    public List<UserDTO> getAllUsers(){
        List<User>users = userDAO.findAllUsers();
        return users.stream().map(UserDTO::new).toList();
    }

    public User updateUser(int id, CreateUserDTO dto, dk.bugelhartmann.UserDTO loggedInUser){
        String email = loggedInUser.getUsername();
        User currentUser = userDAO.findByEmail(email);

        if (currentUser == null) {
            throw new ApiException(404, "User not found");
        }

        boolean isAdmin = loggedInUser.getRoles().contains("ADMIN");

       if(!isAdmin && !currentUser.getId().equals(id)) {
           throw new ApiException(403, "Forbidden");
       }

        User user = userDAO.findById(id);

        if (user == null) {
            throw new ApiException(404, "User not found");
        }

        user.setFirstName(dto.getFirstName());
        user.setLastName(dto.getLastName());
        user.setEmail(dto.getEmail());
        user.setDateOfBirth(dto.getBirthDate());

        
        City city = cityDAO.findByPostalCode(dto.getAddress().getPostalCode());

        if(city == null) {
            city = new City();
            city.setPostalCode(dto.getAddress().getPostalCode());
            city.setCityName(dto.getAddress().getCityName());
            cityDAO.createCity(city);
        }

               Address address = addressDAO.findAddress(
                dto.getAddress().getStreetName(),
                dto.getAddress().getNumber(),
                dto.getAddress().getFloor(),
                dto.getAddress().getDoor(),
                city
        );

                CoordinatesDTO coords = null;
        if (address == null) {
            coords = geocodingService.geocode(
                    dto.getAddress().getStreetName(),
                    dto.getAddress().getNumber(),
                    city.getPostalCode(),
                    city.getCityName()
            );


            address = new Address();
            address.setStreetName(dto.getAddress().getStreetName());
            address.setNumber(dto.getAddress().getNumber());
            address.setFloor(dto.getAddress().getFloor());
            address.setDoor(dto.getAddress().getDoor());
            address.setLat(coords.getLat());
            address.setLng(coords.getLng());
            address.setCity(city);

            addressDAO.createAddress(address);
        }
        user.setAddress(address);
        return userDAO.update(user);
    }

    public void delete(int id, dk.bugelhartmann.UserDTO loggedInUser){
        String email = loggedInUser.getUsername();
        User currentUser = userDAO.findByEmail(email);

        if (currentUser == null) {
            throw new ApiException(404, "User not found");
        }

        boolean isAdmin = loggedInUser.getRoles().contains("ADMIN");

        if(!isAdmin && !currentUser.getId().equals(id)) {
            throw new ApiException(403, "Forbidden");
        }

        User user = userDAO.findById(id);
        if(user == null) {
            throw new ApiException(404, "User not found");
        }
        userDAO.delete(id);
    }

}

