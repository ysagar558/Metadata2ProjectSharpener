import Image from "next/image";
import styles from "./page.module.css";

export const metadata = {
  title: "Products Store - Home",
  description: "Welcome to our Products Store homepage.",
};


export default function Home() {
  return (
    <div>
      <h1>Welcome to Products Store</h1>
      <p>This is our homepage.</p>
      
    </div>
  );
}
