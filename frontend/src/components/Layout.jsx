import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout({ children }) {
    return (
        <div className="relative flex min-h-screen flex-col overflow-hidden bg-slate-950 text-slate-100">

            {/* Background Glow */}
            <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />

            {/* Sticky Navbar */}
            <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-xl">
                <Navbar />
            </header>

            {/* Main Content */}
            <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
                <div
                    className="
            w-full
            rounded-3xl
            border
            border-slate-800
            bg-slate-900/60
            p-6
            shadow-2xl
            backdrop-blur-xl
            transition-all
            duration-300
            md:p-8
          "
                >
                    {children}
                </div>
            </main>

            {/* Footer */}
            <footer className="relative z-10 border-t border-slate-800 bg-slate-950/80">
                <Footer />
            </footer>
        </div>
    );
}

export default Layout;