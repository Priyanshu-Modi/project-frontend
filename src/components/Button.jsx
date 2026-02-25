import React from "react";
import "../app/globals.css";
import Link from "next/link";

const Button = ({ href = "/", children }) => {
  return (
    <Link href={href} className="btn-default">
      {children}
    </Link>
  );
};

export default Button;
