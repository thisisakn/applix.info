import Swal from 'sweetalert2'

export const ShowError=(_title,_data)=>{
  console.log('_data',_data)
  let rawHtml = "";
  // for(key in _data){
  //     rawHtml += key.map(x=>{
  //       return x;
  //     });
  // }
  for (const [key, value] of Object.entries(_data)) {
    rawHtml += key + ' : ' +value +'<br/>';
  }

    Swal.fire(
        _title,
        rawHtml,
        'error'
      );   
}