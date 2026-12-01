"use client";
import React, { useState } from "react";
import { PageLoader } from "./PageLoader";
import { motion } from "framer-motion";

export const RootProvider = ({ children }: { children: React.ReactNode }) => {
    const [init, setInit] = useState(false);

    return (
        <>
            <PageLoader onComplete={() => setInit(true)} />
            {init && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                >
                    {children}
                </motion.div>
            )}
        </>
    );
};
