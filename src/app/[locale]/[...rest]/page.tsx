import { notFound } from "next/navigation";

// Всеки непознат адрес под езика показва страницата „не е намерена“.
export default function CatchAll() {
  notFound();
}
