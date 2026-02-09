import { useState, useEffect } from "react";
import MasterLayout from "../components/MasterLayout";
import SearchBar from "../components/SearchBar";
import axios from "axios";

export default function Taxations() {
  const [taxationData, setTaxationData] = useState([]);
  const [search, setSearch] = useState("");
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    TaxName: "",
    TaxTypeApplicable: "",
    ApplicableYorN: "",
  });
  const [isEdit, setIsEdit] = useState(false);
  const [EditId, setEditId] = useState(null);

  const validate = () => {
    let newError = {};
    const onlyLetters = /[A-Za-z\s]+$/;

    if (!form?.TaxName?.trim()) {
      newError.TaxName = "Tax ame is required";
    } else if (!onlyLetters.test(form?.TaxName)) {
      newError.TaxName = "only letters allowed";
    }

    if (!form?.TaxTypeApplicable?.trim()) {
      newError.TaxTypeApplicable = "Tax Type Applicable  is required";
    } else if (!onlyLetters.test(form?.TaxTypeApplicable)) {
      newError.TaxTypeApplicable = "only letters allowed";
    }

    if (form?.TaxAmount === "" || form.TaxAmount === null) {
      newError.TaxAmount = "ShelfLifeInMonths is required";
    } else if (isNaN(form?.TaxAmount)) {
      newError.TaxAmount = "Shelf life Must be a number";
    } else if (Number(form.TaxAmount) <= 0) {
      newError.TaxAmount = "Shelf life must be grater than 0";
    }
    if (!form?.ApplicableYorN?.trim()) {
      newError.ApplicableYorN = "ApplicableYorN  is required";
    } 
    // } else if (form.ApplicableYorN.length <1) {
    //   newError.ApplicableYorN = " Applicable either Y or N";
    //   console.log(form.ApplicableYorN.length)
    // }

    setErrors(newError);
    return Object.keys(newError).length === 0;
  };

  const fetchTaxationData = async () => {
    try {
      const TaxationResponse = await axios.get(
        "http://localhost:5000/api/taxations/",
      );
      setTaxationData(TaxationResponse.data);
    } catch (e) {
      console.error(e);
    }
  };

  const postTaxationData = async () => {
    try {
      await axios.post("http://localhost:5000/api/taxations/", form);
      alert("Data added successfully");
      fetchTaxationData();
      setForm({
        TaxName: "",
        TaxTypeApplicable: "",
        TaxAmount: "",
        ApplicableYorN: "",
      });
    } catch (e) {
      console.error(e);
    }
  };

  const EditTaxationData = async () => {
    try {
      await axios.put(`http://localhost:5000/api/taxations/${EditId}`, form);
      alert("Data added successfully");
      fetchTaxationData();
      setForm({
        TaxName: "",
        TaxTypeApplicable: "",
        TaxAmount: "",
        ApplicableYorN: "",
      });
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchTaxationData();
  }, []);

  useEffect(() => {
    const filteredTaxations = taxationData.filter((c) =>
      c.TaxName.toLowerCase().includes(search.toLowerCase()),
    );
    setTaxationData(filteredTaxations);
  }, [search]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const HandleEdit = (taxation) => {
    setEditId(taxation.TaxID);
    setForm({
      TaxName: taxation.TaxName,
      TaxTypeApplicable: taxation.TaxTypeApplicable,
      TaxAmount: taxation.TaxAmount,
      ApplicableYorN: taxation.ApplicableYorN,
    });
    setIsEdit(true);
  };
  const HandleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this Tax?",
    );
    if (!confirmDelete) return;
    try {
      await axios.delete(`http://localhost:5000/api/taxations/${id}`);

      fetchTaxationData();
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };
  const handleAdd = (e) => {
    e.preventDefault();

    if (validate()) {
      postTaxationData();
      setIsEdit(false);
    } else {
      alert("form validation failed");
    }
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    if (validate()) {
      EditTaxationData();
      setIsEdit(false);
    } else {
      alert("form validation failed");
    }
  };

  return (
    <MasterLayout>
      <h1 className="text-xl font-bold mb-4">Taxations</h1>
      <SearchBar
        placeholder="Search by Tax name"
        value={search}
        onChange={setSearch}
      />
      <div className="bg-white p-4 rounded shadow mb-6">
        <h3 className="font-semibold mb-2">
          {isEdit ? "Edit Tax" : "Add Tax"}
        </h3>
        <div className="grid grid-cols-4 gap-3 ">
          <input
            className="border p-2"
            name="TaxName"
            placeholder="Tax Name"
            value={form.TaxName}
            onChange={handleChange}
          />
          {errors?.TaxName && <p style={{ color: "red" }}>{errors?.TaxName}</p>}
          <input
            className="border p-2"
            type="Text"
            name="TaxTypeApplicable"
            placeholder="TaxTypeApplicable"
            value={form.TaxTypeApplicable}
            onChange={handleChange}
          />
          {errors?.TaxTypeApplicable && (
            <p style={{ color: "red" }}>{errors?.TaxTypeApplicable}</p>
          )}
          <input
            className="border p-2"
            name="TaxAmount"
            placeholder="TaxAmount"
            value={form.TaxAmount}
            onChange={handleChange}
          />
          {errors?.TaxAmount && (
            <p style={{ color: "red" }}>{errors?.TaxAmount}</p>
          )}
          <input
            className="border p-2"
            name="ApplicableYorN"
            placeholder="ApplicableYorN"
            value={form.ApplicableYorN}
            onChange={handleChange}
          />
          {errors?.ApplicableYorN && (
            <p style={{ color: "red" }}>{errors?.ApplicableYorN}</p>
          )}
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
            <th className="border p-2 text-left">TaxName</th>
            <th className="border p-2 text-left">TaxTypeApplicable</th>
            <th className="border p-2 text-left">TaxAmount</th>
            <th className="border p-2 text-left">ApplicableYorN</th>
            <th className="border p-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {taxationData.map((p) => (
            <tr key={p.TaxID} className="hover:bg-gray-50">
              <td className="border p-2 text-left">{p.TaxName}</td>
              <td className="border p-2 text-left">{p.TaxTypeApplicable}</td>
              <td className="border p-2 text-left">{p.TaxAmount === null ? "NA" : p.TaxAmount}</td>
              <td className="border p-2 text-left">{p.ApplicableYorN}</td>
              <td className="border p-2 text-left">
                <button
                  className="text-blue-600  mr-3"
                  onClick={() => HandleEdit(p)}
                >
                  Edit
                </button>
                <button
                  className="text-red-600"
                  onClick={() => HandleDelete(p.TaxID)}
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
