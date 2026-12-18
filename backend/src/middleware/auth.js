const ROLE_RANK = {
  VIEWER: 1,
  CREATOR: 2,
  ADMIN: 3
};

export function attachAuthContext(req, _res, next) {
  const headerRole = String(req.header('x-user-role') || 'VIEWER').toUpperCase();
  const userId = String(req.header('x-user-id') || 'usr-guest');
  const planTier = String(req.header('x-plan-tier') || 'FREE').toUpperCase();

  req.auth = {
    userId,
    role: ROLE_RANK[headerRole] ? headerRole : 'VIEWER',
    planTier
  };
  next();
}

export function requireRole(minRole) {
  const requiredRank = ROLE_RANK[minRole] || ROLE_RANK.ADMIN;

  return (req, res, next) => {
    const currentRole = req.auth?.role || 'VIEWER';
    if ((ROLE_RANK[currentRole] || 0) < requiredRank) {
      return res.status(403).json({
        error: 'Forbidden',
        message: `Requires ${minRole} role or higher`
      });
    }
    return next();
  };
}