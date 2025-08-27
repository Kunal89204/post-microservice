const { default: axios } = require("axios");
const express = require("express")

const app = express()

app.use(express.json());


app.get("/posts/:id", async (req, res) => {
    try {
        const id = req.params.id
        const userResp = await axios.get(`http://user-service:4000/${id}`)
        const user = userResp.data;
        console.log("I am id",id)

        res.status(200).json({
            message: "Fetched succesfully",
            success: true,
            data: user
        })
    } catch (error) {
        res.status(500).json({ error: "Unable to fetch user info", error });
    }
})


app.get("/", (req, res) => {
    res.json({message:"I am posts micro service"})
})

app.listen(4001, () => {
    console.log("Server is running on port 4001")
}) 