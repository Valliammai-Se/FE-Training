import { Collapse } from 'antd';
import React from 'react'

type Props = {
  accordionList: AccordionType[];
}

type AccordionType = {
  id: string;
  title: string;
  description: string;
}

const { Panel } = Collapse;

function AccordionComponent({accordionList}: Props) {
  return (
    <Collapse accordion>
    {accordionList.map((item) => 
      (
      <Panel header={item.title} key={item.id}>
          <p>{item.description}</p>
      </Panel>))}
    </Collapse>
  );
}

export default AccordionComponent