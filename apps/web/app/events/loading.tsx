export default function Loading() {
  return (
    <div className="space-y-20 animate-in">
      <div className="text-center space-y-6">
        <div className="h-20 w-3/4 mx-auto skeleton rounded-3xl opacity-20"></div>
        <div className="h-4 w-1/2 mx-auto skeleton rounded-full opacity-10"></div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass rounded-[3rem] border border-white/5 h-[400px] skeleton opacity-20"></div>
        ))}
      </div>
    </div>
  );
}
