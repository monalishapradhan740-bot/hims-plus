import { jwtDecode, type JwtPayload } from "jwt-decode";

export const isTokenValid = (
    token: string | null | undefined
): boolean => {
    if (!token) return false;

    try {
        const decoded: JwtPayload = jwtDecode<JwtPayload>(token);

        const currentTime: number = Date.now() / 1000;
        return typeof decoded.exp === "number" && decoded.exp > currentTime;
    } catch (error) {
        const err = error as Error;
        console.error("Token validation error:", err.message);
        return false;
    }
};


