import React, { useRef, useState } from "react";
import styles from "./Signin.module.css";
import { Toaster, toast } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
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
    DoorOpen,
    ArrowRight,
    Loader2,
    Download,
    User,
    Lock,
} from "lucide-react";

// const role = "";
const Signin = () => {
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const refName = useRef(null);
    const refPassword = useRef(null);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        const data = {
            UserName: refName.current.value,
            Password: refPassword.current.value,
        };

        try {
            console.log(data);
            const response = await fetch(
                "http://stockhub.runasp.net/api/account/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(data),
                }
            );
            const result = await response.json();
            if (result.token) {
                localStorage.setItem("token", result.token);
                toast.success("Sign in successfully");
                localStorage.setItem("role", String(result.role));
                localStorage.setItem("username", result.userName);

                setTimeout(
                    () => navigate("/home"),
                    1500
                );
            } else {
                toast.error("Invalid username or password");
            }
            // refName.current.value = "";
            // refPassword.current.value = "";
        } catch (error) {
            console.log("failed", error);
            toast.error("Sign in failed");
            // setTimeout(() => navigate("/home"), 1500); //delete this
        }
        setIsLoading(false);
    };
    return (
        <>
            <div className={styles.mainDiv}>
                <div className={styles.grandFather}>
                    <div className={styles.navBar}>
                        <div className={styles.fatherOfNav}>
                            <span
                                className={styles.webName}
                                style={{ fontSize: "30px" }}
                            >
                                <span className={styles.trend}>
                                    <TrendingUp size={40} color="white" />
                                </span>
                                <span>Stock Hub</span>
                            </span>
                            <div>
                                <span>
                                    <Link to="/Signin">Sign In</Link>
                                </span>
                                <span>
                                    <Link to="/Signup">Sign Up</Link>
                                </span>
                            </div>
                        </div>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className={styles.father}>
                            <div className={styles.header}>
                                <h1>
                                    <Download size={30} color="#009966" />
                                </h1>
                                <h1>Sign In</h1>
                                <p style={{ color: "grey" }}>
                                    welcome back! Please enter your details.
                                </p>
                            </div>
                            <div className={styles.body}>
                                <label className={styles.labelEmail}>
                                    UserName{" "}
                                    <span className={styles.iconInput1}>
                                        {" "}
                                        <User size={20} color="#99a1af" />
                                    </span>
                                </label>
                                <input
                                    style={{
                                        fontSize: "15px",
                                        marginBottom: "10px",
                                    }}
                                    ref={refName}
                                    type="text"
                                    className={styles.input}
                                    placeholder="UserName"
                                />
                                <label className={styles.labelPassword}>
                                    Password{" "}
                                    <span className={styles.iconInput2}>
                                        {" "}
                                        <Lock size={20} color="#99a1af" />
                                    </span>
                                </label>

                                <input
                                    style={{ fontSize: "15px" }}
                                    ref={refPassword}
                                    placeholder="Password"
                                    type="password"
                                    className={styles.input}
                                />
                            </div>

                            <div className={styles.footer}>
                                <input
                                    type="submit"
                                    className={styles.btn}
                                    value={isLoading ? "Loading..." : "Login"}
                                    disabled={isLoading}
                                />
                                <div className={styles.line}>
                                    <span>Or</span>
                                </div>
                                <div
                                    onClick={() => {
                                        localStorage.setItem("role", "0");
                                        localStorage.removeItem("token"); // مهم
localStorage.removeItem("username");

                                        navigate("/home");
                                    }}
                                    className={styles.guest}
                                >
                                    Continue as Guest
                                </div>
                                <span className={styles.span}>
                                    Don't have an account?{" "}
                                    <Link to="/signup" className={styles.a}>
                                        Sign up now
                                    </Link>
                                </span>
                            </div>
                        </div>
                    </form>
                    <Toaster position="top-center" />
                </div>
            </div>
        </>
    );
};
export default Signin;
