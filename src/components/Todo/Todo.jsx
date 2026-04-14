import styles from "./Todo.module.scss";
import { ExtendedLink } from "../ExtendedLink/ExtendedLink";

export const Todo = ({ todoLabel, id, editing }) => {
  return (
    <>
      <ExtendedLink to={`task/${id}`}>
        <li className={`${styles.todoItem} ${editing ? styles.editing : ""}`}>
          <p>{todoLabel}</p>
        </li>
      </ExtendedLink>
    </>
  );
};
