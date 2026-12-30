import { useState } from 'react';

const placeholder = '/images/artwork-placeholder.svg';

export function ArtworkImage({ src, alt, className }: { src: string | null; alt: string; className?: string }) {
    const [failedSource, setFailedSource] = useState<string | null>(null);
    const showImage = Boolean(src && src !== failedSource);

    return <img src={showImage ? src! : placeholder} alt={showImage ? alt : 'Sem imagem'}
        className={className} onError={() => { if (src && showImage) setFailedSource(src); }} />;
}
