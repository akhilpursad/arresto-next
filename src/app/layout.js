import "./globals.css";

export const metadata = {
  title: "Arresto Web Design | Premium Digital Experiences",
  description: "Arresto Web Design creates stunning, high-performance websites for forward-thinking brands. Elevate your digital presence today.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <script src="https://cdnjs.cloudflare.com/ajax/libs/vanilla-tilt/1.8.0/vanilla-tilt.min.js" async></script>
      </head>
      <body className="dark-mode">
        <canvas id="starfield"></canvas>
        <div className="dot-grid"></div>
        <div className="noise-overlay"></div>
        <div id="scroll-progress"></div>
        <div className="cursor-blob"></div>
        <div className="nebula-glow nebula-cyan"></div>
        <div className="nebula-glow nebula-magenta"></div>
        <div className="nebula-glow nebula-purple"></div>
        
        {children}
      </body>
    </html>
  );
}
