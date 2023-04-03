import React,{CSSProperties, FC,ReactNode} from 'react';
import {Tabs} from 'antd';

type tabItems={
   closeIcon?:ReactNode,
   disabled?:boolean,
   forceREnder?:boolean,
   key:string,
   label:ReactNode,
   children:ReactNode 
}

interface TabsProps{
activeKey?:string,
addIcon?:ReactNode,
centered?:boolean,
defaultActiveKey?:string,
hideAdd?:boolean,
items:tabItems[],
moreIcon?:ReactNode,
populClassName?:string,
tabBarGutter?:number,
tabBarStyle?:CSSProperties,
tabPosition?:"top" | "bottom" | "right" | "left",
type?:"line" | "card" | "editable-card",
onEdit:()=>void,
}
const TabComponent:FC<TabsProps>=(props)=> {
    const {items, type="line" , tabPosition="top"} = props;
return <Tabs type={type} tabPosition={tabPosition}>
    {items.map((item,key)=><Tabs.TabPane tab={item.label} key={item.key}>{item.children}</Tabs.TabPane>)}
</Tabs>;
}


export default TabComponent;