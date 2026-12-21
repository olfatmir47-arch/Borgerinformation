package Controller;


import DTO.User.CreateUserDTO;
import DTO.User.UserDTO;
import Service.UserService;
import app.exceptions.ApiException;
import entities.User;
import io.javalin.http.Context;

import java.util.List;
import java.util.Map;

public class UserController {
    private final UserService userService;

    public UserController(UserService userService){
        this.userService = userService;
    }

    public void getUserById(Context ctx){
        int id = Integer.parseInt(ctx.pathParam("id"));
        User user = userService.findUserById(id);
        UserDTO userDTO = new UserDTO();
        userDTO.setFirstName(user.getFirstName());
        userDTO.setLastName(user.getLastName());
        userDTO.setEmail(user.getEmail());
        ctx.json(userDTO);
    }

    public void createUser(Context ctx){
        CreateUserDTO dto = ctx.bodyAsClass(CreateUserDTO.class);
        User user;
        try {
            user = userService.createUser(dto);
        } catch (ApiException e) {
            if (e.getCode() != 400 && e.getCode() != 409) {
                throw e;
            }
            ctx.status(e.getCode()).json(Map.of("message", e.getMessage()));
            return;
        }
        UserDTO userDTO = new UserDTO();
        userDTO.setFirstName(user.getFirstName());
        userDTO.setLastName(user.getLastName());
        userDTO.setEmail(user.getEmail());
        ctx.json(userDTO);
    }

    public void getAllUsers(Context ctx){
        List<UserDTO> users = userService.getAllUsers();
        ctx.json(users);
    }

    public void updateUser(Context ctx) {
        int id = Integer.parseInt(ctx.pathParam("id"));
        CreateUserDTO dto = ctx.bodyAsClass(CreateUserDTO.class);
        dk.bugelhartmann.UserDTO loggedInUser = ctx.attribute("user");
        User updated = userService.updateUser(id, dto, loggedInUser);
        ctx.json(updated);
    }

    public void deleteUser(Context ctx) {
        int id = Integer.parseInt(ctx.pathParam("id"));
        dk.bugelhartmann.UserDTO loggedInUser = ctx.attribute("user");
        userService.delete(id, loggedInUser);
        ctx.status(204);
    }
}

