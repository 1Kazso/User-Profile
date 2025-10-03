
function App() {

  return (
    <div className="flex justify-center items-center h-screen w-screen">
      <div className="w-lg flex flex-col">
        <div className=" flex justify-between bg-sky-200 mb-4 rounded-r-full">
          <div className="p-4">
            <h1 className="text-4xl text-white">Name</h1>
            <h1 className="text-xl text-white">Title</h1>
            <h1 className="text-xl text-white">Email</h1>
            <h1 className="text-xl text-white">Phone Number</h1>
          </div>        {/* col 1 */}
          <div className="">
            <img className="rounded-full hover:animate-spin delay-100 duration-200" src="killua.webp" alt="" />
          </div>        {/* col 2 */}
        </div>      {/* first row */}
        <div className="flex bg-sky-200 justify-around p-4">
        <i className="fa-brands fa-facebook text-4xl hover:bg-blue-500 rounded-md cursor-pointer hover:animate-bounce delay-100 duration-75"></i>
        <i className="fa-brands fa-twitter text-4xl hover:bg-cyan-400 rounded-md cursor-pointer hover:animate-bounce delay-100 duration-75"></i>
        <i className="fa-brands fa-instagram text-4xl hover:bg-fuchsia-500 rounded-md cursor-pointer hover:animate-bounce delay-100 duration-75"></i>
        <i className="fa-brands fa-whatsapp text-4xl hover:bg-green-500 rounded-md cursor-pointer hover:animate-bounce delay-100 duration-75"></i>
        <i className="fa-brands fa-reddit text-4xl hover:bg-orange-500 rounded-md cursor-pointer hover:animate-bounce delay-100 duration-75"></i>
        </div> {/* sec row */}
      </div>
    </div>
  )
}

export default App
