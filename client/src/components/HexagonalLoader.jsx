const HexagonPulseLoader = ({ size = 80, className = "" }) => {
  // Calculate hexagon dimensions
  const hexSize = size / 6;
  const centerX = size / 2;
  const centerY = size / 2;

  // Hexagon positions in a flower pattern
  const hexagons = [
    { x: centerX, y: centerY - hexSize * 1.5, delay: "0s" }, // Top
    { x: centerX + hexSize * 1.3, y: centerY - hexSize * 0.75, delay: "0.25s" }, // Top Right
    { x: centerX + hexSize * 1.3, y: centerY + hexSize * 0.75, delay: "0.5s" }, // Bottom Right
    { x: centerX, y: centerY + hexSize * 1.5, delay: "0.75s" }, // Bottom
    { x: centerX - hexSize * 1.3, y: centerY + hexSize * 0.75, delay: "1s" }, // Bottom Left
    { x: centerX - hexSize * 1.3, y: centerY - hexSize * 0.75, delay: "1.25s" }, // Top Left
    // { x: centerX, y: centerY, delay: "0.6s" }, // Center (darker)
  ];

  // Create hexagon path
  const createHexagonPath = (centerX, centerY, size) => {
    const points = [];
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i;
      const x = centerX + size * Math.cos(angle);
      const y = centerY + size * Math.sin(angle);
      points.push(`${x},${y}`);
    }
    return `M ${points.join(" L ")} Z`;
  };

  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <style>
          {`
            @keyframes hexPulse {
              0%, 100% { 
                opacity: 0.3;
                // transform: scale(0.8);
              }
              50% { 
                opacity: 1;
                transform: scale(1);
              }
            }
            .hex-animate {
              animation: hexPulse 1.25s ease-in-out infinite;
            }
          `}
        </style>

        {hexagons.map((hex, index) => (
          <path
            key={index}
            d={createHexagonPath(hex.x, hex.y, hexSize * 0.8)}
            fill={index === 6 ? "#8B4513" : "#FF8C42"}
            className="hex-animate"
            style={{
              animationDelay: hex.delay,
              transformOrigin: `${hex.x}px ${hex.y}px`,
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export default HexagonPulseLoader;
