// Country flag from flag-icons (MIT licence), served from /public/flags.
export default function Flag({ cc, size = 20 }: { cc: string; size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="flag" src={`/flags/4x3/${cc}.svg`} alt="" width={Math.round(size * 4 / 3)} height={size} loading="lazy" />
  );
}
