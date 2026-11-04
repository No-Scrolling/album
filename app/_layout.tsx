import { Slot } from "ink";
import { LibraryProvider } from "../lib/library";

export default function Layout() {
  return <LibraryProvider><Slot /></LibraryProvider>;
}
