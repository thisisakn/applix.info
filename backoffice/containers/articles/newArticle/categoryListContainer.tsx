// import React, { useEffect, useState } from "react";
import { useMemo } from 'react';
import styles from '@/styles/page.new.module.css';
// import { RestApi } from '@/utility/restApi';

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

  const { categoryList, selectedCategoryList } = controller;
  const renderElements = useMemo(() => {
    const isChecked = (id: number) => {
      console.log('controller.selectedCategoryList', id, selectedCategoryList)
      return controller.selectedCategoryList.includes(id);
    }
    return (categoryList || []).map((category: ICategory) => {
      const id = 'checkbox' + category.name;
      return <div key={id} className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
        <div className={styles.col50}>
          <input type="checkbox" id={id} value={category.id} onChange={(e) => {
            if (e.target.checked) {
              controller.setSelectedCategoryList([...selectedCategoryList, parseInt(e.target.value)])
            }
            else {
              const index = selectedCategoryList.indexOf(parseInt(e.target.value));
              if (index > -1) { // only splice array when item is found
                controller.selectedCategoryList.splice(index, 1); // 2nd parameter means remove one item only
              }
              controller.setSelectedCategoryList([...selectedCategoryList])
            }
          }}
            checked={isChecked(category.id)}
          />
          <label htmlFor={id}>{category.name}</label>
        </div>
      </div>
    });
  }, [
    categoryList,
    selectedCategoryList
  ]);
  return renderElements

}