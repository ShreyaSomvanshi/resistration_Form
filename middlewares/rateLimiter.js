import rateLimit from "express-rate-limit";

const limiter = rateLimit({
    windowMs: 1000 * 60 * 5,
    max: 5,
    message: "request limit exceeded ",
    legacyHeaders: true,
    standardHeaders:'draft-7',
})


export {
    limiter
}