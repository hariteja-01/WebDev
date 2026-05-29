// this is where i make use of children component in the interfaces to make use of long text or html in the
// react
import { type ReactNode } from "react";

interface Props {
  children: ReactNode;
  onClose: () => void;
}
function Alert({ children , onClose}: Props) {
  return (
    <div
      className="alert alert-warning alert-dismissible fade show"
      role="alert"
    >
      {children}
      <button
        type="button"
        className="btn-close"
        data-bs-dismiss="alert"
        aria-label="Close"
        onClick = {onClose}
      />
    </div>
  );
}
export default Alert;
