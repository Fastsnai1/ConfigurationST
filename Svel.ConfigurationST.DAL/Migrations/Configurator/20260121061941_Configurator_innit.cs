using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Svel.ConfigurationST.DAL.Migrations.Configurator
{
    /// <inheritdoc />
    public partial class Configurator_innit : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.EnsureSchema(
                name: "configurator");

            migrationBuilder.CreateTable(
                name: "Conf_TypeValue",
                schema: "configurator",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Conf_TypeValue", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Configuration",
                schema: "configurator",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    ProductName = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    IsReadyToWork = table.Column<bool>(type: "bit", nullable: false),
                    Power = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    UK = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    VoltagePrimary = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    VoltageSecondary = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    WindingsMaterialFull = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ConnectionGroup = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PhasesQuantity = table.Column<int>(type: "int", nullable: false),
                    ClassEffect = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Frequency = table.Column<double>(type: "float", nullable: false),
                    GroupTrans = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TypeReg = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RegulationFull = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Configuration", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "OptionType",
                schema: "configurator",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    IsBool = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_OptionType", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Conf_TypeParam",
                schema: "configurator",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Position = table.Column<int>(type: "int", nullable: false),
                    IsInputParam = table.Column<bool>(type: "bit", nullable: false),
                    IsRequiredParameter = table.Column<bool>(type: "bit", nullable: false),
                    MeasurementUnit = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TypeValueFK = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Conf_TypeParam", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Conf_TypeParam_Conf_TypeValue_TypeValueFK",
                        column: x => x.TypeValueFK,
                        principalSchema: "configurator",
                        principalTable: "Conf_TypeValue",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "OptionName",
                schema: "configurator",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    OptionTypeFk = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_OptionName", x => x.Id);
                    table.ForeignKey(
                        name: "FK_OptionName_OptionType_OptionTypeFk",
                        column: x => x.OptionTypeFk,
                        principalSchema: "configurator",
                        principalTable: "OptionType",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Conf_Param",
                schema: "configurator",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Value = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    TypeParamFK = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Conf_Param", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Conf_Param_Conf_TypeParam_TypeParamFK",
                        column: x => x.TypeParamFK,
                        principalSchema: "configurator",
                        principalTable: "Conf_TypeParam",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "OptionZip",
                schema: "configurator",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    MeasurementUnit = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ArtId = table.Column<int>(type: "int", nullable: false),
                    Designation = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    OptionNameFk = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_OptionZip", x => x.Id);
                    table.ForeignKey(
                        name: "FK_OptionZip_OptionName_OptionNameFk",
                        column: x => x.OptionNameFk,
                        principalSchema: "configurator",
                        principalTable: "OptionName",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Conf_Rule",
                schema: "configurator",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    SelectParamFK = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Conf_Rule", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Conf_Rule_Conf_Param_SelectParamFK",
                        column: x => x.SelectParamFK,
                        principalSchema: "configurator",
                        principalTable: "Conf_Param",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "PossibleConfiguration",
                schema: "configurator",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    AddOrExclude = table.Column<bool>(type: "bit", nullable: false),
                    ConfigurationFk = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    OptionZipFk = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PossibleConfiguration", x => x.Id);
                    table.ForeignKey(
                        name: "FK_PossibleConfiguration_Configuration_ConfigurationFk",
                        column: x => x.ConfigurationFk,
                        principalSchema: "configurator",
                        principalTable: "Configuration",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_PossibleConfiguration_OptionZip_OptionZipFk",
                        column: x => x.OptionZipFk,
                        principalSchema: "configurator",
                        principalTable: "OptionZip",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Conf_RuleCondition",
                schema: "configurator",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    RuleFk = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    ParentParamFK = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Conf_RuleCondition", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Conf_RuleCondition_Conf_Param_ParentParamFK",
                        column: x => x.ParentParamFK,
                        principalSchema: "configurator",
                        principalTable: "Conf_Param",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Conf_RuleCondition_Conf_Rule_RuleFk",
                        column: x => x.RuleFk,
                        principalSchema: "configurator",
                        principalTable: "Conf_Rule",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateIndex(
                name: "IX_Conf_Param_TypeParamFK",
                schema: "configurator",
                table: "Conf_Param",
                column: "TypeParamFK");

            migrationBuilder.CreateIndex(
                name: "IX_Conf_Rule_SelectParamFK",
                schema: "configurator",
                table: "Conf_Rule",
                column: "SelectParamFK",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Conf_RuleCondition_ParentParamFK",
                schema: "configurator",
                table: "Conf_RuleCondition",
                column: "ParentParamFK");

            migrationBuilder.CreateIndex(
                name: "IX_Conf_RuleCondition_RuleFk",
                schema: "configurator",
                table: "Conf_RuleCondition",
                column: "RuleFk");

            migrationBuilder.CreateIndex(
                name: "IX_Conf_TypeParam_TypeValueFK",
                schema: "configurator",
                table: "Conf_TypeParam",
                column: "TypeValueFK");

            migrationBuilder.CreateIndex(
                name: "IX_Configuration_ProductName",
                schema: "configurator",
                table: "Configuration",
                column: "ProductName",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_OptionName_OptionTypeFk_Name",
                schema: "configurator",
                table: "OptionName",
                columns: new[] { "OptionTypeFk", "Name" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_OptionType_Name",
                schema: "configurator",
                table: "OptionType",
                column: "Name",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_OptionZip_Designation",
                schema: "configurator",
                table: "OptionZip",
                column: "Designation",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_OptionZip_OptionNameFk",
                schema: "configurator",
                table: "OptionZip",
                column: "OptionNameFk");

            migrationBuilder.CreateIndex(
                name: "IX_PossibleConfiguration_ConfigurationFk",
                schema: "configurator",
                table: "PossibleConfiguration",
                column: "ConfigurationFk");

            migrationBuilder.CreateIndex(
                name: "IX_PossibleConfiguration_OptionZipFk",
                schema: "configurator",
                table: "PossibleConfiguration",
                column: "OptionZipFk");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Conf_RuleCondition",
                schema: "configurator");

            migrationBuilder.DropTable(
                name: "PossibleConfiguration",
                schema: "configurator");

            migrationBuilder.DropTable(
                name: "Conf_Rule",
                schema: "configurator");

            migrationBuilder.DropTable(
                name: "Configuration",
                schema: "configurator");

            migrationBuilder.DropTable(
                name: "OptionZip",
                schema: "configurator");

            migrationBuilder.DropTable(
                name: "Conf_Param",
                schema: "configurator");

            migrationBuilder.DropTable(
                name: "OptionName",
                schema: "configurator");

            migrationBuilder.DropTable(
                name: "Conf_TypeParam",
                schema: "configurator");

            migrationBuilder.DropTable(
                name: "OptionType",
                schema: "configurator");

            migrationBuilder.DropTable(
                name: "Conf_TypeValue",
                schema: "configurator");
        }
    }
}
