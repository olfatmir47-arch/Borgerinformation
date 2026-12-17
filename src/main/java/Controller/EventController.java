package Controller;

import DTO.Event.CreateEventDTO;
import DTO.Event.EventDTO;
import DTO.Event.AdminEventDTO;
import Service.EventService;
import dk.bugelhartmann.UserDTO;
import entities.Event;
import entities.User;
import io.javalin.http.Context;
import DAOs.UserDAOImpl;
import io.javalin.http.UnauthorizedResponse;

import java.util.List;

public class EventController {
private EventService eventService;
private UserDAOImpl userDAO;

    public EventController(EventService eventService, UserDAOImpl userDAO) {
        this.eventService = eventService;
        this.userDAO = userDAO;
    }

    public void createEvent(Context ctx) {
        CreateEventDTO dto = ctx.bodyAsClass(CreateEventDTO.class);

        UserDTO userDTO = ctx.attribute("user");
        if (userDTO == null) {
            throw new UnauthorizedResponse("No authenticated user");
        }

        User currentUser = userDAO.findByEmail(userDTO.getUsername());
        if (currentUser == null) {
            throw new UnauthorizedResponse("User not found");
        }

        Event event = eventService.createEvent(dto, currentUser);
        EventDTO response = new EventDTO();
        response.setName(dto.getName());
        ctx.json(response);
    }

    public void getAllEventsByCategory(Context ctx){
        int categoryId = Integer.parseInt(ctx.pathParam("id"));
        List<Event> events = eventService.getAllEventsByCategory(categoryId);

        List<EventDTO> response = events.stream().map(EventDTO::new).toList();
       ctx.json(response);
    }

    public void GetAllEvents(Context ctx) {
        List<Event> events = eventService.findAll();

        List<EventDTO> response = events.stream().map(EventDTO::new).toList();
        ctx.json(response);
    }
    public void getAllEventsAdmin(Context ctx) {
        List<Event> events = eventService.findAll();

        List<AdminEventDTO> response = events.stream().map(AdminEventDTO::new).toList();
        ctx.json(response);
    }

    public void getEventsByPostalCode( Context ctx) {
        String postalCode = (ctx.pathParam("postalCode"));
        List<Event> events = eventService.getAllEventsByPostalCode(postalCode);

        List<EventDTO> response = events.stream().map(EventDTO::new).toList();
        ctx.json(response);
    }

    public void getEventsByUser(Context ctx) {

        UserDTO userDTO = ctx.attribute("user");
        if (userDTO == null) {
            throw new UnauthorizedResponse("No authenticated user");
        }

        User currentUser = userDAO.findByEmail(userDTO.getUsername());
        if (currentUser == null) {
            throw new UnauthorizedResponse("User not found");
        }
        List<Event> events = eventService.getAllEventsByUser(currentUser);
        List<EventDTO> response = events.stream().map(EventDTO::new).toList();
        ctx.json(response);
    }
}
