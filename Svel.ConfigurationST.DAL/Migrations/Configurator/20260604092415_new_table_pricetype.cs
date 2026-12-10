using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Svel.ConfigurationST.DAL.Migrations.Configurator
{
    /// <inheritdoc />
    public partial class new_table_pricetype : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<Guid>(
                name: "PriceTypeFk",
                schema: "configurator",
                table: "Configuration",
                type: "uniqueidentifier",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "PriceType",
                schema: "configurator",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    PriceTypeNumber = table.Column<int>(type: "int", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                    Description = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    IsActive = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PriceType", x => x.Id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Configuration_PriceTypeFk",
                schema: "configurator",
                table: "Configuration",
                column: "PriceTypeFk");

            migrationBuilder.CreateIndex(
                name: "IX_PriceType_PriceTypeNumber",
                schema: "configurator",
                table: "PriceType",
                column: "PriceTypeNumber",
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "FK_Configuration_PriceType_PriceTypeFk",
                schema: "configurator",
                table: "Configuration",
                column: "PriceTypeFk",
                principalSchema: "configurator",
                principalTable: "PriceType",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Configuration_PriceType_PriceTypeFk",
                schema: "configurator",
                table: "Configuration");

            migrationBuilder.DropTable(
                name: "PriceType",
                schema: "configurator");

            migrationBuilder.DropIndex(
                name: "IX_Configuration_PriceTypeFk",
                schema: "configurator",
                table: "Configuration");

            migrationBuilder.DropColumn(
                name: "PriceTypeFk",
                schema: "configurator",
                table: "Configuration");
        }
    }
}
