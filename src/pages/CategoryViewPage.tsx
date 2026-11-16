import { Add, ArrowBack, CategoryOutlined, Inventory2Outlined } from "@mui/icons-material";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../components/constants/Sidebar";
import { FetchCategories } from "../Redux/Apis/category.actions";

const CategoryViewPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await FetchCategories();
        setCategories(response.data.Data || []);
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  const category = useMemo(
    () => categories.find((item) => String(item.categoryid) === String(id)),
    [categories, id]
  );

  const subcategories = category?.subCategories || [];

  return (
    <div className="admin-shell flex">
      <Sidebar />
      <main className="admin-content">
        <div className="mx-auto max-w-5xl">
          <button
            type="button"
            onClick={() => navigate("/categories")}
            className="mb-6 flex items-center gap-2 text-sm font-medium text-[#637545] hover:text-[#455230]"
          >
            <ArrowBack fontSize="small" /> Back to categories
          </button>

          {loading ? (
            <div className="admin-card p-10 text-center text-[#76816b]">Loading category…</div>
          ) : !category ? (
            <div className="admin-card p-10 text-center">
              <p className="font-semibold text-[#27301d]">Category not found</p>
              <button type="button" onClick={() => navigate("/categories")} className="mt-4 text-sm text-[#637545] underline">Return to categories</button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[#9BA685]">Category view</p>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBEBD8] text-[#637545]"><CategoryOutlined /></div>
                    <h1 className="text-3xl font-semibold tracking-tight text-[#27301d]">{category.categoryname}</h1>
                  </div>
                  <p className="mt-3 text-sm text-[#76816b]">Browse and manage every subcategory inside this collection.</p>
                </div>
                <button
                  type="button"
                  aria-label="Add subcategory"
                  title="Add subcategory"
                  onClick={() => navigate(`/new-subcategory?category=${encodeURIComponent(category.categoryname)}`)}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#637545] text-white shadow-lg shadow-[#637545]/20 transition hover:bg-[#455230]"
                >
                  <Add />
                </button>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="admin-card flex items-center gap-4 p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#dfe5d0] text-[#455230]"><Inventory2Outlined /></div>
                  <div><p className="text-2xl font-semibold text-[#455230]">{subcategories.length}</p><p className="text-sm text-[#76816b]">Subcategories</p></div>
                </div>
              </div>

              <section className="admin-card mt-6 overflow-hidden">
                <div className="flex items-center justify-between border-b border-[#eef0e8] px-5 py-4">
                  <div><h2 className="text-lg font-semibold text-[#27301d]">Subcategories</h2><p className="text-sm text-[#76816b]">{subcategories.length ? "Select a subcategory to continue managing your catalogue." : "No subcategories have been added yet."}</p></div>
                  <span className="rounded-full bg-[#EBEBD8] px-3 py-1 text-xs font-semibold text-[#455230]">{subcategories.length}</span>
                </div>
                <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
                  {subcategories.map((subcategory: any) => (
                    <div key={subcategory.subcategoryid || subcategory.subcategoryname} className="flex items-center gap-3 rounded-2xl border border-[#e8ebdf] bg-[#fbfcf9] p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f0f1e8] text-sm font-semibold text-[#637545]">{subcategory.subcategoryname?.slice(0, 1)?.toUpperCase()}</div>
                      <div className="min-w-0"><p className="truncate font-medium text-[#27301d]">{subcategory.subcategoryname}</p><p className="text-xs text-[#9BA685]">{category.categoryname}</p></div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default CategoryViewPage;
