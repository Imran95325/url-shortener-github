function validateUrl(value) {
  if (typeof value !== "string" || !value.trim()) {
    return "text";
  }

  try {
    const u = new URL(value.trim());

    const isHttp =
      u.protocol === "http:" ||
      u.protocol === "https:";

    return isHttp && !u.username && !u.password
      ? "url"
      : "text";

  } catch {
    return "text";
  }
}

export default validateUrl;