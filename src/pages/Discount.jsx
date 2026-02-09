import { useState, useEffect } from "react";
import MasterLayout from "../components/MasterLayout";
import SearchBar from "../components/SearchBar";
import axios from "axios";

export default function Discounts() {
  const [discountData, setDiscountData] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    ProductID: "",
    DiscountAmount: "",
    DiscountPercentage: "",
    Status: "",
  });
  const [isEdit, setIsEdit] = useState(false);
  const [EditId, setEditId] = useState(null);
  const [errors, setErrors] = useState({});
  const [products, setProducts] = useState([]);
  
  const validate = () => {
    let newError = {};
    const onlyLetters = /[A-Za-z\s]+$/;

    if (form?.DiscountAmount === "" || form.DiscountAmount === null) {
      newError.DiscountAmount = "Discount amount is required";
    } else if (isNaN(form?.DiscountAmount)) {
      newError.DiscountAmount = "Discount Must be a number";
    } else if (Number(form.DiscountAmount) <= 0) {
      newError.DiscountAmount = "Discount must be grater than 0";
    }
    if (form?.DiscountPercentage === "" || form.DiscountPercentage === null) {
      newError.DiscountPercentage = "Discount Percentage  is required";
    } else if (isNaN(form?.DiscountPercentage)) {
      newError.DiscountPercentage = "Discount Percentage  Must be a number";
    } else if (Number(form.DiscountPercentage) <= 0) {
      newError.DiscountPercentage =
        "Discount Percentage  must be grater than 0";
    }
    if (!form?.Status?.trim()) {
      newError.Status = "Status is required";
    } else if (!onlyLetters.test(form?.Status)) {
      newError.Status = "only letters allowed";
    }
    setErrors(newError);
    return Object.keys(newError).length === 0;
  };
  const fetchDiscountData = async () => {
    try {
      const discountResponse = await axios.get(
        "http://localhost:5000/api/discounts/",
      );
      setDiscountData(discountResponse.data);
      console.log(discountData, "dd");
    } catch (e) {
      console.error(e);
    }
  };

  const fetchProductData = async () => {
    try {
      const ProductResponse = await axios.get(
        "http://localhost:5000/api/products/",
      );
      setProducts(ProductResponse.data);
    } catch (e) {
      console.error(e);
    }
  };
  const postDiscountData = async () => {
    try {
      await axios.post("http://localhost:5000/api/discounts/", form);
      alert("Data added successfully");
      fetchDiscountData();
      setForm({
        ProductID: "",
        DiscountAmount: "",
        DiscountPercentage: "",
        Status: "",
      });
    } catch (e) {
      console.error(e);
    }
  };

  const EditDiscountData = async () => {
    try {
      await axios.put(`http://localhost:5000/api/discounts/${EditId}`, form);
      alert("Data added successfully");
      fetchDiscountData();
      setForm({
        ProductID: "",
        DiscountAmount: "",
        DiscountPercentage: "",
        Status: "",
      });
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchDiscountData();
    fetchProductData();
  }, []);

  useEffect(() => {
    const filteredDiscounts = discountData.filter((d) =>
      String(d.ProductID).includes(search),
    );
    setDiscountData(filteredDiscounts);
  }, [search]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const HandleEdit = (discount) => {
    setEditId(discount.DiscountID);
    setForm({
      ProductID: discount.ProductID,
      DiscountAmount: discount.DiscountAmount,
      DiscountPercentage: discount.DiscountPercentage,
      Status: discount.Status,
    });
    setIsEdit(true);
  };
  const HandleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this Discount?",
    );
    if (!confirmDelete) return;
    try {
      await axios.delete(`http://localhost:5000/api/discounts/${id}`);

      fetchDiscountData();
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };
  const handleAdd = (e) => {
    e.preventDefault();
    console.log(validate(), "validate");
    if (validate()) {
      postDiscountData();
      setIsEdit(false);
    } else {
      alert("form validation failed");
    }
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    if (validate()) {
      EditDiscountData();
      setIsEdit(false);
    } else {
      alert("form validation failed");
    }
  };
  
  return (
    <MasterLayout>
      <h1 className="text-xl font-bold mb-4">Discounts</h1>
      <SearchBar
        placeholder="Search by product ID"
        value={search}
        onChange={setSearch}
      />
      <div className="bg-white p-4 rounded shadow mb-6">
        <h3 className="font-semibold mb-2">
          {isEdit ? "Edit Discount" : "Add Discount"}
        </h3>
        <div className="grid grid-cols-3 gap-3 ">
          <select
            value={form.ProductID}
            name="ProductID"
            onChange={handleChange}
          >
            <option value=""> Select Product</option>
            {products.map((p) => (
              <option key={p.ProductID} value={p.ProductID}>
                {p.ProductName}
              </option>
            ))}
          </select>
          <input
            className="border p-2"
            name="DiscountAmount"
            placeholder="Discount Amount"
            value={form.DiscountAmount}
            onChange={handleChange}
          />
          {errors?.DiscountAmount && (
            <p style={{ color: "red" }}>{errors?.DiscountAmount}</p>
          )}
          <input
            className="border p-2"
            name="DiscountPercentage"
            placeholder="Discount %"
            value={form.DiscountPercentage}
            onChange={handleChange}
          />
          {errors?.DiscountPercentage && (
            <p style={{ color: "red" }}>{errors?.DiscountPercentage}</p>
          )}
          <input
            className="border p-2"
            name="Status"
            placeholder="Status"
            value={form.Status}
            onChange={handleChange}
          />
          {errors?.Status && <p style={{ color: "red" }}>{errors?.Status}</p>}
        </div>
        {isEdit ? (
          <button
            className="mt-3 bg-blue-600 text-white px-4 py-2 rounded"
            onClick={(e) => handleUpdate(e)}
          >
            Update
          </button>
        ) : (
          <button
            className="mt-3 bg-blue-600 text-white px-4 py-2 rounded"
            onClick={(e) => handleAdd(e)}
          >
            Add
          </button>
        )}
      </div>

      <table className="w-full bg-white border-collapse border border-gray-300 ">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2 text-left">ProductID</th>
            <th className="border p-2 text-left"> Discount Amount</th>
            <th className="border p-2 text-left"> Discount Percentage</th>
            <th className="border p-2 text-left">Status</th>
            <th className="border p-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {discountData.map((d) => (
            <tr key={d.DiscountID} className="hover:bg-gray-50">
              <td className="border p-2 text-left">{d.ProductID}</td>
              <td className="border p-2 text-left">
                {d.DiscountAmount === null ? "NA" : d.DiscountAmount}
              </td>
              <td className="border p-2 text-left">
                {d.DiscountPercentage === null
                  ? "NA"
                  : d.DiscountPercentage + "%"}
              </td>
              <td className="border p-2 text-left">{d.Status}</td>
              <td className="border p-2 text-left">
                <button
                  className="text-blue-600  mr-3"
                  onClick={() => HandleEdit(d)}
                >
                  Edit
                </button>
                <button
                  className="text-red-600"
                  onClick={() => HandleDelete(d.DiscountID)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </MasterLayout>
  );
}
