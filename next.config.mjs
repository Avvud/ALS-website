/** @type {import('next').NextConfig} */
export default { devIndicators: false, images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] }, turbopack: { root: import.meta.dirname } };
