import { useState } from "react";

export default function CountText() {
  const [text, setText] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(event.target.value);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <textarea
        rows={4}
        cols={50}
        value={text}
        onChange={handleChange}
        placeholder="Nhập nội dung"
      ></textarea>
      <p>Số ký tự: {text.length}</p>
    </div>
  );
}