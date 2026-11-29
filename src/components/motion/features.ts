// Fitur animasi motion ringan (domAnimation) yang dimuat terpisah lewat
// LazyMotion. Jauh lebih kecil dibanding domMax karena transisi tab/filter
// kini menggunakan GPU CSS/opacity tanpa layout projection yang berat.
import { domAnimation } from "motion/react";

export default domAnimation;
