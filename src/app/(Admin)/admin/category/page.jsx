"use client";
import React, { use, useEffect, useState } from 'react'
import AdminLayout from '../../Layout'
import styles from "../../../../asset/css/admin/admin.module.scss";
import axios from 'axios';
import Image from 'next/image';
const status = [
    { id: 0, name: "Ẩn" },
    { id: 1, name: "Hiện" },
]
const page = () => {

    const [formCategory, setCategoryForm] = useState(
        {
            id: null,
            name: '',
            status: 0,
            image: null,
            parent_id: 0,
        }
    )
    const [Edit, setEdit] = useState(false);
    const [categories, setCategories] = useState([])
    const [parent, setParent] = useState([]);

    const [fileName, setFileName] = useState('No file chosen');
    const [preview, setPreview] = useState('')


    const createCategory = async () => {
        const result = await axios.post("http://localhost:8000/api/category", formCategory, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        // console.log(formCategory)
        return result;
    };

    

    const loadCategories = async () => {
        const res = await axios.get("http://localhost:8000/api/category");
        console.log(res.data)
        setCategories(res.data)
        setParent(res.data)
    }

    const GetCategory = async (id) => {
        setEdit(true)
        const res = await axios.get(`http://localhost:8000/api/category/${id}`)
        console.log(res.data)
        setCategoryForm({
            id: res.data.id,
            name: res.data.name,
            status: res.data.status,
            image: res.data.image,
            parent_id: res.data.parent_id,
        })
        setFileName(res.data.image ? res.data.image.split('/').pop() : 'No file chosen')
        window.scrollTo({ top: 0, behavior: 'smooth' })

    }

    const UpdateCategory = async (id) => {
        let image = formCategory.image;
        
        setCategoryForm((prev) => ({ ...prev, image: image }))

        const result = await axios.post(`http://localhost:8000/api/category/${id}?_method=PUT`, formCategory, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        console.log(result)
        return result;
    }
    useEffect(() => {
        loadCategories()
    }, [])


    const hanldeChangeFile = (e) => {
        const file = e.target.files[0];

        if (file) {
            setFileName(file.name);
            setCategoryForm((prev) => ({ ...prev, image: file }))
            let previewFile = new FileReader();
            previewFile.onload = () => {
                // console.log(previewFile.result)
                setPreview(previewFile.result)
            }
            previewFile.readAsDataURL(file)


        }
    }

    const handleParent = async (e) => {
        const res = await axios.get("http://localhost:8000/api/category"); 
        setParent(res.data)
    }
    const handleCategory = (e) => {
        const { name, value } = e.target;
        setCategoryForm((prev) => ({ ...prev, [name]: value }));
    };



    const handleCancel = () => {
        setFileName('No file chosen')
        setCategoryForm({
            id: null,
            name: '',
            status: 0,
            image: null,
            parent_id: 0,
        })
    }

    const DeleteCategory = async (id) => {
        const res = await axios.delete(`http://localhost:8000/api/category/${id}`)
        if (res) {
            loadCategories()
        }
    }

    const handleCategorySubmit = async (e) => {
        e.preventDefault();
        const res = Edit=== true && formCategory.id ? await UpdateCategory(formCategory.id) : await createCategory(formCategory);
        // console.log(res)
        if(res.status === 200 || res.status === 201){
            alert("thành công")
        } else {
            alert("thất bại")
        }
        loadCategories();
        // console.log(formCategory)
        // if (res) {
        //     console.log(res)
        //     loadCategories();
        //     // alert("thành công")
        // }
        // console.log(res)
        

        // console.log(formCategory);
    }
    return (
        <AdminLayout>
            <section className={`form-product mx-auto border p-2 ${styles.formCard} ${styles.wrapper} my-2`} >
                <div className={`mx-auto `}>
                    <div className={styles.header}>
                        <h2 className={styles.title}>Thêm danh mục  mới</h2>
                        <p className={styles.subtitle}>Điền đầy đủ thông tin để thêm sản phẩm vào hệ thống</p>
                    </div>

                    <form method='post' onSubmit={handleCategorySubmit}>
                        <div className="grid grid-cols-2 gap-3 p-1">
                            <div className="form-group mb-3 mx-2">
                                <label htmlFor="">Tên danh mục</label>
                                <input type="text" name="name" value={formCategory.name ? formCategory.name : ''} onChange={handleCategory} className="border border-gray-300 w-full rounded outline-none focus:ring-2 focus:ring-blue-400" />
                            </div>
                            <div className="form-group mb-3 mx-2">
                                <label htmlFor="">Trạng thái</label>
                                <select name="status" value={formCategory.status ? formCategory.status : ''} onChange={handleCategory} className="border border-gray-300 w-full rounded outline-none focus:ring-2 focus:ring-blue-400">
                                    {status.map((s) => (
                                        <option key={s.id} value={s.id}>{s.name}</option>
                                    ))}

                                </select>
                            </div>

                            <div className="form-group mb-3 mx-2">
                                <label htmlFor="">Hình ảnh danh mục</label>
                                <div className="border border-gray-300 w-full rounded outline-none focus:ring-2 focus:ring-blue-400">
                                    <div className="p-1">
                                        <label className="inline-flex justify-center rounded text-white   bg-[#0a1547] cursor-pointer focus:inline-flex ">
                                            <span className="text-[14px] p-1">Chọn file</span>
                                            <input type="file" accept="image/*" name="image" className="hidden" onChange={hanldeChangeFile} />

                                        </label>
                                        <span>{fileName}</span>
                                    </div>
                                </div>
                                <img src={preview ? preview : null} alt="#" width={100} />

                            </div>
                            <div className="form-group mb-3 mx-2">
                                <label htmlFor="">Danh mục cha</label>
                                <div className="">
                                    <select name="parent_id" value={formCategory.parent_id ? formCategory.parent_id : ''} onChange={handleCategory} className='p-1 w-full border border-gray-300 w-full rounded outline-none focus:ring-2  focus:ring-blue-400'>
                                        <option value={0}>Không có</option>
                                        {parent.map((p) => (
                                            <option key={p.id} value={p.id}>{p.name}</option>
                                        ))}
                                    </select>
                                </div>

                            </div>

                        </div>
                        <button className='bg-blue-300 p-1 rounded w-20 text-white hover:shadow-xl hover:translate-y-[-1px] mx-1'>Lưu</button>
                        <button type='button' className='border border-gray-300 p-1 rounded w-20  hover:shadow-xl hover:translate-y-[-1px] mx-1' onClick={() => handleCancel()}>Hủy</button>

                    </form>
                </div>
            </section>
            <section className={`${styles.wrapper}  p-4 shadow-sm mx-auto mb-3`}>
                <table className="w-full text-center   p-2">
                    <thead>
                        <tr>
                            <th className="border-b-1 border-gray-300 ...">id</th>
                            <th className="border-b-1 border-gray-300 ...">Hình ảnh</th>
                            <th className="border-b-1 border-gray-300 ...">Tên</th>
                            <th className="border-b-1 border-gray-300 ...">Trạng thái</th>
                            <th className="border-b-1 border-gray-300 ..." colSpan={2}></th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map((c) => (
                            <tr key={c.id}>
                                <td className="border-b-1 border-gray-300 ...">{c.id}</td>
                                <td className="border-b-1 border-gray-300 ...">
                                    {c.image ? (
                                        <img src={`http://127.0.0.1:8000${c.image}`} className='mx-auto' alt={c.name} width={100} height={100} style={{ width: '100px', height: '100px', objectFit: 'cover' }}/>
                                    ) : (
                                        <span>No image</span>
                                    )}
                                </td>
                                <td className="border-b-1 border-gray-300 ...">{c.name}</td>
                                <td className="border-b-1 border-gray-300 ...">
                                    {c.status ===  0 ? "Ẩn" : "Hiện"}
                                </td>

                                <td className="border-b-1 border-gray-300 ...">
                                    <button className='bg-gray-300 rounded p-2 m-2' onClick={() => GetCategory(c.id)}>Edit</button>
                                    <button className='bg-red-300 rounded p-2 m-2' onClick={() => DeleteCategory(c.id)} >Delete</button>
                                </td>
                            </tr>
                        ))}


                    </tbody>
                </table>

            </section>
        </AdminLayout>
    )
}

export default page
