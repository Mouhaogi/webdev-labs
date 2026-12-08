import bcrypt from "bcryptjs";

const first = await bcrypt.hash("senegal2026", 12);
const second = await bcrypt.hash("senegal2026", 12);
console.log(first);
console.log(second);
console.log(await bcrypt.compare("senegal2026", first));
console.log(await bcrypt.compare("Senegal2026", first));
