using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Svel.ConfigurationST.DAL.Migrations.Configurator
{
    /// <inheritdoc />
    public partial class InitialSqlite : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Conf_TypeValue",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    Name = table.Column<string>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Conf_TypeValue", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "OptionType",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    Name = table.Column<string>(type: "TEXT", nullable: false),
                    ShortName = table.Column<string>(type: "TEXT", nullable: true),
                    Position = table.Column<int>(type: "INTEGER", nullable: false),
                    IsBool = table.Column<bool>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_OptionType", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "PriceType",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    PriceTypeNumber = table.Column<int>(type: "INTEGER", nullable: false),
                    Name = table.Column<string>(type: "TEXT", maxLength: 150, nullable: false),
                    Description = table.Column<string>(type: "TEXT", maxLength: 500, nullable: true),
                    IsActive = table.Column<bool>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PriceType", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "TransformerView",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    DateReg = table.Column<DateTime>(type: "TEXT", nullable: false),
                    PriceValidPeriod = table.Column<DateTime>(type: "TEXT", nullable: true),
                    IpsId = table.Column<int>(type: "INTEGER", nullable: true),
                    Prefix = table.Column<string>(type: "TEXT", nullable: true),
                    TypeTransformer = table.Column<string>(type: "TEXT", nullable: true),
                    NumberOV = table.Column<string>(type: "TEXT", nullable: true),
                    NumberTS = table.Column<string>(type: "TEXT", nullable: true),
                    ClassEffect = table.Column<string>(type: "TEXT", nullable: true),
                    Frequency = table.Column<double>(type: "REAL", nullable: false),
                    Power = table.Column<string>(type: "TEXT", nullable: true),
                    PowerFull = table.Column<string>(type: "TEXT", nullable: true),
                    VoltagePrimary = table.Column<string>(type: "TEXT", nullable: true),
                    VoltageSecondary = table.Column<string>(type: "TEXT", nullable: true),
                    GroupTrans = table.Column<string>(type: "TEXT", nullable: true),
                    PhasesQuantity = table.Column<int>(type: "INTEGER", nullable: false),
                    ConnectionGroup = table.Column<string>(type: "TEXT", nullable: true),
                    ConnectionGroup_IdZK = table.Column<int>(type: "INTEGER", nullable: true),
                    WindingsMaterialHVW = table.Column<string>(type: "TEXT", nullable: true),
                    WindingsMaterialLVW = table.Column<string>(type: "TEXT", nullable: true),
                    WindingsMaterialFull = table.Column<string>(type: "TEXT", nullable: true),
                    VN_PROV_FULL = table.Column<string>(type: "TEXT", nullable: true),
                    NN_PROV_FULL = table.Column<string>(type: "TEXT", nullable: true),
                    ParallelCoilsQuantityHVW = table.Column<int>(type: "INTEGER", nullable: false),
                    ParallelCoilsQuantityLVW = table.Column<int>(type: "INTEGER", nullable: false),
                    ExecutionHVW_IdZK = table.Column<int>(type: "INTEGER", nullable: true),
                    ExecutionLVW_IdZK = table.Column<int>(type: "INTEGER", nullable: true),
                    ExecutionHVW = table.Column<string>(type: "TEXT", nullable: true),
                    ExecutionLVW = table.Column<string>(type: "TEXT", nullable: true),
                    UK = table.Column<string>(type: "TEXT", nullable: true),
                    PXX = table.Column<double>(type: "REAL", nullable: false),
                    PKZ = table.Column<double>(type: "REAL", nullable: false),
                    IXX = table.Column<double>(type: "REAL", nullable: false),
                    IP = table.Column<string>(type: "TEXT", nullable: true),
                    TypeReg = table.Column<string>(type: "TEXT", nullable: true),
                    PBV_steps_UP = table.Column<int>(type: "INTEGER", nullable: false),
                    PBV_steps_DOWN = table.Column<int>(type: "INTEGER", nullable: false),
                    PBV_percent = table.Column<double>(type: "REAL", nullable: false),
                    RegulationFull = table.Column<string>(type: "TEXT", nullable: true),
                    Length = table.Column<string>(type: "TEXT", nullable: true),
                    Width = table.Column<string>(type: "TEXT", nullable: true),
                    Height = table.Column<string>(type: "TEXT", nullable: true),
                    LWH = table.Column<string>(type: "TEXT", nullable: true),
                    Weight = table.Column<double>(type: "REAL", nullable: false),
                    TypeBKT = table.Column<string>(type: "TEXT", nullable: true),
                    TypeBKT_IdZK = table.Column<int>(type: "INTEGER", nullable: true),
                    ThermalProtectionCabinet = table.Column<bool>(type: "INTEGER", nullable: false),
                    Fuse = table.Column<bool>(type: "INTEGER", nullable: false),
                    OPN = table.Column<bool>(type: "INTEGER", nullable: false),
                    Rinks = table.Column<bool>(type: "INTEGER", nullable: false),
                    VibrationIsolators = table.Column<bool>(type: "INTEGER", nullable: false),
                    TypeOfVentilation = table.Column<double>(type: "REAL", nullable: false),
                    Ventilation = table.Column<string>(type: "TEXT", nullable: true),
                    WeightOil = table.Column<double>(type: "REAL", nullable: false),
                    ThereIsConfiguration = table.Column<bool>(type: "INTEGER", nullable: false),
                    SeaLevel = table.Column<string>(type: "TEXT", nullable: true),
                    PR_SHIN = table.Column<bool>(type: "INTEGER", nullable: false),
                    ClimaticPerformance = table.Column<string>(type: "TEXT", nullable: true),
                    SeismicStability = table.Column<string>(type: "TEXT", nullable: true),
                    TemperatureClasscode = table.Column<string>(type: "TEXT", nullable: true),
                    PlacementCategorycode = table.Column<string>(type: "TEXT", nullable: true),
                    SetLVoutputBars = table.Column<bool>(type: "INTEGER", nullable: true),
                    NumberGH = table.Column<string>(type: "TEXT", nullable: true),
                    VID_PROD_TUID = table.Column<int>(type: "INTEGER", nullable: false),
                    Price = table.Column<double>(type: "REAL", nullable: true),
                    SourceType = table.Column<int>(type: "INTEGER", nullable: false),
                    RequestNumber = table.Column<string>(type: "TEXT", nullable: true),
                    RAL = table.Column<string>(type: "TEXT", nullable: true),
                    CorrosionProtection = table.Column<string>(type: "TEXT", nullable: true),
                    LaborHours = table.Column<string>(type: "TEXT", nullable: true),
                    SpecialConditions = table.Column<string>(type: "TEXT", nullable: true),
                    DevelopmentTermKD = table.Column<string>(type: "TEXT", nullable: true),
                    PriceIssueDate = table.Column<DateTime>(type: "TEXT", nullable: false),
                    PriceValidityPeriod = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TransformerView", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "ZipMaterial",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    Name = table.Column<string>(type: "TEXT", nullable: true),
                    MeasurementUnit = table.Column<string>(type: "TEXT", nullable: true),
                    Designation = table.Column<string>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ZipMaterial", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Conf_TypeParam",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    Name = table.Column<string>(type: "TEXT", nullable: false),
                    Position = table.Column<int>(type: "INTEGER", nullable: false),
                    IsInputParam = table.Column<bool>(type: "INTEGER", nullable: false),
                    IsRequiredParameter = table.Column<bool>(type: "INTEGER", nullable: false),
                    MeasurementUnit = table.Column<string>(type: "TEXT", nullable: true),
                    TypeValueFK = table.Column<Guid>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Conf_TypeParam", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Conf_TypeParam_Conf_TypeValue_TypeValueFK",
                        column: x => x.TypeValueFK,
                        principalTable: "Conf_TypeValue",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "OptionName",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    Name = table.Column<string>(type: "TEXT", nullable: false),
                    ShortName = table.Column<string>(type: "TEXT", nullable: true),
                    ElementNumberOV = table.Column<string>(type: "TEXT", nullable: true),
                    OptionTypeFk = table.Column<Guid>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_OptionName", x => x.Id);
                    table.ForeignKey(
                        name: "FK_OptionName_OptionType_OptionTypeFk",
                        column: x => x.OptionTypeFk,
                        principalTable: "OptionType",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Configuration",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    ProductName = table.Column<string>(type: "TEXT", nullable: false),
                    IsReadyToWork = table.Column<bool>(type: "INTEGER", nullable: false),
                    Power = table.Column<string>(type: "TEXT", nullable: false),
                    UK = table.Column<string>(type: "TEXT", nullable: false),
                    VoltagePrimary = table.Column<string>(type: "TEXT", nullable: true),
                    VoltageSecondary = table.Column<string>(type: "TEXT", nullable: true),
                    WindingsMaterialFull = table.Column<string>(type: "TEXT", nullable: true),
                    ConnectionGroup = table.Column<string>(type: "TEXT", nullable: true),
                    PhasesQuantity = table.Column<int>(type: "INTEGER", nullable: false),
                    ClassEffect = table.Column<string>(type: "TEXT", nullable: true),
                    Frequency = table.Column<double>(type: "REAL", nullable: false),
                    GroupTrans = table.Column<string>(type: "TEXT", nullable: true),
                    TypeReg = table.Column<string>(type: "TEXT", nullable: true),
                    RegulationFull = table.Column<string>(type: "TEXT", nullable: true),
                    PriceTypeFk = table.Column<Guid>(type: "TEXT", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Configuration", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Configuration_PriceType_PriceTypeFk",
                        column: x => x.PriceTypeFk,
                        principalTable: "PriceType",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Conf_Param",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    Value = table.Column<string>(type: "TEXT", nullable: false),
                    IdDirZK = table.Column<string>(type: "TEXT", nullable: true),
                    ElementNumberOV = table.Column<string>(type: "TEXT", nullable: true),
                    TypeParamFK = table.Column<Guid>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Conf_Param", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Conf_Param_Conf_TypeParam_TypeParamFK",
                        column: x => x.TypeParamFK,
                        principalTable: "Conf_TypeParam",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "OptionZip",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    Name = table.Column<string>(type: "TEXT", nullable: true),
                    MeasurementUnit = table.Column<string>(type: "TEXT", nullable: true),
                    ArtId = table.Column<int>(type: "INTEGER", nullable: false),
                    IsVirtualZip = table.Column<bool>(type: "INTEGER", nullable: false),
                    Designation = table.Column<string>(type: "TEXT", nullable: false),
                    OptionNameFk = table.Column<Guid>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_OptionZip", x => x.Id);
                    table.ForeignKey(
                        name: "FK_OptionZip_OptionName_OptionNameFk",
                        column: x => x.OptionNameFk,
                        principalTable: "OptionName",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Conf_Rule",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    SelectParamFK = table.Column<Guid>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Conf_Rule", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Conf_Rule_Conf_Param_SelectParamFK",
                        column: x => x.SelectParamFK,
                        principalTable: "Conf_Param",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "PossibleConfiguration",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    AddOrExclude = table.Column<bool>(type: "INTEGER", nullable: false),
                    ConfigurationFk = table.Column<Guid>(type: "TEXT", nullable: false),
                    OptionZipFk = table.Column<Guid>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PossibleConfiguration", x => x.Id);
                    table.ForeignKey(
                        name: "FK_PossibleConfiguration_Configuration_ConfigurationFk",
                        column: x => x.ConfigurationFk,
                        principalTable: "Configuration",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_PossibleConfiguration_OptionZip_OptionZipFk",
                        column: x => x.OptionZipFk,
                        principalTable: "OptionZip",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "ZipColection",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    Quantity = table.Column<int>(type: "INTEGER", nullable: false),
                    AddOrExclude = table.Column<bool>(type: "INTEGER", nullable: false),
                    ZipMaterialFk = table.Column<Guid>(type: "TEXT", nullable: false),
                    OptionZipFk = table.Column<Guid>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ZipColection", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ZipColection_OptionZip_OptionZipFk",
                        column: x => x.OptionZipFk,
                        principalTable: "OptionZip",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_ZipColection_ZipMaterial_ZipMaterialFk",
                        column: x => x.ZipMaterialFk,
                        principalTable: "ZipMaterial",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Conf_RuleCondition",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    RuleFk = table.Column<Guid>(type: "TEXT", nullable: false),
                    ParentParamFK = table.Column<Guid>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Conf_RuleCondition", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Conf_RuleCondition_Conf_Param_ParentParamFK",
                        column: x => x.ParentParamFK,
                        principalTable: "Conf_Param",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Conf_RuleCondition_Conf_Rule_RuleFk",
                        column: x => x.RuleFk,
                        principalTable: "Conf_Rule",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateIndex(
                name: "IX_Conf_Param_TypeParamFK",
                table: "Conf_Param",
                column: "TypeParamFK");

            migrationBuilder.CreateIndex(
                name: "IX_Conf_Rule_SelectParamFK",
                table: "Conf_Rule",
                column: "SelectParamFK",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Conf_RuleCondition_ParentParamFK",
                table: "Conf_RuleCondition",
                column: "ParentParamFK");

            migrationBuilder.CreateIndex(
                name: "IX_Conf_RuleCondition_RuleFk",
                table: "Conf_RuleCondition",
                column: "RuleFk");

            migrationBuilder.CreateIndex(
                name: "IX_Conf_TypeParam_TypeValueFK",
                table: "Conf_TypeParam",
                column: "TypeValueFK");

            migrationBuilder.CreateIndex(
                name: "IX_Configuration_PriceTypeFk",
                table: "Configuration",
                column: "PriceTypeFk");

            migrationBuilder.CreateIndex(
                name: "IX_Configuration_ProductName",
                table: "Configuration",
                column: "ProductName",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_OptionName_OptionTypeFk_Name",
                table: "OptionName",
                columns: new[] { "OptionTypeFk", "Name" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_OptionType_Name",
                table: "OptionType",
                column: "Name",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_OptionZip_Designation",
                table: "OptionZip",
                column: "Designation",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_OptionZip_OptionNameFk",
                table: "OptionZip",
                column: "OptionNameFk");

            migrationBuilder.CreateIndex(
                name: "IX_PossibleConfiguration_ConfigurationFk",
                table: "PossibleConfiguration",
                column: "ConfigurationFk");

            migrationBuilder.CreateIndex(
                name: "IX_PossibleConfiguration_OptionZipFk",
                table: "PossibleConfiguration",
                column: "OptionZipFk");

            migrationBuilder.CreateIndex(
                name: "IX_PriceType_PriceTypeNumber",
                table: "PriceType",
                column: "PriceTypeNumber",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_ZipColection_OptionZipFk_ZipMaterialFk",
                table: "ZipColection",
                columns: new[] { "OptionZipFk", "ZipMaterialFk" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_ZipColection_ZipMaterialFk",
                table: "ZipColection",
                column: "ZipMaterialFk");

            migrationBuilder.CreateIndex(
                name: "IX_ZipMaterial_Designation",
                table: "ZipMaterial",
                column: "Designation",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Conf_RuleCondition");

            migrationBuilder.DropTable(
                name: "PossibleConfiguration");

            migrationBuilder.DropTable(
                name: "TransformerView");

            migrationBuilder.DropTable(
                name: "ZipColection");

            migrationBuilder.DropTable(
                name: "Conf_Rule");

            migrationBuilder.DropTable(
                name: "Configuration");

            migrationBuilder.DropTable(
                name: "OptionZip");

            migrationBuilder.DropTable(
                name: "ZipMaterial");

            migrationBuilder.DropTable(
                name: "Conf_Param");

            migrationBuilder.DropTable(
                name: "PriceType");

            migrationBuilder.DropTable(
                name: "OptionName");

            migrationBuilder.DropTable(
                name: "Conf_TypeParam");

            migrationBuilder.DropTable(
                name: "OptionType");

            migrationBuilder.DropTable(
                name: "Conf_TypeValue");
        }
    }
}
