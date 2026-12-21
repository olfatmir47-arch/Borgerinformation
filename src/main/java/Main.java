
import app.config.AppConfig;

import app.config.HibernateConfig;
import io.javalin.Javalin;
import io.javalin.json.JavalinJackson;


import java.net.UnknownHostException;

public class Main {

    public static void main(String[] args) throws UnknownHostException {

        Javalin app = Javalin.create(config -> {
            config.jsonMapper(new JavalinJackson());

            config.bundledPlugins.enableCors(cors -> {
                cors.addRule(it -> {
                    it.allowHost("http://localhost:5173");
                });
            });
        }).start(7070);
        app.exception(Exception.class, (e, ctx) -> {
            e.printStackTrace();
            ctx.status(500).json("Internal Server Error");
        });

        AppConfig.configure(app, HibernateConfig.getEntityManagerFactory());


    }
}
