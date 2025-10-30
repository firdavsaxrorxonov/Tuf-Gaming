import { Transition } from "@headlessui/react";
// import currencies from "../assets/data.json";
import close from "../assets/xmark.svg";
import arrow from "../assets/arrow.svg";
function Select() {
    const [open, setOpen] = useState(false);
    const [current, setCurrent] = useState(currencies[0]);
    const searchRef = useRef();

    function handleToggle() {
        setOpen(!open);
    }

    useEffect(() => {
        if (open) {
            searchRef.current.focus();
        }
    }, [open]);

    function handleSelect(currency) {
        setCurrent(currency);
        setOpen(false);
    }

    return (
        <div className="relative">
            <div>
                <div
                    onClick={handleToggle}
                    className="px-2 py-3 border min-h-14 border-gray-300 max-w-[350px] rounded-md cursor-pointer hover:bg-gray-100 transition duration-200"
                >
                    {!open && (
                        <div className="pr-8 flex flex-col flex-start">
                            <label className="text-gray-300 text-sm">From</label>
                            <div className="flex items-center justify-between -mt-1.5">
                                <div className="flex items-center gap-2">
                                    <img
                                        className="w-4 h-4 rounded-3xl"
                                        src={current?.Flag}
                                        alt=""
                                    />
                                    <p>
                                        {current.Code} -{" "}
                                        <span className="text-gray-600">{current.Currency}</span>
                                    </p>
                                </div>
                                <img src={arrow} className="w-3" alt="" />
                            </div>
                        </div>
                    )}

                    {open && (
                        <div className="flex items-center justify-between pr-8 gap-3">
                            <input
                                ref={searchRef}
                                className="outline-0 w-full"
                                type="text"
                                placeholder="Type to search..."
                            />
                            <img src={close} className="w-2.5" alt="" />
                        </div>
                    )}
                </div>
            </div>

            {/* Transition qismi */}
            <Transition
                show={open}
                enter="transition ease-out duration-300"
                enterFrom="opacity-0 transform scale-95"
                enterTo="opacity-100 transform scale-100"
                leave="transition ease-in duration-200"
                leaveFrom="opacity-100 transform scale-100"
                leaveTo="opacity-0 transform scale-95"
            >
                <ul className="absolute bg-white shadow-sm rounded-sm max-h-60 overflow-y-auto max-w-[350px] mt-2">
                    {currencies.length > 0 &&
                        currencies.map((currency, index) => {
                            return (
                                <li
                                    onClick={() => {
                                        handleSelect(currency);
                                    }}
                                    key={index}
                                    className="flex gap-3 items-center cursor-pointer hover:bg-gray-200 p-1"
                                >
                                    <img src={currency.Flag} alt="" className="w-4" />
                                    <span>
                                        {currency.Code} {currency.Currency}
                                    </span>
                                </li>
                            );
                        })}
                </ul>
            </Transition>

            <h3>hello</h3>
        </div>
    );
}

export default Select;
