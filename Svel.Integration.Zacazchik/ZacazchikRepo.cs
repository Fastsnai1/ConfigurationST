using Dapper;
using Oracle.ManagedDataAccess.Client;
using Svel.Integration.Zacazchik.Models;

namespace Svel.Integration.Zacazchik
{
    public class ZacazchikRepo : DefaultSqlRepo
    {
        public const string _connStrng = "Data Source=34-oracle-1:1521/orcl;User Id=OIT; Password=OIT2013;";

        //private const string path = "Server=34-oracle-1;Database=ora63.svel.ru;User ID=IndexCrm;Password=Crm2011;";
        public const string _query = "SELECT PR_TABLE AS SourceType, R_NOMER AS RequestNumber, ART_ID AS IpsId, CENA_EXP AS PriceValidPeriod, VID_COLOR AS RAL, CORR_PROT AS CorrosionProtection, LABOR AS LaborHours, OSOB AS SpecialConditions, SROK_KD_V AS DevelopmentTermKD, PREDV_CENA AS Price, CENA_DATE AS PriceIssueDate, CENA_EXP AS PriceValidityPeriod, DATE_REG AS DateReg, TYP_FAKT AS TypeTransformer,  NUMOV_FAKT AS NumberOV, TS AS NumberTS,CLASS_EFF_NAME AS ClassEffect, F AS Frequency, S AS Power, S_FULL AS PowerFull, U1 AS VoltagePrimary, U2 AS VoltageSecondary, GRUPPA_V AS GroupTrans, PHAS AS PhasesQuantity, SHEM_SOED_NAME AS ConnectionGroup, SHEM_SOED_ID AS ConnectionGroup_IdZK, MAT_OBM_ABBR AS WindingsMaterialHVW, MAT_OBM_ABBR2 AS WindingsMaterialLVW, MAT_OBM_FULL AS WindingsMaterialFull, VN_PROV_FULL, NN_PROV_FULL, VN_KOL_PAR AS ParallelCoilsQuanityHVW, NN_KOL_PAR AS ParallelCoilsQuanityLVW, VVOD_VN AS ExecutionHVW, VVOD_NN AS ExecutionLVW, VVOD_VN_ID AS ExecutionHVW_IdZK, VVOD_NN_ID AS ExecutionLVW_IdZK, UK, PXX, PKZ, IXX, IP, VID_REG_V AS TypeReg,KOL_STUP_UP AS PBV_steps_UP, TYP_BUKV AS Prefix, KOL_STUP_DOWN AS PBV_steps_DOWN, STUP AS PBV_percent, DIAP_REG as RegulationFull, L AS Length, B AS Width, H AS Height, LBH AS LWH, MASSA AS Wigth, BKT_V AS TypeBKT, BKT_ID AS TypeBKT_IdZK, PR_SHKAF_TZ AS ThermalProtectionCabinet,PR_PREDOHR AS Fuse,PR_OPN AS OPN,PR_KATKI AS Rinks,PR_VIBR AS VibrationIsolators,VID_VENTIL_CRM_CODE AS TypeOfVentilation, VID_VENTIL_NAME AS Ventilation, MASSA_MASLA AS WigthOil, KLYM_ISP AS ClimaticPerformance, PR_SHIN, SEYSM AS SeismicStability, KLN_FULL AS TemperatureClasscode, CATEG AS PlacementCategorycode, NUM_GH AS NumberGH, VID_PROD_TUID FROM  DT.OV_CT_REESTR_OIT_VIEW WHERE TS IS NOT NULL AND S IS NOT NULL AND VID_PROD_TUID != 67 AND MAT_OBM_FULL IS NOT NULL AND KLYM_ISP IS NOT NULL AND VVOD_VN IS NOT NULL AND VVOD_NN IS NOT NULL";

        public string _query50 = _query + " AND ROWNUM <= 50";

        public ZacazchikRepo() : base(_connStrng)
        {
            DbConn = new OracleConnection(_connStrng);
        }

        public async Task<IEnumerable<TransformerView>?> GetZakazchikView(string query = _query, string? filter1 = null)
        {
            //string query = "SELECT  DATE_REG AS DateReg, TYP_FAKT AS TypeTransformer,  NUMOV_FAKT AS NumberOV, TS AS NumberTS,CLASS_EFF_NAME AS ClassEffect, F AS Frequency, S AS Power, S_FULL AS PowerFull, U1 AS VoltagePrimary, U2 AS VoltageSecondary, GRUPPA_V AS GroupTrans, PHAS AS PhasesQuantity,SHEM_SOED_NAME AS ConnectionGroup, MAT_OBM_ABBR AS WindingsMaterialHVW, MAT_OBM_ABBR2 AS WindingsMaterialLVW, MAT_OBM_FULL AS WindingsMaterialFull, VN_PROV_FULL, NN_PROV_FULL, VN_KOL_PAR AS ParallelCoilsQuanityHVW, NN_KOL_PAR AS ParallelCoilsQuanityLVW,VVOD_VN,VVOD_NN, UK, PXX, PKZ, IXX, IP, VID_REG_V AS TypeReg,KOL_STUP_UP AS PBV_steps_UP, KOL_STUP_DOWN AS PBV_steps_DOWN, STUP AS PBV_percent, DIAP_REG as RegulationFull, L AS Length, B AS Width, H AS Height, LBH AS LWH, MASSA AS Wigth, BKT_V AS TypeBKT, PR_SHKAF_TZ AS ThermalProtectionCabinet,PR_PREDOHR AS Fuse,PR_OPN AS OPN,PR_KATKI AS Rinks,PR_VIBR AS VibrationIsolators,VID_VENTIL_CRM_CODE AS TypeOfVentilation, VID_VENTIL_NAME AS Ventilation, MASSA_MASLA AS WigthOil FROM  DT.OV_CT_OIT_VIEW WHERE TS IS NOT NULL AND S IS NOT NULL AND S_FULL IS NOT NULL";
            //string query = GetScriptFileContent("CT_OIT_view.sql");
            var proposalsQueryResult = await GetOpenedDbConnection()
                .QueryAsync<TransformerView>(query, new { filter1 });
            return proposalsQueryResult;
        }
    }
}