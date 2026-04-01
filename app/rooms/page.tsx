import { Metadata } from "next";
import RoomsClient from "./rooms-client";

export const metadata: Metadata = {
  title: "Residences | Chamen Resort",
  description: "Browse room categories and rates at Chamen Resort.",
};

export default function RoomsPage() {
  return <RoomsClient />;
}
