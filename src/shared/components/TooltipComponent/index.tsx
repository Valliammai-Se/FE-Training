import { Tooltip } from 'antd'
import React,{FC} from 'react'
import { tooltipPosition } from '../../../enums/tooltipPosition'

type TooltipProps={
title:string,
arrow?:boolean | { pointAtCenter: boolean },
autoAdjustOverflow?:boolean
color?:string,
placement?:tooltipPosition,
trigger?:'hover' | 'focus' | 'click',
zIndex?:number,
children:JSX.Element
}
const TooltipComponent:FC<TooltipProps>=(props)=> {
    const {
        children,
        title,
        arrow=true,
        autoAdjustOverflow=true,
        color='blue',
        placement='top',
        trigger='hover',
        zIndex
    }=props;
  return (
  <Tooltip title={title}  color={color}  autoAdjustOverflow={autoAdjustOverflow} placement={placement} trigger={trigger} zIndex={zIndex} className="tooltip-component">
    {children}
  </Tooltip>
  )
}

export default TooltipComponent;
