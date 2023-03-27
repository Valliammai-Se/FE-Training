import React, { ReactNode } from 'react'
import {LoadingOutlined,ReloadOutlined} from '@ant-design/icons';
import { Spin,SpinProps } from 'antd';

interface Props {
  icon?:any 
  size?:'small' | 'large' | 'default'
}

const Loader: React.FC<Props> = ({icon,size}:Props) => {
  let antIcon = icon ? icon : <LoadingOutlined style={{fontSize:24}} spin />
            return (
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
              <Spin indicator={antIcon} size={size?size:'default'}/>
            </div>
        
            )
      };
export default Loader 