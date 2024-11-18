export const readURL=(input,divContainer)=>{
    let uploadFilebase64 = "";
    let uploadFilebase64Name = "";
   // console.log("file input",input);
   // console.log("file ",input.files);
    if (input.files && input.files[0]) {
        let file = input.files[0];
       // console.log("filename",file.name);
        if (file.type.match('image.*')) {
            var reader = new FileReader();
            uploadFilebase64Name =file.name;
            reader.onload = function(e) {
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
                // props.setState({pickerImg:e.target.result});
                // props.setCategoryImage(e.target.result);
            }
            reader.readAsDataURL(input.files[0]); // convert to base64 string
        }
    }
    
}//end readURL

export const readURLFile=(input,divContainer)=>{
    let uploadFilebase64 = "";
    let uploadFilebase64Name = "";

        let file = input;
       // console.log("filename",file.name);
        if (file.type.match('image.*')) {
            var reader = new FileReader();
            uploadFilebase64Name =file.name;
            reader.onload = function(e) {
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
                // props.setState({pickerImg:e.target.result});
                // props.setCategoryImage(e.target.result);
            }
            reader.readAsDataURL(file); // convert to base64 string
        }
    
    
}//end readURL