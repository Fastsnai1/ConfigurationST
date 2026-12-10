using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Svel.ConfigurationST.DAL.Migrations.Configurator
{
    /// <inheritdoc />
    public partial class ParamElementOV : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ElementNumberOV",
                schema: "configurator",
                table: "OptionName",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "ElementNumberOV",
                schema: "configurator",
                table: "Conf_Param",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ElementNumberOV",
                schema: "configurator",
                table: "OptionName");

            migrationBuilder.DropColumn(
                name: "ElementNumberOV",
                schema: "configurator",
                table: "Conf_Param");
        }
    }
}
