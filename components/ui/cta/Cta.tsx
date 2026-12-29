"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { createPortal } from "react-dom";

const Cta = () => {
  const [showEnquiryPopup, setShowEnquiryPopup] = useState(false);
  const [joinType, setJoinType] = useState<"Supplier" | "Contractor">("Supplier");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    if (!showEnquiryPopup) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowEnquiryPopup(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showEnquiryPopup]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await fetch("/api/v1/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          formType: "ENQUIRY",
          sourcePage: window.location.pathname,
          sourceWebsite: window.location.origin,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        toast.error(data.message || "Something went wrong");
        return;
      }

      toast.success("Enquiry submitted successfully");

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });

      setShowEnquiryPopup(false);
    } catch (error) {
      toast.error("Failed to submit enquiry");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="cta1-section-area">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div
                className="cta-bg-area"
                style={{
                  backgroundImage: "url(assets/img/all-images/bg/cta-bg1.png)",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "cover",
                  zIndex: "0",
                }}
              >
                <div className="row align-items-center">
                  <div className="col-lg-5">
                    <div className="cta-header">
                      <h2
                        className="text-anime-style-3"
                        style={{ fontSize: "34px" }}
                      >
                        Ready to Take Your Business to the Next Level?
                      </h2>
                      <div className="space16" />
                      <p data-aos="fade-left" data-aos-duration={1000}>
                        Join thousands of businesses growing with OfContractor.
                      </p>
                    </div>
                  </div>
                  <div className="col-lg-2" />
                  <div
                    className="col-lg-5"
                    data-aos="zoom-in"
                    data-aos-duration={1000}
                  >
                    <div className="btn-area1 text-center">
                      <Link
                        href="/sidebar-grid"
                        onClick={(e) => {
                          e.preventDefault();
                          setJoinType("Supplier");
                          setFormData((current) => ({ ...current, subject: "Supplier registration inquiry" }));
                          setShowEnquiryPopup(true);
                        }}
                        className="theme-btn1"
                        style={{ marginRight: "10px" }}
                      >
                        Join as a Supllier{" "}
                        <span className="arrow1">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            width={24}
                            height={24}
                            fill="currentColor"
                          >
                            <path d="M12 13H4V11H12V4L20 12L12 20V13Z" />
                          </svg>
                        </span>
                        <span className="arrow2">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            width={24}
                            height={24}
                            fill="currentColor"
                          >
                            <path d="M12 13H4V11H12V4L20 12L12 20V13Z" />
                          </svg>
                        </span>
                      </Link>
                      <Link
                        href="/sidebar-grid"
                        className="theme-btn1"
                        onClick={(e) => {
                          e.preventDefault();
                          setJoinType("Contractor");
                          setFormData((current) => ({ ...current, subject: "Contractor registration inquiry" }));
                          setShowEnquiryPopup(true);
                        }}
                      >
                        Join as a Contractor{" "}
                        <span className="arrow1">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            width={24}
                            height={24}
                            fill="currentColor"
                          >
                            <path d="M12 13H4V11H12V4L20 12L12 20V13Z" />
                          </svg>
                        </span>
                        <span className="arrow2">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            width={24}
                            height={24}
                            fill="currentColor"
                          >
                            <path d="M12 13H4V11H12V4L20 12L12 20V13Z" />
                          </svg>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SIMPLE ENQUIRY POPUP */}
      {showEnquiryPopup && createPortal(
        <div
          onClick={() => setShowEnquiryPopup(false)}
          style={{
            position: "fixed",
            inset: "0",
            background: "rgba(15,23,42,0.7)",
            backdropFilter: "blur(5px)",
            zIndex: 2147483000,
            overflowY: "auto",
            padding: "clamp(12px, 4vw, 30px)",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            minHeight: "100dvh",
            boxSizing: "border-box",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "650px",
              maxHeight: "calc(100dvh - 24px)",
              overflowY: "auto",
              background: "#ffffff",
              borderRadius: "7px",
              padding: "clamp(20px, 4vw, 35px)",
              position: "relative",
              boxShadow: "0px 15px 60px rgba(0,0,0,0.12)",
              margin: "auto",
              boxSizing: "border-box",
            }}
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setShowEnquiryPopup(false)}
              style={{
                position: "absolute",
                top: "12px",
                right: "12px",
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "none",
                background: "#f1f5f9",
                color: "#0f172a",
                fontSize: "16px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <i className="fa-solid fa-xmark"></i>
            </button>

            {/* HEADING */}
            <div
              style={{
                textAlign: "center",
                marginBottom: "24px",
              }}
            >
              <h2
                style={{
                  fontSize: "clamp(24px, 5vw, 35px)",
                  lineHeight: 1.25,
                  fontWeight: "700",
                  color: "#0f172a",
                  marginBottom: "10px",
                }}
              >
                {joinType} Enquiry Form
              </h2>

              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.6,
                  color: "#64748b",
                  margin: "0",
                  padding: 0,
                }}
              >
                Fill out the form and our team will contact you shortly.
              </p>
            </div>

            {/* FORM */}
            <form className="row" onSubmit={handleSubmit}>
              {/* FIRST NAME */}
              <div className="col-md-6">
                <input
                  type="text"
                  placeholder="First Name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    height: "52px",
                    border: "1px solid #dbe2ea",
                    borderRadius: "5px",
                    padding: "0 16px",
                    marginBottom: "18px",
                    fontSize: "15px",
                    outline: "none",
                    background: "#fff",
                  }}
                />
              </div>

              {/* LAST NAME */}
              <div className="col-md-6">
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    height: "52px",
                    border: "1px solid #dbe2ea",
                    borderRadius: "5px",
                    padding: "0 16px",
                    marginBottom: "18px",
                    fontSize: "15px",
                    outline: "none",
                    background: "#fff",
                  }}
                />
              </div>

              {/* EMAIL */}
              <div className="col-md-6">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    height: "52px",
                    border: "1px solid #dbe2ea",
                    borderRadius: "5px",
                    padding: "0 16px",
                    marginBottom: "18px",
                    fontSize: "15px",
                    outline: "none",
                    background: "#fff",
                  }}
                />
              </div>

              {/* PHONE */}
              <div className="col-md-6">
                <input
                  type="number"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    height: "52px",
                    border: "1px solid #dbe2ea",
                    borderRadius: "5px",
                    padding: "0 16px",
                    marginBottom: "18px",
                    fontSize: "15px",
                    outline: "none",
                    background: "#fff",
                  }}
                />
              </div>

              {/* SUBJECT */}
              <div className="col-lg-12">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    height: "52px",
                    border: "1px solid #dbe2ea",
                    borderRadius: "5px",
                    padding: "0 16px",
                    marginBottom: "18px",
                    fontSize: "15px",
                    outline: "none",
                    background: "#fff",
                  }}
                />
              </div>

              {/* MESSAGE */}
              <div className="col-lg-12">
                <textarea
                  placeholder="Write Your Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    height: "90px",
                    border: "1px solid #dbe2ea",
                    borderRadius: "5px",
                    padding: "16px",
                    marginBottom: "22px",
                    fontSize: "15px",
                    outline: "none",
                    resize: "none",
                    background: "#fff",
                  }}
                />
              </div>

              {/* BUTTON */}
              <div className="col-lg-12">
                <button
                  type="submit"
                  disabled={loading}
                  className="theme-btn1"
                  style={{
                    width: "100%",
                    height: "54px",
                    borderRadius: "5px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "16px",
                    fontWeight: "600",
                    opacity: loading ? 0.7 : 1,
                    cursor: loading ? "not-allowed" : "pointer",
                  }}
                >
                  {loading ? "Submitting..." : "Submit Enquiry"}

                  {!loading && (
                    <>
                      <span className="arrow1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          width={20}
                          height={20}
                          fill="currentColor"
                        >
                          <path d="M12 13H4V11H12V4L20 12L12 20V13Z" />
                        </svg>
                      </span>

                      <span className="arrow2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          width={20}
                          height={20}
                          fill="currentColor"
                        >
                          <path d="M12 13H4V11H12V4L20 12L12 20V13Z" />
                        </svg>
                      </span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
};

export default Cta;
