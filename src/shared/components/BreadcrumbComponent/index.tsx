import { Breadcrumb, Dropdown, MenuProps } from 'antd'
import React, { MouseEventHandler, ReactNode } from 'react'

type Props = {
  routes: RouteItemType[]
}

type RouteItemType = {
  className	?:	string;
  dropdownProps	?:	typeof Dropdown;
  onClick	?:	MouseEventHandler	;
  title	: ReactNode | string;
}

function BreadcrumbComponent({routes}: Props) {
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

export default BreadcrumbComponent