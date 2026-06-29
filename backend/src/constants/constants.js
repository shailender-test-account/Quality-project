export const DB_NAME="QAdashboard";

// verifyJWT:

// Checks if accessToken exists in cookies.

// Verifies the signature.

// Fetches the user from MongoDB and attaches them to req.user.

// authorizeRoles("agent", "admin"):

// Checks if req.user.role matches "agent" or "admin".

// If no, it throws an ApiError(403).

// Controller:

// If both pass, the final business logic is executed.
