import NewsLatter from "../../Components/NewsLatter/NewsLatter";

const About = () => {
  return (
    <div className="max-w-7xl px-4 mx-auto py-25 text-primary">
      {/* hero */}
      <div className="text-center mb-20">
        <h2 className="text-2xl md:text-3xl font-semibold">About us</h2>
        <p className="mt-2">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestias
          magni atque rem dicta, incidunt tenetur qui perferendis, porro veniam
          culpa eos sed, veritatis ipsam voluptate suscipit distinctio
          voluptatum rerum accusantium magnam deleniti nam? Ipsa, iusto!
          Blanditiis minus nihil labore aperiam.
        </p>
      </div>

      {/* mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold mb-6">
            Our Mission
          </h2>
          <p className="mb-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos
            asperiores iure dolores similique deleniti possimus minus in
            officiis, nam, vel aspernatur suscipit alias recusandae harum
            mollitia ullam modi. Voluptates animi accusamus sapiente! Autem quo
            ad non aperiam laboriosam, laudantium porro!
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus
            explicabo illo esse vero, laborum rerum eum quia nemo provident
            temporibus porro ad corporis voluptatem corrupti. Repellendus libero
            tenetur at exercitationem quaerat, in ab ipsum dolor ex dignissimos
            rem nisi architecto accusamus, omnis odit quasi facere.
          </p>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1521316730702-829a8e30dfd0"
            alt="mission"
            className="h-96 hover:scale-95 transition-all duration-200 rounded-md object-cover"
          />
        </div>
      </div>

      {/* Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
        <div className="order-2">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6">
            Our Mission
          </h2>
          <p className="mb-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos
            asperiores iure dolores similique deleniti possimus minus in
            officiis, nam, vel aspernatur suscipit alias recusandae harum
            mollitia ullam modi. Voluptates animi accusamus sapiente! Autem quo
            ad non aperiam laboriosam, laudantium porro!
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus
            explicabo illo esse vero, laborum rerum eum quia nemo provident
            temporibus porro ad corporis voluptatem corrupti. Repellendus libero
            tenetur at exercitationem quaerat, in ab ipsum dolor ex dignissimos
            rem nisi architecto accusamus, omnis odit quasi facere.
          </p>
        </div>

        <div>
          <img
            src="https://plus.unsplash.com/premium_photo-1683120730432-b5ea74bd9047"
            alt="mission"
            className="h-96 hover:scale-95 transition-all duration-200 rounded-md object-cover"
          />
        </div>
      </div>

      {/* team */}
      <div className="mb-20">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-center">
          Meet Our Team
        </h2>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="bg-white rounded-md hover:scale-95 duration-200 transition-all p-6 text-center shadow-md space-y-3">
            <img
              src="https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e"
              alt=""
              className="w-32 h-32 border-2 border-secondary rounded-full object-cover object-top mx-auto"
            />
            <div>
              <p className="text-xl font-semibold">Olivia Carter</p>
              <p>CEO</p>
            </div>
          </div>

          <div className="bg-white rounded-md hover:scale-95 duration-200 transition-all p-6 text-center shadow-md space-y-3">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2"
              alt=""
              className="w-32 h-32 border-2 border-secondary rounded-full object-cover object-top mx-auto"
            />
            <div>
              <p className="text-xl font-semibold">Emily Roberts</p>
              <p>HR</p>
            </div>
          </div>

          <div className="bg-white rounded-md hover:scale-95 duration-200 transition-all p-6 text-center shadow-md space-y-3">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
              alt=""
              className="w-32 h-32 border-2 border-secondary rounded-full object-cover object-top mx-auto"
            />
            <div>
              <p className="text-xl font-semibold">Jhon Doe</p>
              <p>COO</p>
            </div>
          </div>

          <div className="bg-white rounded-md hover:scale-95 duration-200 transition-all p-6 text-center shadow-md space-y-3">
            <img
              src="https://plus.unsplash.com/premium_photo-1688572454849-4348982edf7d"
              alt=""
              className="w-32 h-32 border-2 border-secondary rounded-full object-cover object-center mx-auto"
            />
            <div>
              <p className="text-xl font-semibold">Amelia Wilson</p>
              <p>MD</p>
            </div>
          </div>
        </div>
      </div>

      {/* newletter */}
      <NewsLatter></NewsLatter>
    </div>
  );
};

export default About;
