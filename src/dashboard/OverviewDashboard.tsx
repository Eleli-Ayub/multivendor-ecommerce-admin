import { ArrowUpward, CategoryOutlined, GroupOutlined, Inventory2Outlined, MoreHoriz, ShoppingBagOutlined } from "@mui/icons-material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FetchProductsAsync } from "../Redux/slices/AdsSlice";
import { getAllUsers } from "../Redux/slices/AuthSlice";
import { AppDispatch } from "../Redux/store";
import { FetchCategories } from "../Redux/Apis/category.actions";
import { setCategories } from "../Redux/slices/CategoriesSlice";
import CreateProductForm from "../components/dashboard/CreateProductForm";
import CreateUserForm from "../components/dashboard/CreateUserForm";

const OverviewDashboard = () => {
  const dispatch = useDispatch<AppDispatch>();
  const products = useSelector((state: any) => state.AllProducts.Products) || [];
  const users = useSelector((state: any) => state.auth.users) || [];
  const categories = useSelector((state: any) => state.categories.categories) || [];
  const [activeCreateForm, setActiveCreateForm] = useState<"user" | "product" | null>(null);

  useEffect(() => {
    dispatch(FetchProductsAsync());
    dispatch(getAllUsers());
    FetchCategories()
      .then((response) => dispatch(setCategories(response.data.Data || [])))
      .catch(() => undefined);
  }, [dispatch]);

  const approvedProducts = products.filter((product: any) => product.isapproved).length;
  const pendingProducts = products.length - approvedProducts;
  const activeProducts = products.filter((product: any) => product.isactive).length;
  const percentage = (value: number, total: number) => (total ? Math.round((value / total) * 100) : 0);

  const statCards = [
    { label: "Total products", value: products.length, change: "+12.5%", icon: <ShoppingBagOutlined />, tone: "bg-[#EBEBD8] text-[#637545]" },
    { label: "Active products", value: activeProducts, change: "+8.2%", icon: <Inventory2Outlined />, tone: "bg-[#dfe5d0] text-[#455230]" },
    { label: "Registered users", value: users.length, change: "+5.4%", icon: <GroupOutlined />, tone: "bg-[#f0f1e8] text-[#637545]" },
    { label: "Categories", value: categories.length, change: "+2.1%", icon: <CategoryOutlined />, tone: "bg-[#e8eadf] text-[#455230]" },
  ];

  return (
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#9BA685]">Monday, 16 November 2026</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#27301d]">Good morning, admin</h1>
          <p className="mt-2 text-sm text-[#76816b]">Here is what is happening across your marketplace today.</p>
        </div>
        <button type="button" onClick={() => setActiveCreateForm("product")} className="rounded-xl bg-[#637545] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#637545]/20 transition hover:bg-[#455230]">Add product</button>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.label} className="admin-card p-5">
            <div className="flex items-start justify-between">
              <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${card.tone}`}>{card.icon}</div>
              <button type="button" aria-label={`${card.label} options`} className="text-[#9BA685]"><MoreHoriz /></button>
            </div>
            <p className="mt-6 text-sm text-[#76816b]">{card.label}</p>
            <div className="mt-1 flex items-end justify-between gap-2">
              <p className="text-3xl font-semibold text-[#27301d]">{card.value.toLocaleString()}</p>
              <span className="mb-1 flex items-center gap-0.5 text-xs font-semibold text-[#637545]"><ArrowUpward sx={{ fontSize: 13 }} />{card.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <section className="admin-card p-6">
          <div className="flex items-start justify-between">
            <div><h2 className="text-lg font-semibold text-[#27301d]">Listing overview</h2><p className="mt-1 text-sm text-[#76816b]">Approval and activity across all listings.</p></div>
            <span className="rounded-full bg-[#EBEBD8] px-3 py-1 text-xs font-semibold text-[#455230]">This month</span>
          </div>
          <div className="mt-8 flex h-48 items-end gap-3 border-b border-[#eef0e8] px-2">
            {[42, 58, 47, 74, 62, 88, 70, 96, 79, 67, 84, 91].map((height, index) => (
              <div key={index} className="group flex flex-1 flex-col items-center justify-end gap-2">
                <div className="w-full max-w-[28px] rounded-t-lg bg-[#9BA685] transition group-hover:bg-[#637545]" style={{ height: `${height}%` }} />
                <span className="text-[10px] text-[#9BA685]">{index + 1}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3">
            <div><p className="text-xs text-[#76816b]">Approved</p><p className="mt-1 text-xl font-semibold text-[#455230]">{approvedProducts}</p><p className="text-xs text-[#637545]">{percentage(approvedProducts, products.length)}% of total</p></div>
            <div><p className="text-xs text-[#76816b]">Pending</p><p className="mt-1 text-xl font-semibold text-[#455230]">{pendingProducts}</p><p className="text-xs text-[#9BA685]">Needs review</p></div>
            <div><p className="text-xs text-[#76816b]">Active</p><p className="mt-1 text-xl font-semibold text-[#455230]">{activeProducts}</p><p className="text-xs text-[#637545]">{percentage(activeProducts, products.length)}% live</p></div>
          </div>
        </section>

        <section className="admin-card p-6">
          <div className="flex items-start justify-between"><div><h2 className="text-lg font-semibold text-[#27301d]">Quick actions</h2><p className="mt-1 text-sm text-[#76816b]">Keep your store moving.</p></div><MoreHoriz className="text-[#9BA685]" /></div>
          <div className="mt-6 space-y-3">
            <Link to="/new-category" className="flex items-center justify-between rounded-2xl bg-[#f6f7f2] p-4 transition hover:bg-[#EBEBD8]"><span className="flex items-center gap-3 text-sm font-medium text-[#455230]"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EBEBD8]"><CategoryOutlined fontSize="small" /></span>Add a category</span><span className="text-lg text-[#9BA685]">+</span></Link>
            <button type="button" onClick={() => setActiveCreateForm("product")} className="flex w-full items-center justify-between rounded-2xl bg-[#f6f7f2] p-4 text-left transition hover:bg-[#EBEBD8]"><span className="flex items-center gap-3 text-sm font-medium text-[#455230]"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#dfe5d0]"><Inventory2Outlined fontSize="small" /></span>Add a product</span><span className="text-lg text-[#9BA685]">+</span></button>
            <button type="button" onClick={() => setActiveCreateForm("user")} className="flex w-full items-center justify-between rounded-2xl bg-[#f6f7f2] p-4 text-left transition hover:bg-[#EBEBD8]"><span className="flex items-center gap-3 text-sm font-medium text-[#455230]"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0f1e8]"><GroupOutlined fontSize="small" /></span>Add a user</span><span className="text-lg text-[#9BA685]">+</span></button>
          </div>
        </section>
      </div>

      <section className="admin-card mt-6 overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#eef0e8] px-6 py-5"><div><h2 className="text-lg font-semibold text-[#27301d]">Recent products</h2><p className="mt-1 text-sm text-[#76816b]">The latest products submitted to your marketplace.</p></div><Link to="/products" className="text-sm font-semibold text-[#637545]">View all</Link></div>
        <div className="divide-y divide-[#eef0e8]">
          {products.slice(0, 4).map((product: any) => (
            <div key={product.productid || product.producttid || product.productname} className="flex items-center gap-4 px-6 py-4">
              <img src={product.mainimage} alt="" className="h-11 w-11 rounded-xl bg-[#f0f1e8] object-cover" />
              <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-[#27301d]">{product.productname || "Untitled product"}</p><p className="mt-1 text-xs text-[#9BA685]">{product.category || "Marketplace product"}</p></div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${product.isapproved ? "bg-[#dfe5d0] text-[#455230]" : "bg-[#EBEBD8] text-[#637545]"}`}>{product.isapproved ? "Approved" : "Pending"}</span>
            </div>
          ))}
          {!products.length && <p className="px-6 py-10 text-center text-sm text-[#76816b]">No products yet.</p>}
        </div>
      </section>
      {activeCreateForm === "user" && <CreateUserForm onClose={() => setActiveCreateForm(null)} onCreated={() => dispatch(getAllUsers())} />}
      {activeCreateForm === "product" && <CreateProductForm onClose={() => setActiveCreateForm(null)} onCreated={() => dispatch(FetchProductsAsync())} />}
    </div>
  );
};

export default OverviewDashboard;
