module.exports = (sequelize, DataTypes) => {
    const Komik = sequelize.define("Komik", {
        id: {
            type: DataTypes.INTEGRER,
            primaryKey: true,
            autoIncrement: true  
        },
    })
}