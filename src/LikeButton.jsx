import { useState } from "react";

export default function LikeButton() {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <button onClick={() => SetIsLiked(!isLiked)}>
      {isLiked ? "Нравится" : " Не нравится"}
    </button>
  );
}
