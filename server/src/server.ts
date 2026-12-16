import "dotenv/config";
import app from "./app";

const PORT = Number(process.env.PORT || 5002);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV}`);
});