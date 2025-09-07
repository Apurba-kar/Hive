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
      <div
        className={`${""} absolute top-1/2 left-1/2 w-full flex justify-center -translate-x-1/2 -translate-y-1/2 bg-black/10 text-white/80 text-[102px] text-center`}
      >
        <div
          className="bg-gradient-to-r from-transparent via-black/60 to-transparent"
          style={{
            lineHeight: "0.8",
            boxShadow: "0 0 32px 16px rgba(0,0,0,0.6)",
          }}
        >
          <span className="text-orange-500/80">One search</span> across every{" "}
          <br />
          tool your team uses
        </div>
      </div>
    </div>
  );
}

export default Hero;
