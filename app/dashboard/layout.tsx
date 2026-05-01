import type { Metadata } from "next";
import SideNavBar from "./sidenav/SideNavBar";
import { getServerSession } from "next-auth";
import authOptions from "@/lib/authOption";

export const metadata: Metadata = {
  title: "Provincial Dashboard",
  description: "App for provincial account",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(authOptions); 
  if(!session){
    return <div>Not Authenticated</div>
  }
  return (
    <div className="flex">
      <SideNavBar session={session} />
      {children}
    </div>
  );
}
