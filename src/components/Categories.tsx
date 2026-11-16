import { useDispatch, useSelector } from "react-redux";
import CategoriesTable from "../components/CategoriesTable";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { FetchCategories } from "../Redux/Apis/category.actions";
import { setCategories } from "../Redux/slices/CategoriesSlice";
import { setLoader } from "../Redux/slices/Loaderslice";
import { Add, CategoryOutlined } from "@mui/icons-material";

const Categories = () => {
  const categories = useSelector((state: any) => state.categories.categories);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const getCategories = async () => {
    try {
      dispatch(setLoader(true));
      const response = await FetchCategories();
      dispatch(setCategories(response.data.Data));
      dispatch(setLoader(false));
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  };

  useEffect(() => {
    getCategories();
  }, [dispatch]);

  // Calculate subcategory counts directly from the categories data
  const subcategoryCounts = categories?.reduce((acc: any, category: any) => {
    acc[category.categoryname] = category.subCategories
      ? category.subCategories?.length
      : 0;
    return acc;
  }, {});
  const totalSubcategories = Object.values(subcategoryCounts || {}).reduce(
    (sum: number, count: any) => sum + Number(count || 0),
    0
  );

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#9BA685]">Catalog management</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#27301d]">Categories</h1>
          <p className="mt-2 text-sm text-[#76816b]">Organise the marketplace with clear, easy-to-browse collections.</p>
        </div>
        <button
          type="button"
          aria-label="Add category"
          title="Add category"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#637545] text-white shadow-lg shadow-[#637545]/20 transition hover:bg-[#455230]"
          onClick={() => navigate("/new-category")}
        >
          <Add />
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="admin-card flex items-center gap-4 p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBEBD8] text-[#637545]"><CategoryOutlined /></div>
          <div><p className="text-2xl font-semibold text-[#455230]">{categories?.length || 0}</p><p className="text-sm text-[#76816b]">Total categories</p></div>
        </div>
        <div className="admin-card flex items-center gap-4 p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#dfe5d0] text-[#455230]"><span className="text-xl font-semibold">{totalSubcategories}</span></div>
          <div><p className="text-2xl font-semibold text-[#455230]">{totalSubcategories}</p><p className="text-sm text-[#76816b]">Total subcategories</p></div>
        </div>
        <div className="admin-card flex items-center gap-4 p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f0f1e8] text-[#637545]"><span className="text-xl font-semibold">+</span></div>
          <div><p className="text-sm font-semibold text-[#455230]">Quick add</p><p className="text-sm text-[#76816b]">Use the plus on a category to add a child.</p></div>
        </div>
      </div>

      <CategoriesTable
        categories={categories}
        subcategoryCounts={subcategoryCounts}
        getcategories={getCategories}
      />
    </div>
  );
};

export default Categories;
