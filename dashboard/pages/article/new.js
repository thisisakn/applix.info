import Link from 'next/link'
import React, { useEffect, useState } from "react";
import Swal from 'sweetalert2';

// begin custom
import DashboardLayout from 'AdminDashboard/layouts/dashboard';
import ImagePicker from 'AdminDashboard/components/images/imagepicker';
import CategoryPicker from 'AdminDashboard/components/pickers/categorypicker';
import Btn, { CategoryButton } from 'AdminDashboard/components/buttons/btn';



import { submitFormData, b64toBlob } from 'AdminDashboard/functions/ajax';
import { ShowError } from 'AdminDashboard/functions/showerror';

import styles from 'AdminDashboard/styles/page.new';

// end custom

export async function getServerSideProps(context) {
  const query = context.query;
  return { props: { query } }
}

export default function Category({ query }) {

  const _serviceName = "category";
  const _header = {
    "title": "Category : SetUp",
    "description": "this is description",
    "pageName": "Category : SetUp",
    "activeLink": "category"
  };
  const [category_name, setCategoryName] = useState("")
  const [category_image, setCategoryImage] = useState("")
  const [categoryImageFile, setCategoryImageFile] = useState(null);
  //category dialog box
  const [categoryBoxSearch, setCategoryBoxSearch] = useState("")
  const [showCategoryPicker, setShowCategoryPicker] = useState(false)
  const [categoryBoxPage_at, setCategoryBoxPage_at] = useState(1)
  const [parent_category_id, setParent_category_id] = useState(0)
  const [parent_category_name, setParent_category_name] = useState("")

  let categoryPickerData;

  const [state, setState] = React.useState();


  function handleChange(e) {
    setCategoryName(e.target.value || "");

  }

  const categoryDialogBoxCancelEvent = (e) => {
    setShowCategoryPicker(false);
  }
  const categoryDialogBoxOkEvent = (e, i) => {
    // setState({
    //     showCategoryPicker : false
    // });

  }

  const chooseCategoryEvent = (e) => {
    setShowCategoryPicker(true);
  }

  const onCreate = async e => {
    var payLoad = new FormData();

    if (category_image != "") {
      var block = category_image.split(";");
      // Get the content type of the image
      var contentType = block[0].split(":")[1];// In this case "image/gif"
      // get the real base64 content of the file
      var realData = block[1].split(",")[1];// In this case "R0lGODlhPQBEAPeoAJosM...."
      var blob = b64toBlob(realData, contentType);
      payLoad.append('image', blob, 'dump.jpg');
    }

    payLoad.append('category_name', category_name);
    payLoad.append('parent_id', parent_category_id);
    payLoad.append('category_image', categoryImageFile);

    let res = await submitFormData(payLoad, _serviceName);
    if (res.statusCode == 200) {
      Swal.fire(
        'Good job!',
        'You clicked the button!',
        'success'
      ).then(f => {
        document.location = _serviceName + '/' + res.response.data.id;
      });
    }
    else {
      ShowError("Please Check the following.", res.response);
    }
  }

  return (
    <DashboardLayout
      head={_header}
      dialogBox={
        <CategoryPicker
          show={showCategoryPicker}
          title="Please Choose Category"
          onCloseEvent={categoryDialogBoxCancelEvent}
          onOKEvent={categoryDialogBoxOkEvent}
          categoryPickerData={categoryPickerData}

          searchWord={categoryBoxSearch}
          setCategoryBoxSearch={setCategoryBoxSearch}
          page_at={categoryBoxPage_at}
          setCategoryBoxPage_at={setCategoryBoxPage_at}
          category_id={parent_category_id}
          setParent_category_id={setParent_category_id}
          setParent_category_name={setParent_category_name}
        />
      }
    >

      <div className={styles.mainContainer}>

        <div className={styles.mainContainerHead}>
          <div className={styles.mainContainerHeadLeft}>
            * Please careful, the fields with the star must be filled up.
          </div>
          <div className={styles.mainContainerHeadRight}>


            <Btn
              caption="Back"
              btnType="btn-light"
              icon="chevron-circle-left"
              clickEvent={e => { document.location = _serviceName; }}
            />
          </div>
        </div>
        <div className={styles.mainContainerBody}>

          <form className={`${styles.frm} ${styles.marginTop20px}`}>

            <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
              <div className={styles.col50}>
                <div className={`${styles.row} ${styles.upDown} ${styles.martinBottom20px}`}>
                  <div className={`${styles.col100} ${styles.martinBottom10px}`}>
                    <span >
                      * Title
                    </span>
                  </div>
                  <div className={styles.col100}>
                    <input
                      type="text"
                      value={category_name}
                      placeholder="Title"
                      className={'formControl textbox'}
                      name="category_name"
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className={`${styles.row} ${styles.upDown} ${styles.martinBottom20px}`}>
                  <div className={`${styles.col100} ${styles.martinBottom10px}`}>
                    <span >
                      * Link
                    </span>
                  </div>
                  <div className={styles.col100}>
                    <input
                      type="text"
                      value={category_name}
                      placeholder="article link"
                      className={'formControl textbox'}
                      name="category_name"
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className={`${styles.row} ${styles.upDown} ${styles.martinBottom20px}`}>
                  <div className={`${styles.col100} ${styles.martinBottom10px}`}>
                    <span >
                      * Intro
                    </span>
                  </div>
                  <div className={styles.col100}>
                    <input
                      type="text"
                      value={category_name}
                      placeholder="Introduction"
                      className={'formControl textbox'}
                      name="category_name"
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className={`${styles.row} ${styles.upDown} ${styles.martinBottom20px}`}>
                  <div className={`${styles.col100} ${styles.martinBottom10px}`}>
                    <span >
                      * Meta Tag
                    </span>
                  </div>
                  <div className={styles.col100}>
                    <input
                      type="text"
                      value={category_name}
                      placeholder="Meta Tag for the SEO"
                      className={'formControl textbox'}
                      name="category_name"
                      onChange={handleChange}
                    />
                  </div>
                </div>


                <div className={`${styles.row} ${styles.upDown} ${styles.martinBottom20px}`}>
                  <div className={`${styles.col100} ${styles.martinBottom10px}`}>
                    <span >
                      * Parent Category
                    </span>
                  </div>
                  <div className={styles.col100}>
                    <div className={`${styles.row} ${styles.leftRight} ${styles.colCenterMiddle}`}>
                      <div className={styles.col80}>
                        <input
                          type="hidden"
                          value={parent_category_id}
                          placeholder="Parent Category"
                          className={'formControl textbox'}
                          name="parent_id"
                          onChange={handleChange}
                        />
                        <input
                          type="text"
                          value={parent_category_name}
                          placeholder="Parent Category"
                          className={'formControl textbox'}
                          name="parent_category_name"
                          onChange={handleChange}
                          readOnly
                        />
                      </div>
                      <div className={`${styles.col20} ${styles.martinLeft10px}`}>

                        <Btn
                          caption="Choose"
                          btnType="btn-light"
                          icon="clipboard-check"
                          clickEvent={chooseCategoryEvent}
                        />
                      </div>
                    </div>

                  </div>
                </div>


                <div className={`${styles.row} ${styles.upDown} ${styles.martinBottom20px}`}>
                  <div className={`${styles.col100} ${styles.martinBottom10px}`}>
                    <span >
                      * Description
                    </span>
                  </div>
                  <div className={styles.col100}>
                    <input
                      type="text"
                      value={category_name}
                      placeholder="Description"
                      className={'formControl textbox'}
                      name="category_name"
                      onChange={handleChange}
                    />
                  </div>
                </div>


              </div>

              <div className={`${styles.col50} ${styles.imagepickerContainer}`} >
                <ImagePicker
                  setState={setState}
                  setCategoryImage={setCategoryImage}
                  setImageFile={setCategoryImageFile}
                />
              </div>
            </div>
            <div className={`${styles.row} ${styles.upDown} ${styles.marginTop20px} ${styles.colCenterMiddle}`}>

              <Btn
                caption="Create"
                btnType="btn-primary"
                className="marginLeft20"
                icon="pen"
                clickEvent={onCreate}
              />
            </div>
          </form>



        </div>
      </div>
    </DashboardLayout>
  )
}