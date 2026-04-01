import React from "react";
import styles from "./Sidebar.module.css";

let arr = ["Tasks", "Events", "Profile"];

const Sidebar = () => {
  return (
    <div className={styles.sideBar}>
      {arr.map((e, index) => {
        return (
          <button className={styles.sideBarItem} key={index}>
            {e}
          </button>
        );
      })}
    </div>
  );
};

export default Sidebar;
