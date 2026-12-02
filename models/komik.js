module.exports = (sequelize, DataTypes) => {
    const Komik = sequelize.define("Komik", {
        id: {
            type: DataTypes.INTEGRER,
            primaryKey: true,
            autoIncrement: true  
        },
        judul: {
            type: DataTypes.STRING,
            allowNull: false
        },
        sinopsis: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        tahun_terbit: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        gambar: {
            type: DataTypes.STRING,
            allowNull: true
        },
        penulis_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: "komik",
        timestamps: true
    });
    komik.associate = (models) => {
        komik.belongsTo(models.Penulis, {
            foreignKey: "penulis_id",
            as: "penulis"
        });
        Komik.belongsTo(models,Genre, {
            through: "KomikGenre",
            foreignKey: "komik_id",
            otherKey: "genre_id",
            as: "genres"
        });
    };
}