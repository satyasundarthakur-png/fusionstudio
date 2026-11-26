import { Lock, MonitorSmartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Settings() {
  const lock = () => {
    sessionStorage.removeItem("swarfusion_unlocked");
    window.location.href = "/";
  };
  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-semibold text-white/90 mb-6">Settings</h1>
      <div className="rounded-2xl border border-white/[0.08] p-6 shadow-card" style={{ background: "var(--surface-card)" }}>
        <div className="flex items-center gap-3 mb-2">
          <MonitorSmartphone className="h-5 w-5 text-saffron" />
          <h2 className="font-semibold text-white/85">This device</h2>
        </div>
        <p className="text-sm text-white/50 mb-5">
          SwarFusion uses one shared password, so there's no list of other devices. Each browser tab stays unlocked until it's closed. Lock this device to require the password again.
        </p>
        <Button onClick={lock} className="gap-2">
          <Lock className="h-4 w-4" /> Lock this device
        </Button>
      </div>
    </div>
  );
}
