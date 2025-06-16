import React from "react";
import "./Loader.css";
// @Author Baligh ZOGHLAMI
/*
 ?? Loader Component renders a spinning loading spinner.
 *
 * @param {number} props.size - The size (height = width) of the loader.
 * @param {number} props.border - The width of the spinner's border.
 * @param {string} props.className - Additional CSS classes to apply to the loader container.
 * @param {string} props.color - The color of the spinner.
 * @returns {JSX.Element} - Rendered React component.
 */
const Loader = ({ size, border, className, color }) => {
  return (
    <div
      className={`loadingio-spinner-rolling-daoiuzlm498 ${className}`}
      style={{ height: size }}
    >
      <div className="ldio-gcsicpsikdq">
        <div
          style={{
            height: size,
            width: size,
            borderWidth: border,
            borderBottomColor: color,
            borderRightColor: color,
            borderLeftColor: color,
          }}
        ></div>
      </div>
    </div>
  );
};

export default Loader;
