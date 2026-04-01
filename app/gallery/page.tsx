import { Metadata } from "next";
import GalleryClient from "./gallery-client";

export const metadata: Metadata = {
  title: "Gallery | Chamen Resort",
  description: "A visual preview of Chamen Resort in Cagayan de Oro.",
};

export default function GalleryPage() {
  return <GalleryClient />;
}
