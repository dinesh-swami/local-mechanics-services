function Notification({ text }: { text?: string }) {
  return (
    <div className="w-full px-4 pt-4">
      <div className="mx-auto flex max-w-7xl items-center justify-center rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-center shadow-sm">
        <p className="text-sm font-semibold text-amber-800">{text}</p>
      </div>
    </div>
  );
}

export default Notification;
