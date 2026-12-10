import { nanoid } from "nanoid";

function ShortId() {
  const shorId = nanoid(10);
  return shorId;
}

export default ShortId;
