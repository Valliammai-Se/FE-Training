import { Breadcrumb, Dropdown } from 'antd'
import React, { MouseEventHandler, ReactNode } from 'react'

type BreadCrumbProps = {
  routes: RouteItemType[]
}

type RouteItemType = {
  className	?:	string;
  dropdownProps	?:	typeof Dropdown;
  onClick	?:	MouseEventHandler	;
  title	: ReactNode | string;
}

const BreadCrumb = ({routes}: BreadCrumbProps) => {
  return (
    <div>
       <Breadcrumb>
       {routes.map((item,index) => <Breadcrumb.Item className={item.className} key={index} onClick={item.onClick}>
                    {item.title}
                </Breadcrumb.Item> )}
                
        </Breadcrumb>
    </div>
  )
}

export default BreadCrumb