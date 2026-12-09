import { useState } from "react";

interface TextCardProps {
  textContent: string;
}

function TextCard({ textContent }: TextCardProps) {
  return <div>{textContent}</div>;
}

export default TextCard;
