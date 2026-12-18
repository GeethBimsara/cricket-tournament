import { useState, useEffect } from "react";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, googleProvider, db } from "../firebase";
// to avoid to redirect external URLs.
function getSafeRedirectTarget(searchParams, locationState) {
  const raw = searchParams.get("redirect") || locationState?.from || "/";
  if (typeof raw !== "string") return "/";
  if (!raw.startsWith("/") || raw.startsWith("//")) return "/";
  if (raw === "/login") return "/";
  return raw;
}
export default function Login() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const targetUrl = getSafeRedirectTarget(searchParams, location.state);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setCheckingAuth(false);
    });

    return () => unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const loggedInUser = result.user;
      navigate(targetUrl, { replace: true });

    } catch (err) {
      console.error("Google sign-in error:", err);
      if (err.code === "auth/popup-closed-by-user") {
        setError("Google login window is closed by user. try again.");
      } else {
        setError("Login failed: " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };


  const handleLogout = async () => {
    setLoading(true);
    setError("");
    try {
      await signOut(auth);
      setUser(null);
    } catch (err) {
      setError("Logout failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };
  const Return =  () => {
    navigate(targetUrl, { replace: true });
  };
  if (checkingAuth) {
    return (
      <div style={{ maxWidth: "440px", margin: "60px auto", textAlign: "center", fontFamily: "sans-serif" }}>
        <p>Checking login status...</p>
      </div>
    );
  }
  const handleGuestContinue = () => {
    navigate(targetUrl, { replace: true });
  };
  return (
    <div
      style={{
        maxWidth: "440px",
        margin: "50px auto",
        padding: "28px",
        border: "1px solid #ddd",
        borderRadius: "12px",
        fontFamily: "sans-serif",
        textAlign: "center",
      }}
    >
      <h2 style={{ marginTop: 0 }}>Cricket Tournament</h2>
      <p style={{ color: "#555", fontSize: "14px", marginBottom: "24px" }}>
        Login with google
      </p>

      {user ? (
        <div
          style={{
            backgroundColor: "#f8f9fa",
            padding: "16px",
            borderRadius: "8px",
            marginBottom: "20px",
            textAlign: "left",
          }}
        >
          <p style={{ margin: "0 0 6px 0", fontSize: "14px" }}>
            <strong>Signed in as:</strong> {user.displayName || "User"}
          </p>
          <p style={{ margin: "0 0 6px 0", fontSize: "13px", color: "#555" }}>
            {user.email}
          </p>

          <div style={{ display: "flex", gap: "10px", marginTop: "14px" }}>
            <button
              type="button"
              onClick={Return}
              disabled={loading}
              style={{
                padding: "10px 14px",
                cursor: "pointer",
              }}
            >
              Continue
            </button>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loading}
              style={{
                padding: "10px 14px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            style={{
              padding: "12px 16px",
              fontSize: "15px",
              fontWeight: "bold",
              borderRadius: "8px",
              border: "1px solid #4285F4",
              backgroundColor: "#4285F4",
              color: "#fff",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Signing in..." : "Continue with Google (Gmail)"}
          </button>

          <button
            type="button"
            onClick={handleGuestContinue}
            disabled={loading}
            style={{
              padding: "11px 16px",
              fontSize: "14px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              backgroundColor: "#fff",
              color: "#333",
              cursor: "pointer",
            }}
          >
            Continue as Guest (View Scores & Schedule)
          </button>
        </div>
      )}

      {error && (
        <p style={{ color: "crimson", marginTop: "16px", fontSize: "14px", fontWeight: "bold" }}>
          {error}
        </p>
      )}
    </div>
  );
}
