const sendResponse = (
  res,
  { status = "success", code = 200, message = "", data = null },
) => {
  const payload = { status, message };
  if (data !== null) payload.data = data;
  return res.status(code).json(payload);
};

export { sendResponse };
