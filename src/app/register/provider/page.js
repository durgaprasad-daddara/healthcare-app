import AuthHeader from "@/components/AuthHeader";
import ProviderAside from "@/components/provider-register/ProviderAside";
import ProviderForm from "@/components/provider-register/ProviderForm";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Healthcare Provider Registration | ElderCare Connect",
  description:
    "Join ElderCare Connect as a healthcare professional. Complete your profile and get verified within 48–72 hours.",
};

export default function ProviderRegisterPage() {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      <AuthHeader />

      <main className="flex-grow flex flex-col lg:flex-row max-w-[1280px] mx-auto w-full lg:px-10 md:py-12 gap-8">
        <ProviderAside />
        <ProviderForm />
      </main>

      <Footer />
    </div>
  );
}
