import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import MasterLayout from "../components/MasterLayout";
import axios from "axios";

export default function Customers() {
  const [customerData, setCustomerData] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({});
  const [isEdit, setIsEdit] = useState(false);
  const [EditId, setEditId] = useState(null);
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newError = {};
    const onlyLetters = /[A-Za-z\s]+$/;

    if (!form?.CustomerName?.trim()) {
      newError.CustomerName = "Customer name is required";
    } else if (!onlyLetters.test(form?.CustomerName)) {
      newError.CustomerName = "only letters allowed";
    }

    if (!form?.City?.trim()) {
      newError.City = "City is required";
    } else if (!onlyLetters.test(form?.City)) {
      newError.City = "only letters allowed";
    }

    if (!form?.State?.trim()) {
      newError.State = "State is required";
    } else if (!onlyLetters.test(form?.State)) {
      newError.State = "only letters allowed";
    }

    if (!form.Country?.trim()) {
      newError.Country = "Country is required";
    } else if (!onlyLetters.test(form?.Country)) {
      newError.Country = "only letters allowed";
    }

    setErrors(newError);
    return Object.keys(newError).length === 0;
  };

  const fetchCustomerData = async () => {
    try {
      const customerResponse = await axios.get(
        "http://localhost:5000/api/customers/",
      );
      setCustomerData(customerResponse.data);
    } catch (e) {
      console.error(e);
    }
  };
  const postCustomerData = async () => {
    try {
      await axios.post("http://localhost:5000/api/customers/", form);
      alert("Data added successfully");
      fetchCustomerData();
      setForm({ CustomerName: "", Country: "", State: "", City: "" });
    } catch (e) {
      console.error(e);
    }
  };

  const EditCustomerData = async () => {
    try {
      await axios.put(`http://localhost:5000/api/customers/${EditId}`, form);
      alert("Data added successfully");
      fetchCustomerData();
      setForm({ CustomerName: "", Country: "", State: "", City: "" });
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchCustomerData();
  }, []);
  // console.log(customerData, "cd");

  useEffect(() => {
    const filteredCustomers = customerData.filter((c) =>
      c.CustomerName.toLowerCase().includes(search.toLowerCase()),
    );
    setCustomerData(filteredCustomers);
  }, [search]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const HandleEdit = (customer) => {
    setEditId(customer.CustomerID);
    setForm({
      CustomerName: customer.CustomerName,
      City: customer.City,
      State: customer.State,
      Country: customer.Country,
    });
    setIsEdit(true);
  };
  const HandleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this Customer?",
    );
    if (!confirmDelete) return;
    try {
      await axios.delete(`http://localhost:5000/api/customers/${id}`);

      fetchCustomerData();
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };
  const handleAdd = (e) => {
    e.preventDefault();
    console.log(validate(), "validate");
    if (validate()) {
      postCustomerData();
        setIsEdit(false);
    } else {
      alert("form validation failed");
    }

  
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    if (validate()) {
      EditCustomerData();
        setIsEdit(false);
    } else {
      alert("form validation failed");
    }

  };

  return (
    <MasterLayout>
      <h1 className="text-xl font-bold mb-4">Customers</h1>
      <SearchBar
        placeholder="Search customer by name"
        value={search}
        onChange={setSearch}
      />
      <div className="bg-white p-4 rounded shadow mb-6">
        <h3 className="font-semibold mb-2">
          {isEdit ? "Edit Customer" : "Add Customer"}
        </h3>
        <div className="grid grid-cols-4 gap-3 ">
          <input
            className="border p-2"
            name="CustomerName"
            placeholder="CustomerName"
            value={form.CustomerName}
            onChange={handleChange}
            required
          />
          {errors?.CustomerName && (
            <p style={{ color: "red" }}>{errors?.CustomerName}</p>
          )}
          <input
            className="border p-2"
            name="City"
            placeholder="City"
            value={form.City}
            onChange={handleChange}
          />
          {errors?.City && <p style={{ color: "red" }}>{errors?.City}</p>}
          <input
            className="border p-2"
            name="Country"
            placeholder="Country"
            value={form.Country}
            onChange={handleChange}
            required
          />
          {errors?.Country && <p style={{ color: "red" }}>{errors?.Country}</p>}
          <input
            className="border p-2"
            name="State"
            placeholder="State"
            value={form.State}
            onChange={handleChange}
            required
          />
          {errors?.State && <p style={{ color: "red" }}>{errors?.State}</p>}
        </div>

        
        {isEdit ? (
          <button
            className="mt-3 bg-blue-600 text-white px-4 py-2 rounded"
            onClick={(e) => handleUpdate(e)}
          >
            Update
          </button>): (
          <button
            className="mt-3 bg-blue-600 text-white px-4 py-2 rounded"
            onClick={(e) => handleAdd(e)}
          >
            Add
          </button>
        ) 
        }
      </div>

      <table className="w-full bg-white border-collapse border border-gray-300 ">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2 text-left">Name</th>
            <th className="border p-2 text-left">City</th>
            <th className="border p-2 text-left">Country</th>
            <th className="border p-2 text-left">State</th>
            <th className="border p-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {customerData.map((c) => (
            <tr key={c.CustomerID} className="hover:bg-gray-50">
              <td className="border p-2 text-left">{c.CustomerName}</td>
              <td className="border p-2 text-left">{c.City}</td>
              <td className="border p-2 text-left">{c.Country}</td>
              <td className="border p-2 text-left">{c.State}</td>
              <td className="border p-2 text-left">
                <button
                  className="text-blue-600  mr-2"
                  onClick={() => HandleEdit(c)}
                >
                  Edit
                </button>
                <button
                  className="text-red-600"
                  onClick={() => HandleDelete(c.CustomerID)}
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
