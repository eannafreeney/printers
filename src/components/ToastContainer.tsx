import { PropsWithChildren } from "hono/jsx";

/** AJAX response wrapper — prepends toast items into the layout #toast host. */
const ToastContainer = ({ children }: PropsWithChildren) => {
  return (
    <ul id="toast" x-merge="prepend" role="status">
      {children}
    </ul>
  );
};

export default ToastContainer;
