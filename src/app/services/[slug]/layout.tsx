import Footer from "@/components/homepage/footer";
import HomeHeader from "@/components/homepage/header";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>
                <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#ecfdf5_0%,_#f8fafc_35%,_#effcf6_100%)] text-gray-900">
                    <div className="bg-green-200 w-full h-auto">
                        <HomeHeader />
                    </div>
                    {children}
                </div>
            </body>
        </html>
    );
}
