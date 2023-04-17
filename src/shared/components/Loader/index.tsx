import React from 'react'
import {LoadingOutlined} from '@ant-design/icons';
import { Spin } from 'antd';
import { LoaderSizes } from '../../../enums/LoaderSizes';
import './Loader.scss';

interface Props {
  icon?:any 
  size?:LoaderSizes.SMALL | LoaderSizes.LARGE | LoaderSizes.DEFAULT
}

const Loader: React.FC<Props> = ({icon,size}:Props) => {
  let antIcon = icon ? icon : <LoadingOutlined style={{fontSize:24}} spin />
            return (
              <div className='loader-container'>
              <Spin indicator={antIcon} size={size?size:LoaderSizes.DEFAULT}/>
            </div>
        
            )
      };
export default Loader 