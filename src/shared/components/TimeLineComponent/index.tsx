import { Timeline } from 'antd';
import React, { ReactNode,FC } from 'react';
type itemsType = {
    label: ReactNode,
    children: ReactNode,
    dot?: ReactNode,
    position?: 'left' | 'right',
    color?: string
}

interface TimeLineProps {
    mode?: 'left' | 'right' | 'alternate',
    items: itemsType[],
    pending?: boolean | ReactNode,
    reverse?: boolean,
    pendingDot?: ReactNode,
}

const  TimeLineComponent:FC<TimeLineProps> =(props)=>{
    const { mode = 'left', items, pending, reverse, pendingDot } = props
    return <Timeline
        mode={mode}
        pending={pending}
        reverse={reverse}
        pendingDot={pendingDot} >
            {items.map((item,index)=><Timeline.Item key={index} label={item.label} dot={item.dot}>{item.children}</Timeline.Item>)}
        </Timeline>


}


export default TimeLineComponent;
