import React, { useEffect } from "react";
import { AppProps } from "next/app";
import "@/styles/globals.css";
import { useRouter } from "next/router";
import { Provider } from "react-redux";
import AuthProvider from "@/components/provider/auth-provider";
import { store } from "@/store";

function App({ Component, pageProps }: AppProps) {
    const router = useRouter();

    useEffect(() => {
        // Chuyển thẳng vào dashboard khi load app
        if (router.pathname === "/") {
            router.replace("/dashboard");
        }
    }, [router]);

    return (
        <Provider store={store}>
            <AuthProvider>
                <Component {...pageProps} />
            </AuthProvider>
        </Provider>
    );
}

export default App;
