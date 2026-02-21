export function CompletePicture () {
  return (
    <section className="flex flex-col gap-6">
      <h1 className=" text-xl md:text-3xl lg:text-4xl text-accent4 font-semibold">
        {"//"} The Complete Picture
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 font-syne">
        <div className="flex flex-col gap-2 border px-3 py-4 bg-accent3/5 rounded-sm">
          <p className="text-text-muted text-sm uppercase">Salt</p>
          <span className="text-green text-sm md:text-lg">
            Random string added to password before hashing. Makes every hash
            unique.
          </span>
        </div>
        <div className="flex flex-col gap-2 border px-3 py-4 bg-accent3/5 rounded-sm">
          <p className="text-text-muted text-sm uppercase">Salt Rounds</p>
          <span className="text-accent4 text-sm md:text-lg">
            How many times the algorithm scrambles itself. 2^rounds iterations.
            Default: 10
          </span>
        </div>
        <div className="flex flex-col gap-2 border px-3 py-4 bg-accent3/5 rounded-sm">
          <p className="text-text-muted text-sm uppercase">Algorithm</p>
          <span className="text-accent5 text-sm md:text-lg">
            One-way scrambler. Input goes in, fixed-length gibberish comes out.
            Cannot reverse.
          </span>
        </div>
        <div className="flex flex-col gap-2 border px-3 py-4 bg-accent3/5 rounded-sm">
          <p className="text-text-muted text-sm uppercase">Final Hash</p>
          <span className="text-accent2 text-sm md:text-lg">
            algo + cost + salt + scrambled password — all in one self-contained
            string.
          </span>
        </div>
      </div>
    </section>
  );
}