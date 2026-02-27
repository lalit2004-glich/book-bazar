export function Toaster() {
  return <div id="toaster" className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2"></div>;
}

export function showToast(message, type = "success") {
  const toaster = document.getElementById("toaster");
  if (!toaster) return;

  const toast = document.createElement("div");
  toast.className = `px-4 py-3 rounded-lg text-white text-sm shadow-lg transform transition-all duration-300 ${
    type === "success" ? "bg-[#5A2B25]" : "bg-[#A05252]"
  }`;
  toast.textContent = message;
  toaster.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toaster.removeChild(toast), 300);
  }, 3000);
}