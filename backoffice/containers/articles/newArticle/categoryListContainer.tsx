import React, { useEffect, useState } from "react";

import styles from '@/styles/page.new.module.css';
import { RestApi } from '@/utility/restApi';

type ICategory = {
  id: number,
  name: string,
  image: string,
  description: string,
  meta: string,
  parent_id: number,
  created_at: string,
  updated_at: string,
  deleted_at: string
}

export default function CategoryListContainer({ ...props }) {
  const { controller } = props;

  useEffect(() => {
    async function fetCategory() {
      const _parameters = {
      }
      const url = 'api/v1/dashboard/category/list';
      type TResult = { message: string, data: ICategory[] };
      const result: TResult = await RestApi.post(url, _parameters) as TResult
      console.log('result', result)
      controller.setCategoryList(result.data)
    }
    fetCategory();
  }, [])

  return (controller.categoryList || []).map((category: ICategory) => {
    const id = 'checkbox' + category.name;
    return <div key={id} className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
      <div className={styles.col50}>
        <input type="checkbox" id={id} value={category.id} onChange={(e) => {
          if (e.target.checked) {
            controller.setSelectedCategoryList([...controller.selectedCategoryList, e.target.value])
          }
          else {
            const index = controller.selectedCategoryList.indexOf(e.target.value);
            if (index > -1) { // only splice array when item is found
              controller.selectedCategoryList.splice(index, 1); // 2nd parameter means remove one item only
            }
            controller.setSelectedCategoryList([...controller.selectedCategoryList])
          }
        }} />
        <label htmlFor={id}>{category.name}</label>
      </div>
    </div>
  });
}