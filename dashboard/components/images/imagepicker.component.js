import React, { useEffect, useRef, useState } from "react";

import styles from 'AdminDashboard/styles/components/imagepicker';


export default function ImagePicker({ ...props }) {

    const textInput = useRef(null);
   
    let dimension = props.dimension || 200;

    const inputFileRef = useRef( null );
    const imageContainer = useRef( null );

    useEffect( ()=>{
        async function LoadImage(){
          if(props.image && imageContainer){
            //alert(props.image);
            imageContainer.current.style.backgroundImage =  "url('"+props.image+"')";
        }
        }
        LoadImage()
        
        
    })
    const pickerOnChange =(e)=>{
        e.preventDefault();
        readURL(inputFileRef.current,imageContainer.current);
        props.onImageUpload(inputFileRef.current);
    }
    const btnClick = (e)=>{
        e.preventDefault();
        inputFileRef.current.click();
    }
    
    const readURL=(input,divContainer)=>{
        let uploadFilebase64 = "";
        let uploadFilebase64Name = "";
        let index = 0;
        if (input.files && input.files[0]) {
            let file = input.files[0];
            props.setImageFile(file);
            ///console.log(file.name);
            if (file.type.match('image.*')) {
                var reader = new FileReader();
                uploadFilebase64Name =file.name;
                reader.onload = function(e) {
                    //console.log(e.target.result);
                    var image = new Image();
                    image.onload = function (imageEvent) {
                        // Resize the image
                        var canvas = document.createElement('canvas'),
                            max_size = 540,// TODO : pull max size from a site config
                            width = image.width,
                            height = image.height;
                        if (width > height) {
                            if (width > max_size) {
                                height *= max_size / width;
                                width = max_size;
                            }
                        } else {
                            if (height > max_size) {
                                width *= max_size / height;
                                height = max_size;
                            }
                        }
                        canvas.width = width;
                        canvas.height = height;
                        canvas.getContext('2d').drawImage(image, 0, 0, width, height);
                        var dataUrl = canvas.toDataURL('image/jpeg');

                        
                        uploadFilebase64 = dataUrl;
                       
                    }
                    image.src = e.target.result;
                    
                    divContainer.style.backgroundImage =  "url('"+e.target.result+"')";
                    props.setState({pickerImg:e.target.result});
                    props.setCategoryImage(e.target.result);
                    
                }

                reader.readAsDataURL(input.files[0]); // convert to base64 string
            }
        }
        
    }//end readURL
    
    return(
        <>
            <input 
                type="file"
                onChange={pickerOnChange}
                style={{display:"none"}}
                ref={inputFileRef}
                name="pickerImg"
                accept="image/png, image/jpeg"
            />
                
            <div 
                className={`${styles.container}`} 
                style={{width:dimension,height:dimension}}
                onClick={btnClick}
                ref={imageContainer}
            >
                
                Click me<br/>to Pick the image.
            </div>
        </>
    );

}