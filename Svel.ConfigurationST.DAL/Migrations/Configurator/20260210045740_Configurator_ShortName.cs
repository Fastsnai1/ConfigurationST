using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Svel.ConfigurationST.DAL.Migrations.Configurator
{
    /// <inheritdoc />
    public partial class Configurator_ShortName : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ShortName",
                schema: "configurator",
                table: "OptionType",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "ShortName",
                schema: "configurator",
                table: "OptionName",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ShortName",
                schema: "configurator",
                table: "OptionType");

            migrationBuilder.DropColumn(
                name: "ShortName",
                schema: "configurator",
                table: "OptionName");
        }
    }
}
