export function BackgroundEffects() {
  return (
    <>
      {/* Gradient de fond principal - plus sophistiqué avec des tons bleus profonds */}
      <div 
        className="fixed inset-0 -z-10"
        style={{
          background: 'linear-gradient(135deg, #F5F7FF 0%, #EDF2FC 35%, #E2E8F9 65%, #D9E1F7 100%)',
        }}
      />
      
      {/* Texture de grain améliorée - plus visible mais subtile */}
      <div 
        className="fixed inset-0 -z-10 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='3' numOctaves='5' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Vignette professionnelle - effet de cadrage */}
      <div 
        className="fixed inset-0 -z-10"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, transparent 60%, rgba(0,0,30,0.04) 100%)',
        }}
      />

      {/* Forme glassmorphism premium - Grande bulle en haut à droite */}
      <div 
        className="fixed -top-40 -right-40 w-[700px] h-[700px] -z-10"
        style={{
          background: 'linear-gradient(135deg, rgba(32, 69, 162, 0.08), rgba(100, 115, 231, 0.14))',
          borderRadius: '50%',
          filter: 'blur(50px)',
          opacity: 0.7,
        }}
      />

      {/* Forme glassmorphism premium - Bulle moyenne à droite */}
      <div 
        className="fixed top-1/3 -right-20 w-[500px] h-[500px] -z-10"
        style={{
          background: 'linear-gradient(180deg, rgba(23, 92, 230, 0.11), rgba(90, 140, 250, 0.15))',
          borderRadius: '50%',
          filter: 'blur(40px)',
          opacity: 0.6,
        }}
      />

      {/* Forme glassmorphism premium - Accent en bas à gauche */}
      <div 
        className="fixed bottom-20 left-1/4 w-[400px] h-[400px] -z-10"
        style={{
          background: 'linear-gradient(225deg, rgba(37, 99, 235, 0.09), rgba(79, 70, 229, 0.13))',
          borderRadius: '50%',
          filter: 'blur(35px)',
          opacity: 0.5,
        }}
      />

      {/* Motif géométrique professionnel */}
      <svg 
        className="fixed inset-0 -z-10 w-full h-full opacity-[0.05]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#2563EB" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        {/* Lignes diagonales subtiles - design professionnel */}
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="#2563EB" strokeWidth="0.7" strokeOpacity="0.15" />
        <line x1="25%" y1="0" x2="100%" y2="75%" stroke="#2563EB" strokeWidth="0.7" strokeOpacity="0.12" />
        <line x1="0" y1="25%" x2="75%" y2="100%" stroke="#2563EB" strokeWidth="0.7" strokeOpacity="0.12" />
      </svg>

      {/* Rectangle décoratif premium en bas à droite */}
      <div 
        className="fixed bottom-0 right-0 w-[600px] h-[400px] -z-10"
        style={{
          background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.04), rgba(79, 70, 229, 0.07))',
          borderRadius: '150px 0 0 0',
          boxShadow: 'inset 0 3px 25px rgba(37, 99, 235, 0.1)',
        }}
      />
      
      {/* Élément décoratif premium supplémentaire - coin supérieur gauche */}
      <div 
        className="fixed top-0 left-0 w-[400px] h-[400px] -z-10"
        style={{
          background: 'linear-gradient(315deg, rgba(37, 99, 235, 0.03), rgba(79, 70, 229, 0.05))',
          borderRadius: '0 0 150px 0',
          boxShadow: 'inset 0 3px 25px rgba(37, 99, 235, 0.08)',
        }}
      />
    </>
  );
}
