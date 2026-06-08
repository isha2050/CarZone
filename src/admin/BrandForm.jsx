// import React from 'react';


import React, { useState } from 'react';






const CategoryForm = ({ handleSubmit, nameValue, imageValue, setValue, setImage }) => {

    const [brandPictures, setbrandPictures] = useState([]);


    // const handleImageChange = (e) => {
    //     const files = Array.from(e.target.files);
    //     setbrandPictures(files);
    // };


    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        setbrandPictures(files);      // for preview
        setImage(files[0]);           // ✅ update image state used in form submission
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div className="px-5">
                    <label for="exampleInputEmail1" className="form-label">Brand Name</label>
                    <input type="text" value={nameValue} onChange={e => setValue(e.target.value)} className="form-control" />


                    <div className='mb-3'>
                        {brandPictures.map((image, index) => (
                            <div key={index} className='text-center'>
                                <img
                                    src={URL.createObjectURL(image)}
                                    alt={`car_image_${index}`}
                                    className='img img-fluid'
                                />
                            </div>
                        ))}
                    </div>

                    <div className='mb-3 mt-4'>
                        <label className='btn btn-outline-primary col-md-12'>
                            Upload Images
                            <input
                                type='file'
                                name='productPictures'
                                accept='image/*'
                                multiple
                                onChange={handleImageChange}
                                hidden
                            />
                        </label>
                    </div>


                    <div>
                        <img
                            src={`${process.env.REACT_APP_API_URL}/uploads/${imageValue}`} alt=''
                            style={{ maxWidth: '100%', maxHeight: '50px', objectFit: 'contain' }}
                        />
                    </div>

                    <button type='submit' className='btn btn-success my-3' >Submit</button>
                </div>
            </form>
        </div>
    )
}

export default CategoryForm
