export default function Background() {
    return (
        <>
            <div className="fixed inset-0 -z-50 bg-[#030712]" />

            <div className="fixed left-[-250px] top-[-250px] h-[700px] w-[700px] rounded-full bg-cyan-500/20 blur-[180px] -z-40" />

            <div className="fixed right-[-250px] bottom-[-250px] h-[700px] w-[700px] rounded-full bg-blue-600/20 blur-[180px] -z-40" />

            <div className="fixed left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-[140px] -z-40" />
        </>
    );
}