"use client";
import AdminLayout from "../../Layout";
import styles from "../../../../asset/css/admin/admin.module.scss";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Product() {
    let API_Url = `http://localhost:8000/api/product`;
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [formProduct, setFormProduct] = useState({
        id: 0,
        name: '',
        price: '',
        image: null,
        categories: [],
    });
    const [pagination, setPagination] = useState(null);
    const [Edit, setEdit] = useState(false);
    const [fileName, setFileName] = useState('No file chosen');
    const [preview, setPreview] = useState('');
    const [saved, setSaved] = useState(false);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormProduct((prev) => ({ ...prev, [name]: value }));
    };

    // async&await là cú pháp trong JavaScript để làm việc với các tác vụ bất đồng bộ. Nó cho phép bạn viết mã bất đồng bộ một cách dễ đọc và dễ hiểu hơn, giống như mã đồng bộ thông thường. Khi bạn sử dụng async trước một hàm, nó sẽ trả về một Promise. Bên trong hàm đó, bạn có thể sử dụng await để chờ đợi kết quả của một Promise trước khi tiếp tục thực hiện các dòng mã tiếp theo.
    const LoadData = async (url = API_Url) => {

        const categoriesRes = await axios.get("http://localhost:8000/api/category");
        const productsRes = await axios.get(url);
        // setProducts(productsRes.data.data);
        setProducts(productsRes.data.data);
        setCategories(categoriesRes.data);
        setPagination(productsRes.data);
        // console.log(pagination);
    }



    useEffect(() => {
        // loadCategories();
        LoadData(API_Url);

    },[]);


    const handleCategoryChange = (e) => {
        const values = Array.from(
            e.target.selectedOptions,
            (option) => option.value
        );

        setSelectedCategories(values);
        setFormProduct((prev) => ({ ...prev, categories: values }))
    };

    const handleFile = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setFileName(file.name);
        setFormProduct((prev) => ({ ...prev, image: file }));
        let previewFile = new FileReader();
        previewFile.onload = () => {
            // console.log(previewFile.result)
            setPreview(previewFile.result);
        }
        previewFile.readAsDataURL(file)
    };

    const cancelFormProduct = () => {
        setFormProduct({
            id: 0,
            name: '',
            price: '',
            image: null,
            categories: [],
        });
        setSelectedCategories([]);
        setPreview('');
    }

    const GetProduct = async (id) => {
        setEdit(true);
        const res = await axios.get(`http://localhost:8000/api/product/${id}`);
        console.log(res.data);
        setFormProduct({
            id: res.data.id,
            name: res.data.name,
            price: res.data.price,
            image: res.data.image,
            categories: res.data.categories.map(c => c.id),
        });
        setSelectedCategories(res.data.categories.map(c => c.id));
    }

    const createProduct = async () => {
        // console.log(formProduct);
        const result = await axios.post("http://localhost:8000/api/product", formProduct, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
        return result;
    };

    const UpdateProduct = async (id) => {
        const result = await axios.post(`http://localhost:8000/api/product/${id}?_method=PUT`, formProduct, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
        return result;
    }


    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = Edit === true && formProduct.id ? await UpdateProduct(formProduct.id) : await createProduct();
        if (res.status === 201 || res.status === 200) {
            alert(Edit === true && formProduct.id ? "Cập nhật sản phẩm thành công" : "Thêm sản phẩm thành công");
        }
        // setSaved(true);

        setTimeout(() => {
            // setSaved(false);
            loadProducts();
        }, 1000);
    };
    return (
        <AdminLayout>
            <section className={`form-product mx-auto border p-2 ${styles.formCard} ${styles.wrapper} `} >
                <div className={`mx-auto `}>
                    <div className={styles.header}>
                        <h2 className={styles.title}> {Edit === true && formProduct.id ? "Cập nhật sản phẩm" : "Thêm sản phẩm mới"}</h2>
                        <p className={styles.subtitle}>Điền đầy đủ thông tin để thêm sản phẩm vào hệ thống</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-2 gap-3 p-1">
                            <div className="form-group mb-3 mx-2">
                                <label htmlFor="">Tên sản phẩm</label>
                                <input type="text" name="name" value={formProduct.name} onChange={handleChange} className="border border-gray-300 w-full rounded outline-none focus:ring-2 focus:ring-blue-400" />
                            </div>
                            <div className="form-group mb-3 mx-2">
                                <label htmlFor="">Giá sản phẩm</label>
                                <input type="text" name="price" value={formProduct.price} onChange={handleChange} className="border border-gray-300 w-full rounded outline-none focus:ring-2 focus:ring-blue-400" />
                            </div>
                            <div className="form-group mb-3 mx-2">
                                <label htmlFor="">Hình ảnh sản phẩm</label>
                                <div className="border border-gray-300 w-full rounded outline-none focus:ring-2 focus:ring-blue-400">
                                    <div className="p-1">
                                        <label className="inline-flex justify-center rounded text-white p-1  bg-[#0a1547] cursor-pointer focus:inline-flex ">
                                            <span className="text-[14px]">Chọn file</span>
                                            <input type="file" accept="image/*" name="image" className="hidden" onChange={handleFile} />
                                        </label>

                                    </div>


                                </div>
                                <img src={preview ? preview : null} alt="#" width={100} />
                            </div>
                            <div className="form-group mb-3 mx-2">
                                <label htmlFor="">Danh mục sản phẩm</label>
                                <select
                                    multiple
                                    name="categories" id=""
                                    value={selectedCategories}
                                    onChange={handleCategoryChange}
                                    className="border border-gray-200 rounded outline-none h-20  w-full focus:ring-2  focus:ring-blue-300"
                                >
                                    {categories.map((c) => (
                                        <option key={c.id} value={c.id}>{c.name}</option>
                                    ))}
                                </select>

                            </div>
                        </div>
                        <div className="flex justify-end gap-2">
                            <button type="submit" className="px-4 py-2 bg-[#0a1547] text-white rounded hover:bg-[#0a1547]/90 focus:outline-none focus:ring-2 focus:ring-blue-400">
                                Lưu sản phẩm
                            </button>
                            <button type="button" className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400" onClick={() => {
                                cancelFormProduct();
                            }}>
                                Hủy
                            </button>
                        </div>
                    </form>
                </div>
            </section>
            <section className={`${styles.wrapper}  p-4 shadow-sm mx-auto my-3 `}>
                <div className="w-full overflow-auto">
                    <table className="w-full text-center   p-2 ">
                        <thead>
                            <tr>
                                <th className="border-b-1 border-gray-300 ...">id</th>
                                <th className="border-b-1 border-gray-300 ...">Hình ảnh</th>
                                <th className="border-b-1 border-gray-300 ...">Tên</th>
                                <th className="border-b-1 border-gray-300 ...">Giá</th>
                                <th className="border-b-1 border-gray-300 ...">Danh mục</th>
                                <th className="border-b-1 border-gray-300 ...">Trạng thái</th>
                                <th className="border-b-1 border-gray-300 ..." colSpan={2}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((p) => (
                                <tr key={p.id}>
                                    <td className="border-b-1 border-gray-300 ...">{p.id}</td>
                                    <td className="border-b-1 border-gray-300 ...">
                                        {p.image ? (
                                            <img src={`http://127.0.0.1:8000${p.image}`} className='mx-auto p-2' alt={p.name} width={100} height={100} style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
                                        ) : (
                                            <span>No image</span>
                                        )}
                                    </td>
                                    <td className="border-b-1 border-gray-300 ...">{p.name}</td>
                                    <td className="border-b-1 border-gray-300 ...">{p.price.toLocaleString('vi-VN')} VND</td>
                                    <td className="border-b-1 border-gray-300 ...">
                                        {p.categories.map((productCategory) => (
                                            <span key={productCategory.id} className="bg-blue-100 text-blue-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded dark:bg-blue-200 dark:text-blue-800">
                                                {productCategory.name}
                                            </span>
                                        ))}
                                    </td>
                                    <td className="border-b-1 border-gray-300 ...">
                                        {p.status === 0 ? "Ẩn" : "Hiện"}
                                    </td>

                                    <td className="border-b-1 border-gray-300 ...">
                                        <button className='bg-gray-300 rounded p-2 m-2' onClick={() => GetProduct(p.id)}>Edit</button>
                                        <button className='bg-red-300 rounded p-2 m-2' onClick={() => DeleteProduct(p.id)} >Delete</button>
                                    </td>
                                </tr>
                            ))}


                        </tbody>
                    </table>

                </div>
                <div className="flex pagination  mt-4">
                    {pagination?.links.map((link, index) => (
                        <button
                            key={index}
                            disabled={!link.url}
                            onClick={() => LoadData(link.url)}
                            className={`
                                px-3 py-1 border rounded
                                ${link.active ? "bg-blue-500 text-white" : ""}
                                ${!link.url ? "opacity-50 cursor-not-allowed" : ""}
                            `}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ))}
                </div>


            </section>
        </AdminLayout>
    )
}
