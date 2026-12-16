package Service;

import java.util.List;
import DAOs.CategoryDAO;
import DTO.Category.CategoryDTO;
import DTO.Category.CreateCategoryDTO;
import entities.Category;


public class CategoryService {
    private final CategoryDAO categoryDAO;

    public CategoryService(CategoryDAO categoryDAO) {
        this.categoryDAO = categoryDAO;
    }

    public Category createCategory(CreateCategoryDTO dto){
        Category existing = categoryDAO.findByName(dto.getName());
        if (existing != null) {
            throw new IllegalArgumentException("Category already exists");
        }
        Category category = new Category();
        category.setName(dto.getName());
        Category result = categoryDAO.create(category);
        return result;
    }

    public void delete(int id){ 
        if (categoryDAO.isUsedByEvents(id)) {
            throw new IllegalArgumentException("Category is being used and cannot be deleted");
        }
        categoryDAO.delete(id);
    }
    
    public List<Category> getAllCategories() {
        return categoryDAO.findAll();
    }
}
