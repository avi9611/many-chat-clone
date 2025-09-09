import React from "react";

type SpinnerProps = {
  color?: string;
  size?: number;
  className?: string;
};

const Spinner: React.FC<SpinnerProps> = ({
  color = "#3b82f6",
  size = 32,
  className = "",
}) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 50 50"
    style={{ display: "inline-block" }}
    aria-label="Loading"
  >
    <circle
      cx="25"
      cy="25"
      r="20"
      fill="none"
      stroke={color}
      strokeWidth="5"
      strokeDasharray="90 150"
      strokeLinecap="round"
    >
      <animateTransform
        attributeName="transform"
        type="rotate"
        repeatCount="indefinite"
        dur="1s"
        from="0 25 25"
        to="360 25 25"
      />
    </circle>
  </svg>
);

export default Spinner;