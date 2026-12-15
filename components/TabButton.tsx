import type { MouseEventHandler, ReactNode } from "react";

type TabButtonProps = {
  active: boolean;
  selectTab: MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
};

const TabButton = ({ active, selectTab, children }: TabButtonProps) => {
    const buttonClass = active
        ? "text-gray-100 border-b border-purple-500"
        : "text-gray-400";
    return (
        <button onClick={selectTab}>
            <p className={`mr-5 font-semibold hover:text-gray-100 ${buttonClass}`}>{children}</p>
        </button>
    );
};
export default TabButton;