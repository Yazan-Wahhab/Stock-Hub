import { useEffect, useRef, useState } from "react";
import styles from "./Companies.module.css";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import photo from "../photo/00015LightWallpaper.jpg";

import {
    Camera,
    Search,
    ShoppingBasket,
    ShoppingCart,
    TrendingUp,
    Building,
    Briefcase,
    Clock3,
    MessageCircle,
} from "lucide-react";
import AOS from "aos";

const Companies = () => {
    const role = localStorage.getItem("role");
    const navigate = useNavigate();
    const [isSure, setIsSure] = useState(false);
    const [filteredCom, setFilteredCom] = useState([]);
    const [searchKeyword, setSearchKeyword] = useState("");
    const [com, setCom] = useState([]);
    const [isOpenAdd, setIsOpenAdd] = useState(false);
    const [loading, setLoading] = useState(false);
    const [selectedCompany, setSelectedCompany] = useState(null);
    const [idEdit, setIdEdit] = useState();
    const [isOpen, setIsOpen] = useState(false);
    const [idDelete, setIdDelete] = useState();
    const [stockList, setStockList] = useState();
    const refName = useRef();
    const refIndustrey = useRef();
    const refAbout = useRef();
    const refCaption = useRef();
    const refTotal = useRef();
    const refNameAdd = useRef();
    const refIndustreyAdd = useRef();
    const refAboutAdd = useRef();
    const refCaptionAdd = useRef();
    const refImg1 = useRef();
    const refImg2 = useRef();
    const refImg3 = useRef();
    const refImg4 = useRef();

    console.log(role);

    const fetchCompanies = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(
                `http://stockhub.runasp.net/api/company/full/all`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );
            const data = await res.json();
            setCom(data);
            setFilteredCom(data);
        } catch (err) {
            console.log("Error loading stocks:", err);
        }
    };

    // const fetchStocks = async () => {
    //     try {
    //         const token = localStorage.getItem("token");
    //         const res = await fetch(`http://192.168.1.113:5000/api/stock`, {
    //             headers: { Authorization: `Bearer ${token}` },
    //         });
    //         const data = await res.json();
    //         setStockList(data);
    //     } catch (err) {
    //         console.log("Error loading stocks:", err);
    //     }
    // };
    useEffect(() => {
        fetchCompanies();
        // fetchStocks();
    }, []);
    useEffect(() => {
        AOS.refresh();
    }, [filteredCom]);

    useEffect(() => {
        if (searchKeyword === "") {
            setFilteredCom(com);
        } else {
            const filtered = com.filter(
                (company) =>
                    company.company_Name
                        .toLowerCase()
                        .includes(searchKeyword.toLowerCase()) ||
                    company.industry
                        .toLowerCase()
                        .includes(searchKeyword.toLowerCase())
            );
            setFilteredCom(filtered);
        }
    }, [searchKeyword, com]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData();
        formData.append(
            "Company_Name",
            refName.current.value || selectedCompany.company_Name
        );

        formData.append(
            "Industry",
            refIndustrey.current.value || selectedCompany.industry
        );

        if (refImg3.current.files[0]) {
            formData.append("Image1", refImg3.current.files[0]);
        }
        if (refImg4.current.files[0]) {
            formData.append("Image2", refImg4.current.files[0]);
        }

        try {
            const token = localStorage.getItem("token");
            await fetch(`http://stockhub.runasp.net/api/company/${idEdit}`, {
                method: "PUT",
                headers: {
                    // "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });
            setLoading(false);
            setIsOpen(false);
            fetchCompanies();
        } catch (error) {
            console.log("failed", error);
            toast.error("Edit failed");
            setLoading(false);
        }
    };

    const Delete = async () => {
    try {
        const token = localStorage.getItem("token");

        await fetch(
            `http://stockhub.runasp.net/api/company/${idDelete}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        toast.success("Company deleted successfully");
        fetchCompanies();
        setIdDelete(null);
    } catch (err) {
        console.log(err);
        toast.error("Delete failed");
    }
};

    
    const AddCompany = async (e) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData();
        formData.append("Company_Name", refNameAdd.current.value);
        formData.append("Industry", refIndustreyAdd.current.value);
        formData.append("About", refAboutAdd.current.value);
        formData.append("Caption", refCaptionAdd.current.value);
        formData.append("Image1", refImg1.current.files[0]);
        formData.append("Image2", refImg2.current.files[0]);

        try {
            const token = localStorage.getItem("token");
            await fetch(`http://stockhub.runasp.net/api/company`, {
                method: "POST",
                headers: {
                    // "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });
            setLoading(false);
            setIsOpenAdd(false);
            fetchCompanies();
        } catch (error) {
            console.log("failed", error);
            toast.error("Add failed");
            setLoading(false);
        }
    };

    return (
        <div
            className={styles.mainCompanies}
            style={{ backgroundColor: "#F1F8FB" }}
        >
            {/* Edit Company Modal */}
            {isSure && (
                <div className={styles.fatherSure}>
                    <div>
                        <p>Are you sure about deleting this company?</p>
                        <div className={styles.fatherBtnSure}>
                            <p
                                onClick={async () => {
                                    await Delete();
                                    setIsSure(false);
                                }}
                            >
                                Delete
                            </p>
                            <p onClick={() => setIsSure(false)}>Cancel</p>
                        </div>
                    </div>
                </div>
            )}

            {isOpen && selectedCompany && (
                <div className={styles.mainEdit}>
                    <div className={styles.sonEdit}>
                        <button
                            className={styles.cancelEdit}
                            onClick={() => setIsOpen(false)}
                        >
                            &times;
                        </button>
                        <div className={styles.fatherInputsEdit}>
                            <label>Company Name:</label>
                            <input
                                ref={refName}
                                defaultValue={selectedCompany?.company_Name}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="Add Company Name"
                            />
                            <label>Indusrty:</label>
                            <input
                                ref={refIndustrey}
                                defaultValue={selectedCompany?.industry}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="Add Industry"
                            />
                            <label>About:</label>
                            <input
                                ref={refAbout}
                                defaultValue={selectedCompany?.about}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="Add About"
                            />
                            <label>Caption:</label>
                            <input
                                ref={refCaption}
                                defaultValue={selectedCompany?.caption}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="Add Caption"
                            />
                            <input
                                ref={refImg3}
                                // defaultValue={selectedCompany?.totalStocks}
                                className={styles.inputsEdit}
                                type="file"
                                placeholder="Photo"
                            />
                            <input
                                ref={refImg4}
                                // defaultValue={selectedCompany?.totalStocks}
                                className={styles.inputsEdit}
                                type="file"
                                placeholder="Photo"
                            />
                            <button
                                className={styles.btnSubmitEdit}
                                onClick={handleSubmit}
                            >
                                Submit
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {/* Add Company Modal */}
            {isOpenAdd && (
                <div className={styles.mainEdit}>
                    <div className={styles.sonEdit}>
                        <button
                            className={styles.cancelEdit}
                            onClick={() => setIsOpenAdd(false)}
                        >
                            &times;
                        </button>
                        <div className={styles.fatherInputsEdit}>
                            <label>Company Name:</label>
                            <input
                                ref={refNameAdd}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="Add Company Name"
                            />
                            <label>Industry:</label>
                            <input
                                ref={refIndustreyAdd}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="Add Industry"
                            />
                            <label>About:</label>
                            <input
                                ref={refAboutAdd}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="Add About"
                            />
                            <label>Caption</label>
                            <input
                                ref={refCaptionAdd}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="Add Caption"
                            />
                            <input
                                ref={refImg1}
                                className={styles.inputsEdit}
                                type="file"
                                placeholder="first photo"
                            />
                            <input
                                ref={refImg2}
                                className={styles.inputsEdit}
                                type="file"
                                placeholder="second photo"
                            />
                            <button
                                className={styles.btnSubmitEdit}
                                onClick={AddCompany}
                            >
                                Submit
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {/* Header */}
            <div className={styles.headNav}>
                <h2
                    className={styles.nameNav}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "15px",
                    }}
                >
                    <span>
                        <TrendingUp size={40} color="white" />
                    </span>
                    Stock Hub
                </h2>
                <ul>
                    <li
                        onClick={() => {
                            navigate("/home", {
                                state: { role: role },
                            });
                        }}
                        // style={{
                        //     backgroundColor: "#009689",
                        // }}
                    >
                        Home
                    </li>
                    <li
                        onClick={() => {
                            navigate("/stocks", {
                                state: { role: role },
                            });
                        }}
                    >
                        Stocks
                    </li>
                    <li
                        onClick={() => {
                            navigate("/companies", {
                                state: { role: role },
                            });
                        }}
                    >
                        Companies
                    </li>
                    <li
                        onClick={() => {
                            navigate("/portfolio", {
                                state: { role: role },
                            });
                        }}
                    >
                        Portfolio
                    </li>
                    <li
                        onClick={() => {
                            navigate("/price", {
                                state: { role: role },
                            });
                        }}
                    >
                        Price History
                    </li>
                    <li
                        onClick={() => {
                            navigate("/comments", {
                                state: { role: role },
                            });
                        }}
                    >
                        Comments
                    </li>
                    <li
                        onClick={() => {
                            navigate("/StocksCart");
                        }}
                    >
                        <ShoppingCart size={25} />
                    </li>
                    <li className={styles.logoutBtn}>
                        {(role == 1 || role == 2) && (
                            <button
                                onClick={() => {
                                    localStorage.removeItem("token");
                                    localStorage.removeItem("role");
                                    localStorage.removeItem("username");
                                    navigate("/signin");
                                }}
                            >
                                Logout
                            </button>
                        )}
                        {role == "0" && (
                            <button
                                onClick={() => {
                                    navigate("/signin");
                                }}
                            >
                                Signin
                            </button>
                        )}
                    </li>
                </ul>
            </div>
            <div className={styles.bodyCompanies}>
                <div className={styles.welcomeCompanies}>
                    <h1>Available Stocks 📊</h1>
                    <p>Browse and buy stocks from various companies</p>
                </div>
                {/* Search */}
                <div className={styles.searchCompanies}>
                    <input
                        type="text"
                        placeholder="Search Companies"
                        value={searchKeyword}
                        onChange={(e) => setSearchKeyword(e.target.value)}
                    />
                    <button
                        className={styles.addCompaniesBtn}
                        onClick={() => {
                            setIsOpenAdd(true);
                        }}
                    >
                        Add Companies
                    </button>
                </div>

                {/* Companies List */}
                <div className={styles.companiesName}>
                    {filteredCom.map((ele, index) => (
                        <div key={index} className={styles.divCompanies}>
                            <div className={styles.companyOne}>
                                <p
                                    style={{
                                        position: "absolute",
                                        transform: "translate(15px, 15px)",
                                        background:
                                            "linear-gradient(to right, #009787, #009968)",

                                        height: "20px",
                                        padding: "10px 20px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        borderRadius: "166px",
                                    }}
                                >
                                    {ele.stocks?.[0]?.symbole || "No Symbol"}
                                </p>
                                <div
                                    className={styles.imgWrapper}
                                    onClick={() =>
                                        navigate("/ViewPage", {
                                            state: ele,
                                        })
                                    }
                                >
                                    <img
                                        style={{
                                            borderTopRightRadius: "12px",
                                            borderTopLeftRadius: "12px",
                                        }}
                                        src={
                                            ele.image1Url
                                                ? `http://stockhub.runasp.net${ele.image1Url}`
                                                : photo
                                        }
                                        alt="There is no picture"
                                    />
                                </div>
                            </div>
                            <div className={styles.companyTwo}>
                                <div className={styles.nameInsideCompany}>
                                    <div className={styles.companyIcon}>
                                        <h3>{ele.company_Name}</h3>
                                        <Building size={30} />
                                    </div>
                                    <div className={styles.industryCompany}>
                                        {ele.industry}
                                    </div>
                                </div>
                                <div className={styles.captionCompany}>
                                    <div
                                        style={{
                                            color: "grey",
                                            fontWeight: "500",
                                        }}
                                    >
                                        Leading technology company in designing
                                        and manufacturing electronic devices and
                                        software
                                    </div>
                                    <hr />
                                </div>
                                <div className={styles.footerCompany}>
                                    <div className={styles.firstFooterCompany}>
                                        <p>Current Price</p>
                                        <p
                                            style={{
                                                color: "green",
                                                fontSize: "17px",
                                                fontWeight: "bold",
                                            }}
                                        >
                                            $
                                            {ele.stocks?.[0]?.purchase_Price ||
                                                "No Price"}
                                        </p>
                                    </div>
                                    <div className={styles.secondFooterCompany}>
                                        <p>Market Cap</p>
                                        <p
                                            style={{
                                                color: "green",
                                                fontSize: "17px",
                                                fontWeight: "bold",
                                            }}
                                        >
                                            $
                                            {ele.stocks?.[0]?.marketCub ||
                                                "No Price"}
                                        </p>
                                    </div>
                                </div>
                                <div className={styles.divCompaniesBtns}>
                                    {(role == "1" || role == "0") && (
                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "center",
                                                alignItems: "center",
                                            }}
                                            className={styles.fatherViewEdit}
                                        >
                                            <button
                                                style={{
                                                    width: "350px",
                                                }}
                                                onClick={() =>
                                                    navigate("/ViewPage", {
                                                        state: ele,
                                                    })
                                                }
                                            >
                                                View Details <TrendingUp />
                                            </button>
                                        </div>
                                    )}
                                    {role == "2" && (
                                        <div className={styles.fatherViewEdit}>
                                            <button
                                                className={styles.viewEdit}
                                                style={{}}
                                                onClick={() =>
                                                    navigate("/ViewPage", {
                                                        state: ele,
                                                    })
                                                }
                                            >
                                                View
                                            </button>
                                            <button
                                                className={styles.editCompanies}
                                                onClick={() => {
                                                    setSelectedCompany(ele); // ✅ هاي أهم سطر
                                                    setIdEdit(ele.id);
                                                    setIsOpen(true);
                                                }}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                className={
                                                    styles.deletecompanis
                                                }
                                                onClick={() => {
                                                    setIsSure(true);
                                                    setIdDelete(ele.id);
                                                }}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Companies;
