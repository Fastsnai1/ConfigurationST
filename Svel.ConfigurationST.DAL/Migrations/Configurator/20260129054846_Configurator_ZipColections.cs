using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Svel.ConfigurationST.DAL.Migrations.Configurator
{
    /// <inheritdoc />
    public partial class Configurator_ZipColections : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "ZipMaterial",
                schema: "configurator",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    MeasurementUnit = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Designation = table.Column<string>(type: "nvarchar(450)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ZipMaterial", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "ZipColection",
                schema: "configurator",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Quantity = table.Column<int>(type: "int", nullable: false),
                    AddOrExclude = table.Column<bool>(type: "bit", nullable: false),
                    ZipMaterialFk = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    OptionZipFk = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ZipColection", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ZipColection_OptionZip_OptionZipFk",
                        column: x => x.OptionZipFk,
                        principalSchema: "configurator",
                        principalTable: "OptionZip",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_ZipColection_ZipMaterial_ZipMaterialFk",
                        column: x => x.ZipMaterialFk,
                        principalSchema: "configurator",
                        principalTable: "ZipMaterial",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateIndex(
                name: "IX_ZipColection_OptionZipFk",
                schema: "configurator",
                table: "ZipColection",
                column: "OptionZipFk");

            migrationBuilder.CreateIndex(
                name: "IX_ZipColection_ZipMaterialFk",
                schema: "configurator",
                table: "ZipColection",
                column: "ZipMaterialFk");

            migrationBuilder.CreateIndex(
                name: "IX_ZipMaterial_Designation",
                schema: "configurator",
                table: "ZipMaterial",
                column: "Designation",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ZipColection",
                schema: "configurator");

            migrationBuilder.DropTable(
                name: "ZipMaterial",
                schema: "configurator");
        }
    }
}
