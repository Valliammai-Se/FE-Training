import { Tooltip } from 'antd'
import React,{FC} from 'react'
import { tooltipPosition } from '../../../enums/tooltipPosition'

type TooltipProps={
title:string,
arrowPointAtCenter?: boolean ,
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
        autoAdjustOverflow=true,
        color='blue',
        arrowPointAtCenter=true,
        placement='top',
        trigger='hover',
        zIndex
    }=props;
  return (
    <div className='tooltip-component'>
  <Tooltip title={title}  arrowPointAtCenter={arrowPointAtCenter} color={color}  autoAdjustOverflow={autoAdjustOverflow} placement={placement} trigger={trigger} zIndex={zIndex}>
    {children}
  </Tooltip>
  </div>
  )
}

export default TooltipComponent;
