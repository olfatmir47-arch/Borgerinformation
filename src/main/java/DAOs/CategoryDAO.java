package DAOs;

import app.config.HibernateConfig;
import java.util.List;
import entities.Category;
import entities.User;
import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityManagerFactory;

public class CategoryDAO {
private EntityManagerFactory emf;

    public CategoryDAO(EntityManagerFactory emf) {
        this.emf = emf;
    }


    public Category create(Category category) {
    EntityManager em = emf.createEntityManager();
    em.getTransaction().begin();
    em.persist(category);
    em.getTransaction().commit();
    em.close();
    return category;
}
    public Category findById(int id) {
        EntityManager em = emf.createEntityManager();
        Category foundCategory = em.find(Category.class, id);
        em.close();
        return foundCategory;

    }


    public Category findByName(String name) {
        EntityManager em = emf.createEntityManager();
        return em.createQuery(
                        "SELECT c FROM Category c WHERE c.name = :name", Category.class)
                .setParameter("name", name)
                .getResultStream()
                .findFirst()
                .orElse(null);

    }
public boolean isUsedByEvents(int id) {
    try (EntityManager em = emf.createEntityManager()) {
        Long count = em.createQuery(
                "SELECT COUNT(e) FROM Event e WHERE e.category.id = :categoryId",
                Long.class)
            .setParameter("categoryId", id)
            .getSingleResult();

        return count > 0;
    }
}

    public void delete(int id) {
        EntityManager em = emf.createEntityManager();
        em.getTransaction().begin();
        Category category = em.find(Category.class, id);
        if (category != null)
        {
            em.remove(category);
        }
        em.getTransaction().commit();
        em.close();
    }
    public List<Category> findAll() {
        EntityManager em = emf.createEntityManager();
        List<Category> categories = em.createQuery("SELECT c FROM Category c", Category.class)
                .getResultList();
        em.close();
        return categories;
    }

}
