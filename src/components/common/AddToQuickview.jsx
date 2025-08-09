import { useContextElement } from "@/context/Context";
import React from "react";

export default function AddToQuickview({ product }) {
  const { setQuickViewItem } = useContextElement();
  return (
    <>
      <div className="icon icon-2">
        <a
          href="#canvnasQuickview"
          data-bs-toggle="offcanvas"
          onClick={() => {
            setQuickViewItem(product);
          }}
        >
          <i className="icon-Eye" />
        </a>
      </div>
    </>
  );
}
