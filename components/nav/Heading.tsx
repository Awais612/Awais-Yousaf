import styles from "./heading.module.scss";
import { MyLinks } from "./components/MyLinks";
import { OutlineButton } from "../buttons/OutlineButton";

export const Heading = () => {
  return (
    <header className={styles.heading}>
      <MyLinks />

      <OutlineButton
        onClick={() => window.open("/Muhammad_Awais_Yousaf_Butt_resume.pdf")}
      >
        My resume
      </OutlineButton>
      {/* </div> */}
    </header>
  );
};
