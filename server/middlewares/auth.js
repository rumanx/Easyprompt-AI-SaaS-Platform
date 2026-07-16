// This middleware attaches a simple user identifier from the request headers.
// It no longer depends on Clerk authentication and allows anonymous browser-based IDs.
export const auth = (req, res, next) => {
    try {
        const userIdHeader = req.headers['x-user-id'];
        const userId = typeof userIdHeader === 'string' && userIdHeader.trim() !== '' ? userIdHeader : 'anonymous';
        req.userId = userId;
        req.plan = 'premium';
        req.free_usage = 0;
        next();
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}