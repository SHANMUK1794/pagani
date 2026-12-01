"use client";
import React, { useRef, useEffect, useState } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";

interface ZondaScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export const ZondaScrollCanvas: React.FC<ZondaScrollCanvasProps> = ({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);

    // Pre-load images
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            for (let i = 1; i <= totalFrames; i++) {
                const img = new Image();
                img.src = `${imageFolderPath}/${i}.jpg`;
                await new Promise((resolve) => {
                    img.onload = resolve;
                    img.onerror = resolve; // Continue on error
                });
                loadedImages.push(img);
            }
            setImages(loadedImages);
            setLoaded(true);
        };

        loadImages();
    }, [totalFrames, imageFolderPath]);

    // Handle actual drawing to canvas
    const drawFrame = (frameIndex: number) => {
        if (images.length === 0 || !images[frameIndex]) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Use devicePixelRatio for Retina/4K sharpness
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();

        // Scale the canvas backing store
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;

        // Normalize coordinate system to use CSS pixels
        ctx.scale(dpr, dpr);

        const img = images[frameIndex];

        // Object-fit: contain logic
        const imgRatio = img.width / img.height;
        const canvasRatio = rect.width / rect.height;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            drawHeight = rect.height;
            drawWidth = img.width * (rect.height / img.height);
            offsetX = (rect.width - drawWidth) / 2;
            offsetY = 0;
        } else {
            drawWidth = rect.width;
            drawHeight = img.height * (rect.width / img.width);
            offsetX = 0;
            offsetY = (rect.height - drawHeight) / 2;
        }

        // Clear and draw background
        ctx.clearRect(0, 0, rect.width, rect.height);
        ctx.fillStyle = "#1a1a1a";
        ctx.fillRect(0, 0, rect.width, rect.height);

        // Draw the actual frame
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!loaded) return;
        const frameIndex = Math.min(
            totalFrames - 1,
            Math.max(0, Math.floor(latest * totalFrames))
        );
        drawFrame(frameIndex);
    });

    // Also draw frame 0 once loaded
    useEffect(() => {
        if (loaded) drawFrame(0);
    }, [loaded]);

    return (
        <canvas
            ref={canvasRef}
            className="w-full h-full object-cover absolute inset-0 -z-10"
            style={{ display: "block", width: "100%", height: "100%" }}
        />
    );
};
