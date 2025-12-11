let logs = []

const logger = (req, res, next) => {
    const now = new Date();
    logs.push({"Method" : req.method, "URL" : req.url, "TimeStamp" : now});
    console.log(logs);
    next();
}

const validateTitle = (req, res, next) => {
    // console.log(req.body);
    if( !req.body.title ) {
        return res.status(400).json("Body must contain title");
    }
    next();
}

module.exports = {
    logger,
    validateTitle
}