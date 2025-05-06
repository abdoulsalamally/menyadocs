"use client";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import React from 'react'
import { PayPalScriptProvider } from "@paypal/react-paypal-js";


const Provider = ({ children }) => {
  const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL);
  return (
    <ConvexProvider client={convex}>
      <PayPalScriptProvider options={{ "client-id": process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID }}>
      {children}
      </PayPalScriptProvider>
      </ConvexProvider>
  )
}

export default Provider;
