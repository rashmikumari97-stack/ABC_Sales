import { useState, useEffect } from "react";
import MasterLayout from "../components/MasterLayout";
import SearchBar from "../components/SearchBar";
import axios from "axios";

export default function Products(){
    const[productData,setProductData]= useState([]);
    const[search,setSearch]=useState("");
     const [errors, setErrors] = useState({});
    const[form,setForm]=useState({
        ProductName:"",
        ManufacturingDate:'',
        ShelfLifeInMonths:'' ,
        Rate:'',
        Quantity:'',
      });
      const[isEdit,setIsEdit]=useState(false);
       const [EditId, setEditId] = useState(null);

        const validate = () => {
    let newError = {};
    const onlyLetters = /[A-Za-z\s]+$/;
    const onlyNumbers=/\d*$/;
   // const dateRegex=/\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/

    if (!form?.ProductName?.trim()) {
      newError.ProductName = "Product name is required";
    } else if (!onlyLetters.test(form?.ProductName)) {
      newError.ProductName = "only letters allowed";
    }

    if (!form?.ManufacturingDate?.trim()) {
      newError.ManufacturingDate = "Manufacturing Date is required";
     }
     
    

    if (form?.ShelfLifeInMonths ===""|| form.ShelfLifeInMonths === null) {
      newError.ShelfLifeInMonths = "ShelfLifeInMonths is required";
    } else if (isNaN(form?.ShelfLifeInMonths)) {
      newError.ShelfLifeInMonths = "Shelf life Must be a number";
    }
    else if(Number(form.ShelfLifeInMonths)<=0){
        newError.ShelfLifeInMonths="Shelf life must be grater than 0"
    }

    if (form?.Rate ===""|| form.Rate === null) {
      newError.Rate = "Rate is required";
    } else if (isNaN(form?.Rate)) {
      newError.Rate = "Rate Must be a number";
    }
    else if(Number(form.Rate)<=0){
        newError.Rate="Rate must be grater than 0"
    }
    if (form?.Quantity ===""|| form.Quantity === null) {
      newError.Quantity = "Quantity is required";
    }else if (isNaN(form?.Quantity)) {
      newError.Rate = "Quantity Must be a number";
    }
    else if(Number(form.Quantity)<=0){
        newError.Quantity="Quantity must be grater than 0"
    }

    setErrors(newError);
    return Object.keys(newError).length === 0;
  };

  const fetchProductData = async () => {
    try {
      const ProductResponse = await axios.get(
        "http://localhost:5000/api/products/",
      );
      setProductData(ProductResponse.data);
    } catch (e) {
      console.error(e);
    }
  };
  const postProductData = async () => {
    try {
      await axios.post("http://localhost:5000/api/products/", form);
      alert("Data added successfully");
      fetchProductData();
      setForm({  ProductName:"",
        ManufacturingDate:'',
        ShelfLifeInMonths:'' ,
        Rate:'',
        Quantity:''});
    } catch (e) {
      console.error(e);
    }
  };

  const EditProductData = async () => {
    try {
      await axios.put(`http://localhost:5000/api/products/${EditId}`, form);
      alert("Data added successfully");
      fetchProductData();
      setForm({  ProductName:"",
        ManufacturingDate:'',
        ShelfLifeInMonths:'' ,
        Rate:'',
        Quantity:''});
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchProductData();
  }, []);
  // console.log(customerData, "cd");

  useEffect(() => {
    const filteredProducts = productData.filter((c) =>
      c.ProductName.toLowerCase().includes(search.toLowerCase()),
    );
    setProductData(filteredProducts);
  }, [search]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const HandleEdit = (product) => {
    setEditId(product.ProductID);
    setForm({
      ProductName: product.ProductName,
      ManufacturingDate: product.ManufacturingDate,
      ShelfLifeInMonths: product.ShelfLifeInMonths,
      Rate: product.Rate,
     Quantity: product.Quantity
    });
    setIsEdit(true);
  };
  const HandleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this Product?",
    );
    if (!confirmDelete) return;
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);

      fetchProductData();
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };
  const handleAdd = (e) => {
    e.preventDefault();
    
    if (validate()) {
      postProductData();
        setIsEdit(false);
    } else {
      alert("form validation failed");
    }

  
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    if (validate()) {
      EditProductData();
        setIsEdit(false);
    } else {
      alert("form validation failed");
    }

  };

console.log(productData,"pp")
return(
    <MasterLayout>
                <h1 className="text-xl font-bold mb-4">Products</h1>
                <SearchBar placeholder="Search by product name"
                value={search}
                onChange={setSearch}
                />
               <div className="bg-white p-4 rounded shadow mb-6">
                <h3 className="font-semibold mb-2">{isEdit? "Edit Product" :"Add Product"}</h3>
                <div  className="grid grid-cols-4 gap-3 ">
                 <input className="border p-2"
                    name="ProductName"
                    placeholder="Product Name"
                    value={form.ProductName}
                    onChange={handleChange}
                    />
                     {errors?.ProductName && (
            <p style={{ color: "red" }}>{errors?.ProductName}</p>
          )}
                    <input className="border p-2"
                    type="date"
                    name="ManufacturingDate"
                    value={form.ManufacturingDate? form.ManufacturingDate.split("T")[0]:''}
                    onChange={handleChange}
                    />
                     {errors?.ManufacturingDate && (
            <p style={{ color: "red" }}>{errors?.ManufacturingDate}</p>
          )}
                    <input className="border p-2"
                    name="ShelfLifeInMonths"
                    placeholder="Shelf life(months)"
                    value={form.ShelfLifeInMonths}
                    onChange={handleChange}
                    />
                     {errors?.ShelfLifeInMonths && (
            <p style={{ color: "red" }}>{errors?.ShelfLifeInMonths}</p>
          )}
                    <input className="border p-2"
                    name="Rate"
                    placeholder="Rate"
                    value={form.Rate}
                    onChange={handleChange}
                    />
                     {errors?.Rate && (
            <p style={{ color: "red" }}>{errors?.Rate}</p>
          )}
                    <input className="border p-2"
                    name="Quantity"
                    placeholder="Quantity"
                    value={form.Quantity}
                    onChange={handleChange}
                    />
                    {errors?.Quantity && (
            <p style={{ color: "red" }}>{errors?.Quantity}</p>
          )}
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
                            
                            <th className="border p-2 text-left">ProductName</th>
                            <th className="border p-2 text-left">Manufacturing Date</th>
                            <th className="border p-2 text-left">Shelf Life(Months)</th>
                            <th className="border p-2 text-left">Rate</th>
                            <th className="border p-2 text-left">Quantity</th>
                            <th className="border p-2 text-left">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productData.map(p=>(
                            <tr key={p.ProductID}  className="hover:bg-gray-50">
                                <td className="border p-2 text-left">{p.ProductName}</td>
                                  <td className="border p-2 text-left">{p.ManufacturingDate? p.ManufacturingDate.split("T")[0]:''}</td>
                                    <td className="border p-2 text-left">{p.ShelfLifeInMonths}</td>
                                <td className="border p-2 text-left">{p.Rate}</td>
                                 <td className="border p-2 text-left">{p.Quantity}</td>
                                <td className="border p-2 text-left">
                                <button className="text-blue-600  mr-3" onClick={()=> HandleEdit(p)}>
                                    Edit</button>
                                <button className="text-red-600" onClick={()=> HandleDelete(p.ProductID)}>
                                    Delete</button>
                               </td>     
                            </tr>
                        ))}
                    </tbody>
                </table>
            </MasterLayout>
)
}