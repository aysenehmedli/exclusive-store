import { HiArrowUp } from "react-icons/hi";

const ScrollToTopButton = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <button
            onClick={scrollToTop}
            className="fixed right-6 bottom-6 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#F5F5F5] text-black hover:bg-[#E5E5E5]"
        >
            <HiArrowUp className="text-[18px]" />
        </button>
    );
};

export default ScrollToTopButton;