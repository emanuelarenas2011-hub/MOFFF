
export default function handler(req, res) {
  res.status(200).json({
    status: "MOFF conectado",
    online: true
  });
}
