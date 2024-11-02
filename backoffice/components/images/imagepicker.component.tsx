import React, { useEffect, useRef } from "react";

import styles from '@/styles/components/imagepicker.module.css';

export default function ImagePicker({ ...props }) {

  // const textInput = useRef(null);

  // let dimension = props.dimension || 200;
  // const { imgWidth, imgHeight } = props;
  const imgWidth = props.imgWidth || '400px';
  const imgHeight = props.imgHeight || '200px';


  const inputFileRef = useRef<HTMLInputElement>(null);
  const imageContainer = useRef<HTMLImageElement>(null);

  useEffect(() => {
    async function LoadImage() {
      if (props.image && imageContainer) {
        //alert(props.image);
        if (imageContainer.current != null) {
          imageContainer.current.style.backgroundImage = "url('" + props.image + "')";
        }

      }
    }
    LoadImage()


  })
  const pickerOnChange = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    if (inputFileRef.current != null && imageContainer.current != null) {
      readURL(inputFileRef.current, imageContainer.current);
    }
    // props.onImageUpload(inputFileRef.current);
  }
  const btnClick = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    if (inputFileRef.current != null) {
      inputFileRef.current.click();
    }

  }

  const readURL = (input: HTMLInputElement, divContainer: HTMLDivElement) => {
    // let uploadFilebase64 = "";
    // let uploadFilebase64Name = "";
    // let index = 0;
    if (input && input.files && input.files[0]) {
      const file = input.files[0];
      // console.log(file);
      // props.setImageFile(file);
      ///console.log(file.name);
      if (file.type.match('image.*')) {
        const reader = new FileReader();
        // uploadFilebase64Name = file.name;
        reader.onload = function (e: ProgressEvent<FileReader>) {
          // parent component will handle setfileinfo


          const image: HTMLImageElement = new Image() as HTMLImageElement;
          // image.onload = function () {
          //   // Resize the image
          //   const canvas: HTMLCanvasElement = document.createElement('canvas') as HTMLCanvasElement;
          //   const max_size = 540; // TODO : pull max size from a site config
          //   let width = image.width
          //   let height = image.height;
          //   if (width > height) {
          //     if (width > max_size) {
          //       height *= max_size / width;
          //       width = max_size;
          //     }
          //   } else {
          //     if (height > max_size) {
          //       width *= max_size / height;
          //       height = max_size;
          //     }
          //   }
          //   canvas.width = width;
          //   canvas.height = height;
          //   canvas.getContext('2d').drawImage(image, 0, 0, width, height);


          //   // const dataUrl = canvas.toDataURL('image/jpeg');


          //   // uploadFilebase64 = dataUrl;

          // }
          if (image.src != null && e.target != null) {
            image.src = e.target.result as string;



            divContainer.style.backgroundImage = "url('" + e.target.result + "')";
            // props.setState({ pickerImg: e.target.result });
            // props.setCategoryImage(e.target.result);
            // props.setFileInfo({ name: file.name, content: e.target.result })
            props.callBack({ name: file.name, content: e.target.result });
          }

        }

        reader.readAsDataURL(input.files[0]); // convert to base64 string
      }
    }

  }//end readURL

  return (
    <>
      <input
        type="file"
        onChange={pickerOnChange}
        style={{ display: "none" }}
        ref={inputFileRef}
        name="pickerImg"
        accept="image/png, image/jpeg"
      />

      <div
        className={`${styles.container}`}
        style={{ width: imgWidth, height: imgHeight }}
        onClick={btnClick}
        ref={imageContainer}
      >

        Click me<br />to Pick the image.
      </div>
    </>
  );

}