import React from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const nav = useNavigate()
    const schema = yup
        .object()
        .shape({
            name: yup.string().required().min(2).max(18),
            email: yup.string().required().email().max(25),
            userName: yup.string().required(),
            mobile: yup.string().required().min(10).max(10)
        })

    const { register, reset, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
    });

    const handleRegister = (formData) => {
        const data = JSON.parse(localStorage.getItem('dataArr'));
        if (data == null) {
            let storeData = [formData]//[{name:"test",email:"t@gmail.com",mobile:"9876543210"}]
            localStorage.setItem("dataArr", JSON.stringify(storeData))
        } else {
            data.push(formData)
            localStorage.setItem("dataArr", JSON.stringify(data))
        }
        Swal.fire({
            title: "Registration",
            text: "User Register SuccessFull.",
            icon: "success"
        })
        reset();
        nav('/view')
    }

    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-sm-4 text-center mx-auto bg-secondary">
                        <form onSubmit={handleSubmit((data) => handleRegister(data))} >
                            <h1 className='text-danger mt-5'>Basic Identify Form</h1>
                            <input {...register('name')} type="text" placeholder='Enter your full name' className='form-control mb-3 mt-3' />
                            {errors.name && <p className='text-danger mb-3'>{errors.name.message}</p>}
                            <input {...register('email')} type="email" placeholder='Enter email address' className='form-control mb-3 ' />
                            {errors.email && <p className='text-danger mb-3'>{errors.email.message}</p>}
                            <input {...register('userName')} type="text" placeholder='Enter username' className='form-control mb-3 ' />
                            {errors.userName && <p className='text-danger mb-3'>{errors.email.message}</p>}
                            <input {...register('mobile')} type="number" placeholder='Enter mobile number' className='form-control mb-3 ' />
                            {errors.mobile && <p className='text-danger mb-3'>{errors.mobile.message}</p>}
                            <input type="submit" value="Register" className='bg-warning text-dark form-control mb-5' />
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home
