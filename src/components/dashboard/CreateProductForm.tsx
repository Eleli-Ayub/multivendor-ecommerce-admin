import React, { useEffect, useMemo, useState } from "react";
import { Close, Inventory2Outlined } from "@mui/icons-material";
import { toast } from "react-toastify";
import { FetchCategories } from "../../Redux/Apis/category.actions";
import { createProduct } from "../../Redux/Apis/ads.actions";

type CreateProductFormProps = {
  onClose: () => void;
  onCreated: () => void;
};

type ProductPayload = {
  productname: string;
  productdescription: string;
  productprice: string;
  quantity: number;
  category: string;
  subcategory: string;
  producttype: string;
  brand: string;
  mainimage: string;
  productimages: string[];
  producttid: string;
  isactive: boolean;
  isapproved: boolean;
};

const initialForm: ProductPayload = {
  productname: "",
  productdescription: "",
  productprice: "",
  quantity: 1,
  category: "",
  subcategory: "",
  producttype: "",
  brand: "",
  mainimage: "null",
  productimages: [],
  producttid: "",
  isactive: true,
  isapproved: false,
};

const readImage = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] || "");
    reader.onerror = () => reject(new Error("Unable to read image"));
    reader.readAsDataURL(file);
  });

const CreateProductForm: React.FC<CreateProductFormProps> = ({ onClose, onCreated }) => {
  const [formData, setFormData] = useState<ProductPayload>(initialForm);
  const [categories, setCategories] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    FetchCategories()
      .then((response) => setCategories(response.data.Data || []))
      .catch(() => toast.error("Unable to load categories"));
  }, []);

  const selectedCategory = useMemo(
    () => categories.find((category) => category.categoryname === formData.category),
    [categories, formData.category]
  );

  const updateField = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: name === "quantity" ? Number(value) : value }));
  };

  const handleMainImage = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    setFormData((current) => ({ ...current, mainimage: "loading" }));
    try {
      const image = await readImage(file);
      setFormData((current) => ({ ...current, mainimage: image }));
    } catch {
      toast.error("Unable to read cover image");
      setFormData((current) => ({ ...current, mainimage: "null" }));
    }
  };

  const handleGalleryImages = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []).filter((file) => file.type.startsWith("image/"));
    if (!files.length) return;
    if (formData.productimages.length + files.length > 3) {
      toast.error("You can upload a maximum of three gallery images");
      return;
    }
    try {
      const images = await Promise.all(files.map(readImage));
      setFormData((current) => ({ ...current, productimages: [...current.productimages, ...images] }));
    } catch {
      toast.error("Unable to read gallery images");
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (formData.productdescription.trim().length < 100) {
      toast.error("Product description must be at least 100 characters");
      return;
    }
    if (!formData.mainimage || formData.mainimage === "null" || formData.mainimage === "loading") {
      toast.error("Please upload a cover image");
      return;
    }
    if (!formData.productimages.length) {
      toast.error("Please upload at least one gallery image");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await createProduct(formData);
      if (response.data?.Success === false) {
        throw new Error(response.data.Error || "Unable to create product");
      }
      toast.success("Product created successfully");
      onCreated();
      onClose();
    } catch (error: any) {
      toast.error(error?.response?.data?.Error || error?.response?.data?.error || error?.message || "Unable to create product");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#27301d]/50 p-4">
      <div className="admin-card max-h-[92vh] w-full max-w-3xl overflow-y-auto p-6">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-[#9BA685]">Product management</p>
            <h2 className="mt-1 text-2xl font-semibold text-[#27301d]">Add product</h2>
            <p className="mt-1 text-sm text-[#76816b]">Uses the same product payload and image encoding as storefront product creation.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close add product form" className="rounded-full p-2 text-[#76816b] hover:bg-[#f0f1e8]"><Close /></button>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-[#455230]">Product name<input name="productname" value={formData.productname} onChange={updateField} required className="mt-2 w-full rounded-xl border border-[#dfe5d0] px-3 py-3 font-normal outline-none focus:border-[#637545]" /></label>
          <label className="text-sm font-medium text-[#455230]">Brand<input name="brand" value={formData.brand} onChange={updateField} required className="mt-2 w-full rounded-xl border border-[#dfe5d0] px-3 py-3 font-normal outline-none focus:border-[#637545]" /></label>
          <label className="text-sm font-medium text-[#455230] sm:col-span-2">Description<textarea name="productdescription" value={formData.productdescription} onChange={updateField} required minLength={100} rows={4} className="mt-2 w-full rounded-xl border border-[#dfe5d0] px-3 py-3 font-normal outline-none focus:border-[#637545]" /></label>
          <label className="text-sm font-medium text-[#455230]">Price<input name="productprice" type="number" min="0" value={formData.productprice} onChange={updateField} required className="mt-2 w-full rounded-xl border border-[#dfe5d0] px-3 py-3 font-normal outline-none focus:border-[#637545]" /></label>
          <label className="text-sm font-medium text-[#455230]">Quantity<input name="quantity" type="number" min="1" value={formData.quantity} onChange={updateField} required className="mt-2 w-full rounded-xl border border-[#dfe5d0] px-3 py-3 font-normal outline-none focus:border-[#637545]" /></label>
          <label className="text-sm font-medium text-[#455230]">Category<select name="category" value={formData.category} onChange={(event) => { updateField(event); setFormData((current) => ({ ...current, subcategory: "" })); }} required className="mt-2 w-full rounded-xl border border-[#dfe5d0] bg-white px-3 py-3 font-normal outline-none focus:border-[#637545]"><option value="">Select category</option>{categories.map((category) => <option key={category.categoryid} value={category.categoryname}>{category.categoryname}</option>)}</select></label>
          <label className="text-sm font-medium text-[#455230]">Subcategory<select name="subcategory" value={formData.subcategory} onChange={updateField} required disabled={!selectedCategory} className="mt-2 w-full rounded-xl border border-[#dfe5d0] bg-white px-3 py-3 font-normal outline-none focus:border-[#637545]"><option value="">Select subcategory</option>{(selectedCategory?.subCategories || []).map((subcategory: any) => <option key={subcategory.subcategoryid} value={subcategory.subcategoryname}>{subcategory.subcategoryname}</option>)}</select></label>
          <label className="text-sm font-medium text-[#455230]">Product type<input name="producttype" value={formData.producttype} onChange={updateField} required className="mt-2 w-full rounded-xl border border-[#dfe5d0] px-3 py-3 font-normal outline-none focus:border-[#637545]" /></label>
          <label className="text-sm font-medium text-[#455230]">Cover image<input type="file" accept="image/*" onChange={handleMainImage} required className="mt-2 block w-full rounded-xl border border-[#dfe5d0] bg-white px-3 py-2 font-normal" /></label>
          <label className="text-sm font-medium text-[#455230] sm:col-span-2">Gallery images (up to 3)<input type="file" accept="image/*" multiple onChange={handleGalleryImages} required={formData.productimages.length === 0} className="mt-2 block w-full rounded-xl border border-[#dfe5d0] bg-white px-3 py-2 font-normal" /><span className="mt-1 block text-xs font-normal text-[#76816b]">{formData.productimages.length} image(s) selected</span></label>

          <div className="flex justify-end gap-3 pt-2 sm:col-span-2">
            <button type="button" onClick={onClose} className="rounded-xl border border-[#dfe5d0] px-4 py-3 text-sm font-semibold text-[#455230] hover:bg-[#f0f1e8]">Cancel</button>
            <button disabled={isSubmitting} type="submit" className="flex items-center gap-2 rounded-xl bg-[#637545] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#455230] disabled:cursor-not-allowed disabled:opacity-60"><Inventory2Outlined fontSize="small" />{isSubmitting ? "Creating…" : "Create product"}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProductForm;
