using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Svel.ConfigurationST.DAL.Migrations.Configurator
{
    /// <inheritdoc />
    public partial class Configurator_UpdateColections : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_ZipColection_OptionZipFk",
                schema: "configurator",
                table: "ZipColection");

            migrationBuilder.CreateIndex(
                name: "IX_ZipColection_OptionZipFk_ZipMaterialFk",
                schema: "configurator",
                table: "ZipColection",
                columns: new[] { "OptionZipFk", "ZipMaterialFk" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_ZipColection_OptionZipFk_ZipMaterialFk",
                schema: "configurator",
                table: "ZipColection");

            migrationBuilder.CreateIndex(
                name: "IX_ZipColection_OptionZipFk",
                schema: "configurator",
                table: "ZipColection",
                column: "OptionZipFk");
        }
    }
}
