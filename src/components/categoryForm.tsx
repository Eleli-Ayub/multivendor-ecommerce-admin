import React, { useState } from 'react';
import { createCategory } from '../Redux/Apis/category.actions';

const CategoryForm: React.FC = () => {
    const [formData, setFormData] = useState({
        categoryname: '',
        categoryimage: '',
    });

    const resetForm = () => {
        setFormData({
            categoryname: '',
            categoryimage: '',
        });
    };
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const response = await createCategory(formData);
            console.log(response);
            console.log('Success');
        } catch (error) {
            console.log(error);
        }

        resetForm();
    };

    return (
        <div className="flex min-h-[calc(100vh-72px)] justify-center bg-[#f7f8f3] py-8">
            <div className="admin-card h-fit w-full max-w-xl p-8">
                <p className="text-sm font-medium text-[#9BA685]">Catalog management</p>
                <h2 className="mt-1 text-2xl font-semibold text-[#27301d]">Create category</h2>
                <form onSubmit={handleSubmit} className="h-72">
                    <div className="mb-4">
                        <label
                            htmlFor="categoryname"
                            className="mb-2 block text-sm font-semibold text-[#455230]"
                        >
                            Category Name:
                        </label>
                        <input
                            type="text"
                            id="categoryname"
                            name="categoryname"
                            value={formData.categoryname}
                            onChange={handleInputChange}
                            className="w-full rounded-xl border border-[#dfe5d0] bg-white px-3 py-3 focus:border-[#637545] focus:outline-none"
                            placeholder="Enter Category Name"
                            required
                        />
                    </div>
                    <div className="mb-4 hidden">
                        <label
                            htmlFor="categoryimage"
                            className="mb-2 block text-sm font-semibold text-[#455230]"
                        >
                            Category Image URL:
                        </label>
                        <input
                            type="text"
                            id="categoryimage"
                            name="categoryimage"
                            value={formData.categoryimage}
                            onChange={handleInputChange}
                            className="hidden w-full rounded-xl border border-[#dfe5d0] bg-white px-3 py-3 focus:border-[#637545] focus:outline-none"
                            placeholder="Enter Category Image URL"
                            // required
                        />
                    </div>
                    <div className="flex justify-center mt-6">
                        <button
                            type="submit"
                            className="w-full rounded-xl bg-[#637545] px-4 py-3 font-semibold text-white transition hover:bg-[#455230] focus:outline-none"
                        >
                            Create Category
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CategoryForm;
