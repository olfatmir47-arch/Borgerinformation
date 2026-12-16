import { useState, useEffect } from "react";
import { getCategories, deleteCategory, createCategory } from "../../Api/categoryApi";


export default function Categories() {
    const [categories, setCategories] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");

    async function fetchCategories() {

        try {
            const data = await getCategories();
            setCategories(data);
        } catch (error) {
            console.error("Failed to fetch categories:", error);
        }
        }

    useEffect(() => {
  
        fetchCategories();
       
    }, []);


    const [form, setForm] = useState({ name: "" });
    
    function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleCreateCategory(e) {
        e.preventDefault();

    const dto = { name: form.name };
    

    createCategory(dto)
    .then(() => fetchCategories())
    .catch(error => console.error("Failed to create category:", error));

};

    async function handleDeleteCategory(id) {
        try {
            await deleteCategory(id);
            await fetchCategories();
        } catch (error) {
            console.error("Failed to delete category:", error);
            setErrorMessage(error.message);
        }
    }
    return (
        <>
        <div>
            <h2>Categories</h2>
            {errorMessage && <p role="alert" style={{ color: "red" }}>{"Kategori kunne ikke slettes: " + errorMessage}</p>}
            {categories.map(category => (
                <div key={category.id}>
                    {category.id} - {category.name} - <button onClick={() => handleDeleteCategory(category.id)}>X</button>
            </div>
            
        ))}
            
            
            <form onSubmit={handleCreateCategory}>
                <input type="text" name="name" value={form.name} onChange={handleChange} />
                <button type="submit">Create Category</button>
            </form>
        </div>
        </>
    );
}