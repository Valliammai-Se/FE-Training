import { Collapse } from 'antd';
import React from 'react'

type AccordionProps = {
  accordionList: AccordionType[];
}

type AccordionType = {
  id: string;
  title: string;
  description: string;
}

const { Panel } = Collapse;

const Accordion = ({accordionList}: AccordionProps) => {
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

export default Accordion