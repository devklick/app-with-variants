// We can use the default props. We need to use the same props as the default
// component uses, and there's no point re-defining the interface.
import { type AppLayoutProps } from "~/variants/default/components/AppLayout";

// importing components from the selected variant, which takes care of deciding
// whether the default variant or any overrides should be used.
import { Content, Header } from "@variant/components";

// Relative import because Sidebar is a "private" component which is
// only required in the alt variant.
import { Sidebar } from "../Sidebar";

import styles from "./AppLayout.module.scss";

// eslint-disable-next-line no-empty-pattern
export const AppLayout = ({}: AppLayoutProps) => {
  return (
    <div className={styles["app-layout"]}>
      <Header />
      <div className={styles["app-layout__container"]}>
        <Sidebar />
        <Content />
      </div>
    </div>
  );
};
