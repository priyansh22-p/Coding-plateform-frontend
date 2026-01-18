import { useState } from "react";
import { Maximize2 } from "lucide-react";

const Editorial = ({ youtubeId }) => {
  const [isHovering, setIsHovering] = useState(false);

  if (!youtubeId) return null;

  return (
    <div
      className="relative w-full max-w-3xl mx-auto rounded-xl overflow-hidden shadow-2xl bg-black"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* YouTube Video */}
      <div className="relative w-full aspect-video">
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`}
          title="Solution Video"
          className="absolute inset-0 w-full h-full rounded-xl"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      {/* Optional Overlay (UI only, no controls) */}
      {isHovering && (
        <div className="absolute top-3 right-3 bg-black/60 p-2 rounded-lg">
          <Maximize2 className="w-5 h-5 text-white" />
        </div>
      )}
    </div>
  );
};

export default Editorial;
