// "use client";

// import { useEffect } from "react";
// import { useUserProfile } from "@/hooks/useUserProfile";
// import { useRouter } from "next/navigation";

// export default function AdminLayout({ children }: { children: React.ReactNode }) {
//   const { userProfile, isLoading } = useUserProfile({ redirectToLogin: true });
//   const router = useRouter();

//   useEffect(() => {
//     if (!isLoading && userProfile?.role !== "admin") {
//       router.push("/"); // kick non-admins out
//     }
//   }, [isLoading, userProfile, router]);

//   if (isLoading) {
//     return (
//       <main className="flex items-center justify-center h-screen text-white">
//         <p>Checking permissions...</p>
//       </main>
//     );
//   }

//   return <>{children}</>;
// }
