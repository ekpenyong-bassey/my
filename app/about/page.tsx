import Navbar from "../components/Navebar";
export default function AboutPage() {
    return (
        <div>
            <Navbar />
            <main className="p-8">
                <h1 className="text-4xl font-bold mb-4">About Next.js</h1>
                <p className="text-lg leading-relaxed">
                    <strong>Next.js</strong> is a React framework for building fast, modern
                    web applications with features like server-side rendering and static
                    generation.
                </p>
            </main>
        </div>
    );
}
