import {buttonVariants} from "@/components/ui/button";

const Home = () => {
    return (
        <div className="flex justify-center items-center h-screen">
            <button className={buttonVariants({"variant": "default"})}>Click Me</button>
        </div>
    )
}
export default Home
