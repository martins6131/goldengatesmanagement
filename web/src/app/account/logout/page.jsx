import useAuth from "@/utils/useAuth";
import { Building2, LogOut } from "lucide-react";

function MainComponent() {
  const { signOut } = useAuth();
  
  const handleSignOut = async () => {
    await signOut({
      callbackUrl: "/",
      redirect: true,
    });
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] dark:bg-[#121212] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#EDF0F4] dark:border-[#333333] p-8 shadow-lg">
          {/* Logo */}
          <div className="flex items-center justify-center mb-8">
            <div className="w-12 h-12 bg-[#4F8BFF] dark:bg-[#5B94FF] rounded-lg flex items-center justify-center">
              <Building2 size={24} className="text-white" />
            </div>
            <span className="ml-3 text-[#07111F] dark:text-[#E5E5E5] font-['Lato'] font-extrabold text-2xl">
              PropertyManager
            </span>
          </div>

          <div className="text-center mb-8">
            <LogOut size={48} className="mx-auto mb-4 text-[#8A94A7] dark:text-[#A0A0A0]" />
            <h1 className="text-[#07111F] dark:text-[#E5E5E5] font-['Lato'] font-bold text-2xl mb-2">
              Sign Out
            </h1>
            <p className="text-[#8A94A7] dark:text-[#A0A0A0]">
              Are you sure you want to sign out?
            </p>
          </div>

          <button
            onClick={handleSignOut}
            className="w-full py-3 bg-[#4F8BFF] dark:bg-[#5B94FF] text-white rounded-lg font-medium hover:bg-[#3D6FE5] dark:hover:bg-[#4F8BFF] active:bg-[#2A5CC7] dark:active:bg-[#3D6FE5] transition-colors"
          >
            Sign Out
          </button>

          <div className="mt-4 text-center">
            <a
              href="/"
              className="text-[#4F8BFF] dark:text-[#5B94FF] hover:text-[#3D6FE5] dark:hover:text-[#4F8BFF] font-medium text-sm"
            >
              Go back to dashboard
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainComponent;