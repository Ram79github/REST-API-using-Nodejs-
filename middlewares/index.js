const fs = require('fs');
function logReqRes(fileName) {
    return function (req, res, next) {
        fs.appendFile(fileName, 
            `\n${new Date().toISOString()}: - ${req.method} ${req.id} - ${res.path}\n`,
            (err,data) => {
                 next();
            }
        );
    };
}
module.exports = {
    logReqRes,
}