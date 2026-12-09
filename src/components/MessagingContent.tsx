import { useState } from "react";

interface MessagingContentProps {}

function MessagingContent({}: MessagingContentProps) {
  const [text, setText] = useState("");

  return (
    <div>
      <input type="text" value={text} />
    </div>
  );
}

export default MessagingContent;
