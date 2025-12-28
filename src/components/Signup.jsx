/* eslint-disable no-const-assign */
import React, { useRef, useState } from "react";
import styles from "./Signin.module.css";
import { Toaster, toast } from "react-hot-toast";
import { Link, Navigate, useNavigate } from "react-router-dom";
import zxcvbn from "zxcvbn";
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
    UserPlus,
    Mail,
} from "lucide-react";

const Signup = () => {
    // const [role, setRole] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [passwordStrength, setPassStrength] = useState(0);
    const navigate = useNavigate();
    const refName = useRef();
    const refPassword = useRef();
    const refEmail = useRef();
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        if (!refName.current.value.trim()) {
            toast.error("Username is required");
            return;
        }
        if (!refEmail.current.value.trim()) {
            toast.error("Email is required");
            return;
        }
        if (!refPassword.current.value.trim()) {
            toast.error("Password is required");
            return;
        }
        if (refPassword.current.value.length < 12) {
            toast.error("Password must be at least 12 characters");
            return;
        }
        const data = {
            UserName: refName.current.value,
            Email: refEmail.current.value,
            Password: refPassword.current.value,
            // Role: refRole.current.value,
        };
        const strength = zxcvbn(refPassword.current.value);
        if (strength.score < 2) {
            toast.error("Password is too weak");
            return;
        }
        try {
            console.log(data);
            const response = await fetch(
                "http://stockhub.runasp.net/api/Account/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(data),
                }
            );
            const result = await response.json();
            // setRole(result.Role);
            if (response.ok) {
                toast.success("Sign up successfully");
                setTimeout(() => {
                    navigate("/signin", {
                        state: { role: result.Role },
                    });
                }, 1500);
            }

            // refName.current.value = "";
            // refPassword.current.value = "";
            // refEmail.current.value = "";
        } catch (error) {
            console.log("failed", error);
            toast.error("Sign up failed");
            // setTimeout(() => {
            //     navigate("/signin"), 1500;
            // }); //delete this
        }
        setIsLoading(false);
    };
    return (
        <>
            <div className={styles.mainDiv}>
                <div className="grandFather">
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
                        <div className={styles.father} style={{ gap: "25px" }}>
                            <div className={styles.header}>
                                <h1
                                    className={styles.plusUser}
                                    style={{ transform: "rotate(0deg)" }}
                                >
                                    <UserPlus size={30} color="#009966" />
                                </h1>
                                <h1>Create New Account</h1>
                                <p style={{ color: "#a8bcc3" }}>
                                    welcome! Please enter your details.
                                </p>
                            </div>
                            <div className={styles.body}>
                                <label className={styles.labelEmail}>
                                    UserName
                                    <span className={styles.iconInput1}>
                                        {" "}
                                        <User size={20} color="#99a1af" />
                                    </span>
                                </label>
                                <input
                                    ref={refName}
                                    type="text"
                                    className={styles.input}
                                    placeholder="UserName"
                                />
                                <label className={styles.labelEmail}>
                                    Email
                                    <span className={styles.iconInput3}>
                                        {" "}
                                        <Mail size={20} color="#99a1af" />
                                    </span>{" "}
                                </label>
                                <input
                                    ref={refEmail}
                                    type="email"
                                    className={styles.input}
                                    placeholder="Email"
                                />
                                <label className={styles.labelPassword}>
                                    Password
                                    <span className={styles.iconInput2}>
                                        {" "}
                                        <Lock size={20} color="#99a1af" />
                                    </span>
                                </label>
                                <input
                                    ref={refPassword}
                                    type="password"
                                    placeholder="Password"
                                    className={styles.input}
                                    onChange={(e) => {
                                        const strength = zxcvbn(e.target.value);
                                        setPassStrength(strength.score);
                                    }}
                                />
                                <div className={styles.strengthBarContainer}>
                                    <div
                                        className={styles.strengthBar}
                                        style={{
                                            width: `${
                                                (passwordStrength + 1) * 20
                                            }%`,
                                            backgroundColor:
                                                passwordStrength === 0
                                                    ? "red"
                                                    : passwordStrength === 1
                                                    ? "orange"
                                                    : passwordStrength === 2
                                                    ? "yellow"
                                                    : passwordStrength === 3
                                                    ? "lightgreen"
                                                    : "green",
                                        }}
                                    ></div>
                                </div>
                            </div>
                            <div className={styles.footer}>
                                <input
                                    type="submit"
                                    className={styles.btn}
                                    value={
                                        isLoading
                                            ? "Loading..."
                                            : "Create Account"
                                    }
                                />
                                <div className={styles.line}>
                                    <span>Or</span>
                                </div>
                                <div
                                    onClick={() => {
                                        navigate("/home", {
                                            state: { role: "Guest" },
                                        });
                                    }}
                                    className={styles.guest}
                                >
                                    Continue as Guest
                                </div>
                                <span className={styles.span}>
                                    Already have an account?{" "}
                                    <Link to="/signup" className={styles.a}>
                                        Sign in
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
export default Signup;
