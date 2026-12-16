package Controller;

import DTO.Category.CategoryDTO;
import DTO.Category.CreateCategoryDTO;
import Service.CategoryService;
import entities.Category;
import io.javalin.http.Context;
import java.util.List;

public class CategoryController {

    private CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    public void createCategory(Context ctx) {
        CreateCategoryDTO dto = ctx.bodyAsClass(CreateCategoryDTO.class);
        Category category = categoryService.createCategory(dto);

        CategoryDTO response = new CategoryDTO(category);

        ctx.json(response);
    }

    public void deleteCategory(Context ctx) {
        int id = Integer.parseInt(ctx.pathParam("id"));
        try {
        categoryService.delete(id);
        ctx.status(204);
        } catch (IllegalArgumentException e) {
            ctx.status(400).json(e.getMessage());
        }
    }

    public void getAllCategories(Context ctx) {
        List<Category> categories = categoryService.getAllCategories();
        List<CategoryDTO> response = categories.stream().map(CategoryDTO::new).toList();
        ctx.json(response);
    }
}
