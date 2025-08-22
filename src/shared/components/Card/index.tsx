import React from "react";
import { Card } from "antd";
import styles from "./card.module.scss";

export interface CardField {
  key: string;                 // field name in data
 icon?: string;             // optional display label
  render?: (value: any) => JSX.Element | string; // custom renderer
  className?: string;          // optional CSS override
}

interface CustomCardProps<T> {
  fields: CardField[];         // field config
  data: T;                     // record data
  imageKey?: keyof T;          // optional image
  titleKey?: keyof T;          // optional title
  actions?: React.ReactNode;   // e.g. "..." menu
}

const CustomCard = <T extends Record<string, any>>({
  fields,
  data,
  imageKey,
  titleKey,
  actions,
}: CustomCardProps<T>) => {
  return (
    <Card
      className={styles.card}
      title={
        <div className={styles.topRow}>
          <div className={styles.titleRow}>
            {imageKey && data[imageKey] && (
              <img
                src={String(data[imageKey])}
                alt={titleKey ? String(data[titleKey]) : "card-img"}
                className={styles.image}
              />
            )}
            {titleKey && <span className={styles.title}>{String(data[titleKey])}</span>}
          </div>
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
      }

    >
      <div className={styles.fields}>
        {fields.map((field) => {
          if (field.key === "carbonValue") {
            return (
              <div key={field.key} className={styles.carbonValue}>
                {field.icon && <img src={field.icon} alt="" className={styles.carbonIcon} />}
                <span>
                  {field.render ? field.render(data[field.key]) : data[field.key]}
                </span>
              </div>
            );
          }

          return (
            <div key={field.key} className={styles.fieldRow}>
              {field.icon && <img src={field.icon} alt="" className={styles.iconLabel} />}
              <span>
                {field.render ? field.render(data[field.key]) : data[field.key]}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
};


interface CardGridProps<T> {
  fields: CardField[];
  data: T[];
  imageKey?: keyof T;
  titleKey?: keyof T;
  actions?: React.ReactNode;
}

const CardGrid = <T extends Record<string, any>>({
  fields,
  data,
  imageKey,
  titleKey,
  actions,
}: CardGridProps<T>) => {
  return (
    <div className={styles.cardGrid}>
      {data.map((item, index) => (
        <CustomCard
          key={index}
          fields={fields}
          data={item}
          imageKey={imageKey}
          titleKey={titleKey}
          actions={actions}
        />
      ))}
    </div>
  );
};

export default CardGrid;

