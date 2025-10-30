import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminPanel = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    axios.get("https://backendforunsplashclone-production.up.railway.app/admin/login/?next=/admin/")
      .then(response => setItems(response.data))
      .catch(error => toast.error("Xatolik yuz berdi"));
  };

  const onSubmit = (data) => {
    if (!data.avatar[0] || !data.image[0]) {
      toast.warn("Barcha maydonlarni to'ldiring!");
      return;
    }

    const formData = new FormData();
    formData.append("author", data.author);
    formData.append("description", data.description);
    formData.append("avatar", data.avatar[0]);
    formData.append("image", data.image[0]);

    axios.post("https://backendforunsplashclone-production.up.railway.app/admin/login/?next=/admin/", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
      .then(() => {
        toast.success("Ma'lumot muvaffaqiyatli yuklandi!");
        reset();
        fetchItems();
      })
      .catch(() => toast.error("Xatolik yuz berdi!"));
  };

  const handleDelete = (id) => {
    axios.delete(`https://backendforunsplashclone-production.up.railway.app/admin/login/?next=/admin/${id}`)
      .then(() => {
        toast.info("Ma'lumot o'chirildi!");
        fetchItems();
      })
      .catch(() => toast.error("O'chirishda xatolik yuz berdi!"));
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-gray-100 shadow-lg rounded-lg border border-gray-300">
      <ToastContainer position="top-right" autoClose={3000} />
      <h2 className="text-2xl font-semibold text-gray-700 text-center mb-6">Admin Panel</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="block text-gray-600 font-medium mb-1">Author</label>
          <input
            type="text"
            {...register("author", { required: "Ism majburiy" })}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          {errors.author && <p className="text-red-500 text-sm mt-1">{errors.author.message}</p>}
        </div>

        <div>
          <label className="block text-gray-600 font-medium mb-1">Avatar</label>
          <input type="file" {...register("avatar", { required: "Avatar yuklash shart" })} className="w-full p-2 border border-gray-300 rounded-lg bg-white" />
          {errors.avatar && <p className="text-red-500 text-sm mt-1">{errors.avatar.message}</p>}
        </div>

        <div>
          <label className="block text-gray-600 font-medium mb-1">Description</label>
          <textarea
            {...register("description", { required: "Tavsif majburiy" })}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          ></textarea>
          {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
        </div>

        <div>
          <label className="block text-gray-600 font-medium mb-1">Add Image</label>
          <input type="file" {...register("image", { required: "Rasm yuklash shart" })} className="w-full p-2 border border-gray-300 rounded-lg bg-white" />
          {errors.image && <p className="text-red-500 text-sm mt-1">{errors.image.message}</p>}
        </div>

        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg shadow-md transition">
          Submit
        </button>
      </form>

      <div className="mt-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Yuklangan Ma'lumotlar</h3>
        <ul className="space-y-4">
          {items.map((item) => (
            <li key={item.id} className="p-4 bg-white shadow rounded-lg flex justify-between items-center">
              <div>
                <p className="font-medium">{item.author}</p>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
              <button
                onClick={() => handleDelete(item.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminPanel;
