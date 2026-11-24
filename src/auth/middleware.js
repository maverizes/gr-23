import jwt from "jsonwebtoken";

export function authenticate(req, res, next) {
    const auth = req.headers.authorization;
    if (!auth) return res.status(401).json({ message: "Token topilmadi" });

    const token = auth.split(" ")[1];

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET); // { id, name, role }
        next();
    } catch {
        res.status(401).json({ message: "Неверный токен" });
    }
}

export function requireRole(...roles) {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ message: "You dont have acces for this request" });
        }
        next();
    };
}