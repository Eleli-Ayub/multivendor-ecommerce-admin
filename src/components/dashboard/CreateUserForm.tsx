import React, { useState } from "react";
import { Close, PersonAddOutlined } from "@mui/icons-material";
import { toast } from "react-toastify";
import { registerMarketplaceUser } from "../../Redux/Apis/users.actions";

type CreateUserFormProps = {
  onClose: () => void;
  onCreated: () => void;
};

const initialForm = {
  firstname: "",
  middlename: "",
  lastname: "",
  email: "",
  phone: "",
  location: "",
  password: "",
};

const CreateUserForm: React.FC<CreateUserFormProps> = ({ onClose, onCreated }) => {
  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      await registerMarketplaceUser(formData);
      toast.success("User created successfully");
      onCreated();
      onClose();
    } catch (error: any) {
      toast.error(error?.response?.data?.error || "Unable to create user");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#27301d]/50 p-4">
      <div className="admin-card max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-[#9BA685]">User management</p>
            <h2 className="mt-1 text-2xl font-semibold text-[#27301d]">Add user</h2>
            <p className="mt-1 text-sm text-[#76816b]">Uses the same registration payload as storefront sign-up.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close add user form" className="rounded-full p-2 text-[#76816b] hover:bg-[#f0f1e8]"><Close /></button>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          {[
            ["firstname", "First name"],
            ["middlename", "Middle name"],
            ["lastname", "Last name"],
            ["phone", "Phone number"],
            ["email", "Email address"],
            ["location", "Location"],
          ].map(([name, label]) => (
            <label key={name} className="text-sm font-medium text-[#455230]">
              {label}
              <input
                name={name}
                type={name === "email" ? "email" : name === "phone" ? "tel" : "text"}
                value={formData[name as keyof typeof formData]}
                onChange={handleChange}
                required
                className="mt-2 w-full rounded-xl border border-[#dfe5d0] bg-white px-3 py-3 font-normal text-[#27301d] outline-none focus:border-[#637545]"
              />
            </label>
          ))}

          <label className="text-sm font-medium text-[#455230] sm:col-span-2">
            Temporary password
            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              minLength={6}
              required
              className="mt-2 w-full rounded-xl border border-[#dfe5d0] bg-white px-3 py-3 font-normal text-[#27301d] outline-none focus:border-[#637545]"
            />
          </label>

          <div className="flex justify-end gap-3 pt-2 sm:col-span-2">
            <button type="button" onClick={onClose} className="rounded-xl border border-[#dfe5d0] px-4 py-3 text-sm font-semibold text-[#455230] hover:bg-[#f0f1e8]">Cancel</button>
            <button disabled={isSubmitting} type="submit" className="flex items-center gap-2 rounded-xl bg-[#637545] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#455230] disabled:cursor-not-allowed disabled:opacity-60">
              <PersonAddOutlined fontSize="small" />
              {isSubmitting ? "Creating…" : "Create user"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateUserForm;
