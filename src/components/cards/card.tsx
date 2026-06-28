'use client';
import React from "react";

type props = {
    children: React.ReactNode;
    title: string;
}

export default function Card({ children, title }: props) {
    return (
        <div className="border border-slate-700/50 bg-slate-900/80 rounded-2xl shadow-sm">
            <h3 className="text-xl px-6 py-3 font-bold tracking-tight text-white mb-1">{title}</h3>
            <div className="flex items-center justify-center px-8 pb-8">{children}</div>
        </div>
    )
}