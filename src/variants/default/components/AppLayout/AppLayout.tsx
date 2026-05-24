import type { PropsWithChildren } from "react";

import styles from "./AppLayout.module.scss";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AppLayoutProps {}
export const AppLayout = ({ children }: PropsWithChildren<AppLayoutProps>) => {
  return <div className={styles["app-layout"]}>{children}</div>;
};
