export function LibraryLoading() {
  return (
    <div aria-label="Loading the learning library" className="animate-pulse">
      <div className="h-56 border-b bg-muted/30" />
      <div className="mt-8 grid gap-7 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <div className="h-72 bg-muted/30" />
        <div className="h-96 bg-muted/30" />
      </div>
    </div>
  );
}
