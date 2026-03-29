const Loader = ({ size = "md" }) => {
  const sizes = { sm: "h-5 w-5", md: "h-10 w-10", lg: "h-16 w-16" };

  return (
    <div className="flex justify-center items-center py-10">
      <div
        className={`${sizes[size]} border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin`}
      />
    </div>
  );
};

export default Loader;