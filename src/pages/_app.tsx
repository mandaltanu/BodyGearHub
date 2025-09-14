import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Wrapper from "@/layout/wrapper/wrapper";
import { CartProvider } from "@/context/cartContext";


import "@/styles/globals.css";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();


export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <QueryClientProvider client={queryClient}>
         <CartProvider>
      
           <Wrapper>
            <Component {...pageProps} />
           </Wrapper>
           </CartProvider>
          
    </QueryClientProvider>

    </>
  );
}
