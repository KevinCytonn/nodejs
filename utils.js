//exporting funtion using commonjs

function generateRandomnumbers(){
    return Math.floor(Math.random() * 100) + 1

}
module.exports = generateRandomnumbers;