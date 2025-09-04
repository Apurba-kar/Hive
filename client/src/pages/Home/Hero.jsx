import styles from "./hero.module.css";

function Hero() {
  return (
    <div className="flex-1 relative overflow-hidden  heroSection">
      <div
        className={`${styles.backgroundColorDiv}  h-full w-full absolute top-0 left-0`}
      ></div>
      <div
        className={`${styles.orangeDiv} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`}
      ></div>
      <div
        className={`${styles.imageDiv} absolute h-full w-full top-0 left-0`}
      />
      <div
        className={`${styles.overlay} h-full w-full z-10 absolute top-0 left-0`}
      ></div>
    </div>
  );
}

export default Hero;
