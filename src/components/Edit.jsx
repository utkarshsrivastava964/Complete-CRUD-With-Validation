import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Swal from 'sweetalert2';
import { useNavigate, useParams } from 'react-router-dom';

const Edit = () => {
  const nav = useNavigate();
  const { id } = useParams();
  useEffect(() => {
    const editData = JSON.parse(localStorage.getItem('editData'));
    setValue("name", editData.name);
    setValue("email", editData.email);
    setValue("userName", editData.userName);
    setValue("mobile", editData.mobile);
  }, [])
  const schema = yup
    .object()
    .shape({
      name: yup.string().required().min(2).max(18),
      email: yup.string().required().email().max(25),
      userName: yup.string().required(),
      mobile: yup.string().required().min(10).max(10)
    })
  const { register, reset, setValue, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });
  const handleUpdate = (formData) => { 
    const data = JSON.parse(localStorage.getItem('dataArr'));
    data[id] = formData;
    localStorage.setItem("dataArr",JSON.stringify(data));
    nav("/view");

  }
  return (<>
    <div className="row mt-3">
       
      <div className="col-sm-4"></div>
      <div className="col-sm-4  border border-1 rounded-3">
        <h1 className='text-center mb-2 mt-2 '>Update<span className='text-danger'>Form#</span></h1>
        <form onSubmit={handleSubmit((data) => handleUpdate(data))}  >
          <input {...register('name')} type="text" className='form-control mb-3  border-1 ' placeholder='Enter Your Name' />
          {errors.name && <p className='text-danger mb-3'>{errors.name.message}</p>}
          <input {...register('email')} type="email" className='form-control mb-3  border-1 ' placeholder='Enter Your Email-id' />
          {errors.email && <p className='text-danger mb-3'>{errors.email.message}</p>}
          <input {...register('userName')} type="text" className='form-control mb-3   border-1 ' placeholder='Enter username' />
          {errors.UserName && <p className='text-danger mb-3'>{errors.mobile.message}</p>}
          <input {...register('mobile')} type="text" className='form-control mb-3   border-1 ' placeholder='Enter Your Phone-Number' />
          {errors.mobile && <p className='text-danger mb-3'>{errors.mobile.message}</p>}
          <input type="submit" value="Update" className='form-control btn btn-warning text-light mb-3' />
        </form>
      </div>
      <div className="col-sm-4"></div>
    </div>
  </>)
}

export default Edit