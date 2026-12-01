"use client";
import React, { useRef, useEffect, useCallback } from "react";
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
    const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
    const currentFrameRef = useRef(0);

    const drawFrame = useCallback((frameIndex: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const rect = canvas.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Fall back to the nearest loaded frame while remaining frames stream in
        let img = imagesRef.current[frameIndex];
        if (!img) {
            for (let offset = 1; offset < imagesRef.current.length; offset++) {
                const prev = frameIndex - offset >= 0 ? imagesRef.current[frameIndex - offset] : null;
                if (prev) {
                    img = prev;
                    break;
                }
                const next = frameIndex + offset < imagesRef.current.length ? imagesRef.current[frameIndex + offset] : null;
                if (next) {
                    img = next;
                    break;
                }
            }
        }

        if (!img || !img.complete || img.naturalWidth === 0 || img.naturalHeight === 0) return;

        // Use devicePixelRatio for Retina/4K sharpness
        const dpr = window.devicePixelRatio || 1;
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Object-fit: contain logic
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const canvasRatio = rect.width / rect.height;

        let drawWidth: number, drawHeight: number, offsetX: number, offsetY: number;

        if (canvasRatio > imgRatio) {
            drawHeight = rect.height;
            drawWidth = img.naturalWidth * (rect.height / img.naturalHeight);
            offsetX = (rect.width - drawWidth) / 2;
            offsetY = 0;
        } else {
            drawWidth = rect.width;
            drawHeight = img.naturalHeight * (rect.width / img.naturalWidth);
            offsetX = 0;
            offsetY = (rect.height - drawHeight) / 2;
        }

        ctx.clearRect(0, 0, rect.width, rect.height);
        ctx.fillStyle = "#1a1a1a";
        ctx.fillRect(0, 0, rect.width, rect.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }, []);

    // Load frame 1 immediately, then preload remaining frames in parallel batches
    useEffect(() => {
        let cancelled = false;
        imagesRef.current = new Array(totalFrames).fill(null);

        const loadFrame = (index: number) =>
            new Promise<void>((resolve) => {
                const img = new Image();
                img.onload = () => {
                    if (!cancelled) {
                        imagesRef.current[index] = img;
                        if (index === currentFrameRef.current || index === 0) {
                            drawFrame(currentFrameRef.current);
                        }
                    }
                    resolve();
                };
                img.onerror = () => resolve();
                img.src = `${imageFolderPath}/${index + 1}.jpg`;
            });

        const loadAll = async () => {
            await loadFrame(0);
            const batchSize = 12;
            for (let start = 1; start < totalFrames; start += batchSize) {
                if (cancelled) return;
                const end = Math.min(totalFrames, start + batchSize);
                const batch: Promise<void>[] = [];
                for (let i = start; i < end; i++) {
                    batch.push(loadFrame(i));
                }
                await Promise.all(batch);
            }
        };

        loadAll();

        return () => {
            cancelled = true;
        };
    }, [totalFrames, imageFolderPath, drawFrame]);

    useEffect(() => {
        const handleResize = () => drawFrame(currentFrameRef.current);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [drawFrame]);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const frameIndex = Math.min(
            totalFrames - 1,
            Math.max(0, Math.floor(latest * totalFrames))
        );
        currentFrameRef.current = frameIndex;
        drawFrame(frameIndex);
    });

    return (
        <canvas
            ref={canvasRef}
            className="w-full h-full object-cover absolute inset-0 z-0"
            style={{ display: "block", width: "100%", height: "100%" }}
        />
    );
};
