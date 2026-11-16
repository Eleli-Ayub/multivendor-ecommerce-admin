import React, { useEffect, useState } from 'react';
import { FetchCategories } from '../Redux/Apis/category.actions';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { setCategories } from '../Redux/slices/CategoriesSlice';
import { setLoader } from '../Redux/slices/Loaderslice';
import { createSubcategory } from '../Redux/Apis/subcategories.actions';
import { useSearchParams } from 'react-router-dom';

const SubcategoryForm: React.FC = () => {
    const dispatch = useDispatch();
    const categories = useSelector((state: any) => state.categories.categories);
    const [searchParams] = useSearchParams();
    const selectedCategory = searchParams.get('category') || '';

    const [formData, setFormData] = useState({
        parentcategory: selectedCategory,
        subcategoryname: '',
        subcategoryimage: 'myimage',
    });

    const resetForm = () => {
        setFormData({
            parentcategory: selectedCategory,
            subcategoryname: '',
            subcategoryimage: 'my image',
        });
    };

    const getCategories = async () => {
        try {
            dispatch(setLoader(true));
            const response = await FetchCategories();
            dispatch(setLoader(false));
            // toast.success("Categories loaded successfully");
            dispatch(setCategories(response.data.Data));
        } catch (error: any) {
            console.log(error);
            toast.error('Error loading categories');
        }
    };

    useEffect(() => {
        getCategories();
    }, []);

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ): void => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const response = await createSubcategory(formData);

            console.log(response);
            toast.success('Subcategory created successfully');
        } catch (error) {
            console.log(error);
        }

        console.log(formData);

        resetForm();
    };

    return (
        <div className="flex min-h-[calc(100vh-72px)] justify-center bg-[#f7f8f3] py-8">
            <div className="admin-card h-fit w-full max-w-xl p-8">
                <p className="text-sm font-medium text-[#9BA685]">Catalog management</p>
                <h2 className="mt-1 text-2xl font-semibold text-[#27301d]">Create subcategory</h2>
                <form onSubmit={handleSubmit} className="h-72">
                    <div className="mb-4">
                        <label
                            htmlFor="parentcategory"
                            className="mb-2 block text-sm font-semibold text-[#455230]"
                        >
                            Category Name:
                        </label>
                        <select
                            id="parentcategory"
                            name="parentcategory"
                            value={formData.parentcategory}
                            onChange={handleInputChange}
                            className="w-full rounded-xl border border-[#dfe5d0] bg-white px-3 py-3 focus:border-[#637545] focus:outline-none"
                            required
                        >
                            <option value="">Select Category</option>
                            {categories.map((category: any) => (
                                <option key={category.categoryname} value={category.categoryname}>
                                    {category.categoryname}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="mb-4">
                        <label
                            htmlFor="subcategoryname"
                            className="mb-2 block text-sm font-semibold text-[#455230]"
                        >
                            Subcategory Name:
                        </label>
                        <input
                            type="text"
                            id="subcategoryname"
                            name="subcategoryname"
                            value={formData.subcategoryname}
                            onChange={handleInputChange}
                            className="w-full rounded-xl border border-[#dfe5d0] bg-white px-3 py-3 focus:border-[#637545] focus:outline-none"
                            placeholder="Enter Subcategory Name"
                            required
                        />
                    </div>
                    <div className="flex justify-center mt-6">
                        <button
                            type="submit"
                            className="w-full rounded-xl bg-[#637545] px-4 py-3 font-semibold text-white transition hover:bg-[#455230] focus:outline-none"
                        >
                            Create Subcategory
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SubcategoryForm;
