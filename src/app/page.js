import Navbar from "./Navbar";
import Greeting from "./Greeting";

export default function Home() {
  return (
    <div>
      <Navbar />
      <div className="p-5 text-center">
        <h1 className="text-2xl font-bold">Home Page</h1>
        <Greeting name="Student" />
      </div>
    </div>
  );
}
