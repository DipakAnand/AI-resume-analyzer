export const getHealthStatus = () => {
  return {
    success: true,
    message: "AI Resume Analyzer API is running",
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  };
};