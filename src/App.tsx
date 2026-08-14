import FileUpload from './components/FileUpload';

function App() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center gap-10 p-4">
            <header className="text-center">
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
                    File Upload System
                </h1>
                <p className="mt-2 text-sm text-slate-500">
                    Securely upload JPG, PNG, WEBP, or PDF files (max 10 MB)
                </p>
            </header>
            <FileUpload />
        </main>
    );
}

export default App;
