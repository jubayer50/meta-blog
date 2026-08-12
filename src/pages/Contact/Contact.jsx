import emailImage from "../../assets/contact-animation.gif";

const ContactPage = () => {
  return (
    <div className="max-w-7xl px-4 mx-auto my-16">
      <h2 className="text-center font-bold text-2xl mb-12">Get In Touch</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="">
          <img src={emailImage} alt="Email gif" className="w-44" />
          <div className="mt-4 space-y-3">
            <p className="font-semibold text-xl">Contact Information</p>
            <p>
              Feel free to reach us out through the form or the contact
              information bellow
            </p>
            <p>
              <strong>Email:</strong> infoexmple@gmail.com
            </p>
            <p>
              <strong>Phone:</strong> +9825487625
            </p>
            <p>
              <strong>Address:</strong> Dhaka, Bangladesh
            </p>
          </div>
        </div>

        <div>
          <form className="p-6 rounded-md shadow-md bg-white space-y-3">
            <div>
              <label htmlFor="" className="font-bold block mb-2">
                Name
              </label>
              <input
                type="text"
                name=""
                placeholder="your name"
                className="w-full rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2"
              />
            </div>

            <div>
              <label htmlFor="" className="font-bold block mb-2">
                Emil
              </label>
              <input
                type="email"
                name=""
                placeholder="your email"
                className="w-full rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2"
              />
            </div>

            <div>
              <label htmlFor="" className="font-bold block mb-2">
                Phone Number
              </label>
              <input
                type="number"
                name=""
                placeholder="your number"
                className="w-full rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2"
              />
            </div>

            <div>
              <label htmlFor="" className="font-bold block mb-2">
                Message
              </label>
              <textarea
                rows={3}
                name=""
                placeholder="your message"
                className="w-full rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2"
              ></textarea>
            </div>

            <div>
              <button
                type="submit"
                className="w-full py-2 rounded-md bg-secondary text-white cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
