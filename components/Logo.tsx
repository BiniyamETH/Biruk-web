export function Logo() {
  return (
    <picture>
      <source srcSet="/images/logo-128.webp" type="image/webp" />
      <img src="/images/logo-128.png" alt="Velora Software" width={128} height={128} />
    </picture>
  );
}
