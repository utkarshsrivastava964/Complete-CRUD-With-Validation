import React, { useEffect, useState } from 'react'
import { FaTrashAlt } from "react-icons/fa";
import { FaRegEdit } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const View = () => {

    const [userData, setUserData] = useState([]);
    const navigate = useNavigate()
    useEffect(() => {
        let data = JSON.parse(localStorage.getItem("dataArr"));
        setUserData(data)
    }, [])
    const handleDelete = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                const data = JSON.parse(localStorage.getItem("dataArr"));
                data.splice(id, 1);
                localStorage.setItem("dataArr", JSON.stringify(data));
                setUserData(data)
                Swal.fire({
                    title: "Deleted!",
                    text: "Your file has been deleted.",
                    icon: "success"
                });
            }
        });

    }
    const handleEdit = (id, userData) => {
        localStorage.setItem("editData", JSON.stringify(userData));
        navigate(`/edit/${id}`);
    }


    return (
        <>
            <div className="row">
                
                <div className="col-sm-8 mx-auto">
                    <h1 className='text-center'>UserInfo<span className='text-danger'>LocalStorage#</span></h1>
                    <table className="table mt-4" style={{tableLayout:"auto",width:"100%"}}>
                        <thead className='table table-dark'>
                            <tr>
                                <th scope="col">Sr.No.</th>
                                <th scope="col">Name</th>
                                <th scope="col">Email</th>
                                <th scope="col">username</th>
                                <th scope="col">Mobile</th>
                                <th scope="col">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {userData?.map((item, index) => {
                                return (<>
                                    <tr key={index}>
                                        <th >{index + 1}</th>
                                        <td>{item?.name}</td>
                                        <td>{item?.email}</td>
                                        <td>{item?.userName}</td>
                                        <td>{item?.mobile}</td>
                                        <td>
                                            <span className='text-danger me-2' onClick={() => handleDelete(index)}><FaTrashAlt /></span>
                                            <span className='text-warning fs-5' onClick={() => handleEdit(index, item)}>  <FaRegEdit /></span>
                                        </td>
                                    </tr>
                                </>)
                            })}
                        </tbody>
                    </table>

                </div>
                
            </div>
        </>
    )
}

export default View
