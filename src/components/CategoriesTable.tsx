import { Table } from 'antd';
import { deleteCategory } from '../Redux/Apis/category.actions';
import { Add, Delete, Edit, ArrowForward } from '@mui/icons-material';
import { useDispatch } from 'react-redux';
import { setLoader } from '../Redux/slices/Loaderslice';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import EditCategoryForm from './EditCategoryForm';

type AdFormProps = {
    categories: any;
    subcategoryCounts: any;
    getcategories: () => Promise<void>;
};

const CategoryTable: React.FC<AdFormProps> = ({ categories, subcategoryCounts, getcategories }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [selectedId, setSelectedId] = useState();
    const [categoryName, setCategoryName] = useState();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const deleteThisCategory = async (categoryId: string, categoryName: string) => {
        try {
            dispatch(setLoader(true));
            await deleteCategory(categoryId);
            dispatch(setLoader(false));
            toast.success(`Category "${categoryName}" deleted successfully`);
            getcategories();
        } catch (error) {
            dispatch(setLoader(false));
            console.log(error);
        }
    };

    const columns = [
        {
            title: 'Category',
            dataIndex: 'categoryname',
            render: (name: string, record: any) => (
                <button
                    type="button"
                    className="group flex items-center gap-3 text-left"
                    onClick={() => navigate(`/categories/${record.categoryid}`)}
                >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBEBD8] text-sm font-semibold text-[#637545]">
                        {name?.slice(0, 1)?.toUpperCase()}
                    </span>
                    <span>
                        <span className="block font-semibold text-[#27301d] group-hover:text-[#637545]">{name}</span>
                        <span className="text-xs text-[#9BA685]">Open category view</span>
                    </span>
                </button>
            ),
        },
        {
            title: 'Subcategory Count',
            dataIndex: 'categoryname', // Use the category name as the key
            render: (categoryName: string | number) => (
                <span className="rounded-full bg-[#f0f1e8] px-3 py-1 text-sm font-medium text-[#455230]">
                    {subcategoryCounts[categoryName] || 0}
                </span>
            ),
        },
        {
            title: 'Actions',
            dataIndex: 'action',
            render: (_text: any, record: any) => {
                return (
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            aria-label={`Add subcategory to ${record.categoryname}`}
                            title="Add subcategory"
                            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#637545] text-white transition hover:bg-[#455230]"
                            onClick={(event) => {
                                event.stopPropagation();
                                navigate(`/new-subcategory?category=${encodeURIComponent(record.categoryname)}`);
                            }}
                        >
                            <Add fontSize="small" />
                        </button>
                        <button
                            type="button"
                            aria-label={`Open ${record.categoryname}`}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dfe5d0] text-[#637545] hover:bg-[#EBEBD8]"
                            onClick={() => navigate(`/categories/${record.categoryid}`)}
                        >
                            <ArrowForward fontSize="small" />
                        </button>
                        <button
                            type="button"
                            aria-label={`Edit ${record.categoryname}`}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dfe5d0] text-[#637545] hover:bg-[#EBEBD8]"
                            onClick={(event) => {
                                event.stopPropagation();
                                setIsEditing(true);
                                setSelectedId(record?.categoryid);
                                setCategoryName(record?.categoryname);
                            }}
                        >
                            <Edit fontSize="small" />
                        </button>
                        <button
                            type="button"
                            aria-label={`Delete ${record.categoryname}`}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-red-100 text-red-500 hover:bg-red-50"
                            onClick={(event) => {
                                event.stopPropagation();
                                deleteThisCategory(record.categoryid, record.categoryname);
                            }}
                        >
                            <Delete fontSize="small" />
                        </button>
                    </div>
                );
            },
        },
    ];

    return (
        <div className="admin-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#eef0e8] px-5 py-4">
                <div><h2 className="text-lg font-semibold text-[#27301d]">All categories</h2><p className="text-sm text-[#76816b]">Select a category to manage its subcategories.</p></div>
                <span className="rounded-full bg-[#EBEBD8] px-3 py-1 text-xs font-semibold text-[#455230]">{categories?.length || 0} total</span>
            </div>
            <div className="overflow-x-auto p-2">
                <Table
                    columns={columns}
                    dataSource={categories}
                    pagination={{ pageSize: 8, hideOnSinglePage: true }}
                    rowKey="categoryid"
                    className="admin-category-table"
                    onRow={(record) => ({
                        onClick: () => navigate(`/categories/${record.categoryid}`),
                        className: "cursor-pointer",
                    })}
                />
            </div>

            {isEditing && (
                <div>
                    <EditCategoryForm
                        id={selectedId}
                        setIsEditing={setIsEditing}
                        categoryName={categoryName}
                    />
                </div>
            )}
        </div>
    );
};

export default CategoryTable;
