import Link from "next/link";

const products = [
  { icon: "🍅", name: "Ripe tomatoes", description: "Sunny Acres Farm" },
  { icon: "🥕", name: "Fresh carrots", description: "Green Valley" },
  { icon: "🥬", name: "Garden greens", description: "Meadowbrook Farm" }
];

const Home = () => {
  return (
    <main className="min-h-screen bg-[#f7f6ef] text-[#21372b]">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="#" className="text-2xl font-bold tracking-tight">
          goodground<span className="text-[#72934a]">.</span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          <a href="#produce" className="hover:text-[#72934a]">Shop produce</a>
          <a href="#how-it-works" className="hover:text-[#72934a]">How it works</a>
          <a href="#growers" className="hover:text-[#72934a]">For growers</a>
        </nav>

        <a
          href="#produce"
          className="rounded-full bg-[#294d35] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1d3b28]"
        >
          Explore the market
        </a>

        <Link href="/login" className="ml-4 rounded-full border border-[#cbd3c4] px-5 py-3 text-sm font-semibold hover:bg-white">
          Login
        </Link>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="mb-5 inline-flex rounded-full bg-[#e6ecd9] px-4 py-2 text-sm font-medium text-[#45633b]">
            Fresh from local farms
          </p>
          <h1 className="max-w-xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
            Good food starts with good ground.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-[#647267]">
            Discover seasonal produce from the farmers who grow it. Local,
            fresh, and brought a little closer to home.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#produce"
              className="rounded-full bg-[#294d35] px-7 py-4 font-semibold text-white hover:bg-[#1d3b28]"
            >
              Find your favorites
            </a>
            <a
              href="#how-it-works"
              className="rounded-full border border-[#cbd3c4] px-7 py-4 font-semibold hover:bg-white"
            >
              How it works
            </a>
          </div>
          <p className="mt-8 text-sm text-[#647267]">
            Better for your table. Better for local farms.
          </p>
        </div>

        <div
          aria-label="A preview of this week's farm produce"
          className="rounded-[2rem] bg-[#dfe8d2] p-6 md:p-10"
        >
          <div className="rounded-3xl bg-[#f7f6ef] p-6 shadow-sm md:p-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#72934a]">
              In season now
            </p>
            <h2 className="mt-2 text-3xl font-semibold">This week’s harvest</h2>

            <div className="mt-6 space-y-3">
              {products.map((product) => (
                <div
                  key={product.name}
                  className="flex items-center gap-4 rounded-2xl bg-white p-4"
                >
                  <span aria-hidden="true" className="text-3xl">
                    {product.icon}
                  </span>
                  <div>
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-sm text-[#788278]">{product.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#produce"
              className="mt-5 block rounded-full bg-[#e6ecd9] px-5 py-3 text-center font-semibold text-[#294d35] hover:bg-[#d8e2c9]"
            >
              See what’s growing →
            </a>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-white px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#72934a]">
            From farm to you
          </p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
            A simpler way to shop local.
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <article>
              <p className="text-2xl">01</p>
              <h3 className="mt-3 text-xl font-semibold">Explore local farms</h3>
              <p className="mt-2 leading-7 text-[#647267]">
                Find growers and seasonal products in your area.
              </p>
            </article>
            <article>
              <p className="text-2xl">02</p>
              <h3 className="mt-3 text-xl font-semibold">Choose what’s fresh</h3>
              <p className="mt-2 leading-7 text-[#647267]">
                Browse the harvest and pick what you’d love to bring home.
              </p>
            </article>
            <article id="growers">
              <p className="text-2xl">03</p>
              <h3 className="mt-3 text-xl font-semibold">Support your growers</h3>
              <p className="mt-2 leading-7 text-[#647267]">
                Make local food part of your everyday routine.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="produce" className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-3xl bg-[#294d35] p-8 text-white md:flex md:items-center md:justify-between md:p-12">
          <div>
            <h2 className="text-3xl font-semibold">Let’s make local the easy choice.</h2>
            <p className="mt-3 text-[#dce6d7]">
              Your next favorite farm is just around the corner.
            </p>
          </div>
          <a
            href="#"
            className="mt-6 inline-block rounded-full bg-white px-6 py-3 font-semibold text-[#294d35] hover:bg-[#e6ecd9] md:mt-0"
          >
            Explore the market
          </a>
        </div>
      </section>

      <footer className="mx-auto max-w-7xl px-6 py-8 text-sm text-[#647267]">
        © {new Date().getFullYear()} goodground. Grown close to home.
      </footer>
    </main>
  );
};

export default Home;