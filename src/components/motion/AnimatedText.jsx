"use client";
import { motion } from "framer-motion";
export default function AnimatedText({ children, className = "", delay = 0 }) { return <motion.span className={`inline-block ${className}`} initial={{ opacity: 0, y: "70%" }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .7, delay, ease: [0.16, 1, .3, 1] }}>{children}</motion.span>; }
