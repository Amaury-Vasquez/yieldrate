export default function Loading() {
  // Stack uses React Suspense, which will render this page while user data is being fetched.
  // See: https://nextjs.org/docs/app/api-reference/file-conventions/loading
  return (
    <div className="flex-1 flex items-center justify-center min-h-content">
      <div className="relative flex items-center justify-center size-20">
        <span className="absolute inset-0 size-20 rounded-full animate-spin border border-solid border-r-accent border-transparent"></span>
        <span className="loading size-10 loading-bars text-accent" />
      </div>
    </div>
  );
}
