using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Svel.ConfigurationST.DAL.Migrations.Configurator
{
    /// <inheritdoc />
    public partial class Configurator_IsVirtual : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<bool>(
                name: "IsVirtualZip",
                schema: "configurator",
                table: "OptionZip",
                type: "bit",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsVirtualZip",
                schema: "configurator",
                table: "OptionZip");
        }
    }
}
