import Image from "next/image";

export function ScreenshotFrame({ label, src }: { label: string; src: string }) {
    return (
        <figure>
            <div className="relative aspect-[16/10] overflow-hidden border border-canopux-line bg-canopux-graphite">
                {src ? (
                    <Image
                        src={src}
                        alt={`Vidyorbit ${label}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top"
                    />
                ) : (
                    <p className="eyebrow absolute inset-0 flex items-center justify-center px-4 text-center">
                        Screenshot: {label}
                    </p>
                )}
            </div>
            <figcaption className="eyebrow mt-3">{label}</figcaption>
        </figure>
    );
}