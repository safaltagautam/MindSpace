export function notfound(req, res) {
  res.status(404).json({ message: "route not found" });
}
