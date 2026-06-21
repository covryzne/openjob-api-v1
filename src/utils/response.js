const sendResponse = (
  res,
  { status = "success", code = 200, message = "", data = null },
) => {
  const payload = { status, message };
  if (data !== null) payload.data = data;
  return res.status(code).json(payload);
};

const sendError = (res, { code = 400, message = "" }) => {
  return res.status(code).json({
    status: "failed",
    message,
  });
};

export { sendResponse, sendError };
