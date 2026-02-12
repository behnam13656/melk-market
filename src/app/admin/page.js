import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import connectDB from "@/utils/connectDB";
import User from "@/models/User";
import Profile from "@/models/Profile";
import { authOptions } from "../api/auth/[...nextauth]/route";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import AdminPage from "@/components/template/AdminPage";

export const metadata = {
  title: "پنل ادمین | ملک مارکت",
};
async function Admin() {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session) redirect("/signin");

  const user = await User.findOne({ email: session.user.email });
  if (user.role !== "ADMIN") redirect("/dashboard");

  const profiles = await Profile.find({ published: false });
  const users = await User.find({}, { name: 1, lastname: 1, email: 1, role: 1, createdAt: 1 });

  return (
    <DashboardSidebar role={user.role} email={user.email}>
      <AdminPage profiles={profiles} users={users} />
    </DashboardSidebar>
  );
}

export default Admin;
