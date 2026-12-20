using Svel.ConfigurationST.Core.Configurator;
using Svel.ConfigurationST.Entities.Configurator.OptionsConstructor;
using Xunit;

namespace Svel.ConfigurationST.Core.Tests.Configurator;

/// <summary>
/// Тесты расчётного модуля определения типа прайса: границы мощности,
/// классы энергоэффективности, материалы обмоток, напряжения,
/// пустые и нечисловые значения, разделение «некорректных данных»
/// и «корректной конфигурации вне прайсов».
/// </summary>
public class PriceTypeResolverTests
{
    private static readonly PriceType[] Prices = new PriceType[]
    {
        new() { Id = Guid.NewGuid(), PriceTypeNumber = 1, Name = "СТ.Price-1.КлассС.Алюминий", IsActive = true },
        new() { Id = Guid.NewGuid(), PriceTypeNumber = 2, Name = "СТ.Price-2.КлассС.Медь", IsActive = true },
        new() { Id = Guid.NewGuid(), PriceTypeNumber = 3, Name = "СТ.Price-3.20кВ", IsActive = true },
        new() { Id = Guid.NewGuid(), PriceTypeNumber = 4, Name = "СТ.Price-4.Медь", IsActive = true },
        new() { Id = Guid.NewGuid(), PriceTypeNumber = 5, Name = "СТ.Price-5.Прочие", IsActive = true },
    };

    private static PriceTypeResolver Create() => new(Prices);

    private static Configuration Cfg(
        string cls = "",
        string material = "Cu",
        string voltage = "10",
        string power = "1000",
        string typeReg = "ПБВ",
        string regulation = "Регулятор2x2,5",
        int phases = 3) => new()
        {
            Id = Guid.NewGuid(),
            ProductName = "Тестовый трансформатор",
            ClassEffect = cls,
            WindingsMaterialFull = material,
            VoltagePrimary = voltage,
            Power = power,
            TypeReg = typeReg,
            RegulationFull = regulation,
            PhasesQuantity = phases,
        };

    // --- классы и материалы ---

    [Fact]
    public void ClassC_Aluminum_ReturnsPrice1()
    {
        var r = Create();
        Assert.Equal(1, r.DeterminePriceType(Cfg(cls: "Класс С", material: "Al")));
    }

    [Fact]
    public void ClassC_Copper_ReturnsPrice2()
    {
        var r = Create();
        Assert.Equal(2, r.DeterminePriceType(Cfg(cls: "Класс С", material: "Cu")));
    }

    [Fact]
    public void ClassD_AnyMaterial_ReturnsPrice2()
    {
        var r = Create();
        Assert.Equal(2, r.DeterminePriceType(Cfg(cls: "Класс D", material: "Al")));
        Assert.Equal(2, r.DeterminePriceType(Cfg(cls: "Класс D", material: "Cu")));
    }

    // --- напряжение20 кВ ---

    [Fact]
    public void NotClassC_20kV_Aluminum_ReturnsPrice3()
    {
        var r = Create();
        Assert.Equal(3, r.DeterminePriceType(Cfg(material: "Al", voltage: "20", power: "2500")));
    }

    [Fact]
    public void NotClassC_20kV_Copper_PowerAtBoundary160_ReturnsPrice3()
    {
        var r = Create();
        Assert.Equal(3, r.DeterminePriceType(Cfg(material: "Cu", voltage: "20", power: "160")));
    }

    [Fact]
    public void NotClassC_20kV_Copper_PowerAbove160_ReturnsMinusOne_AsCorrectConfigOutsidePrices()
    {
        var r = Create();
        var n = r.DeterminePriceType(Cfg(material: "Cu", voltage: "20", power: "160,1"));
        Assert.Equal(-1, n);
        Assert.Contains("не отнесена ни к одному прайсу", r.GetErrorsMessage());
    }

    // --- напряжения6/6,3/10/10,5 кВ ---

    [Fact]
    public void NotClassC_10kV_Copper_ReturnsPrice4()
    {
        var r = Create();
        Assert.Equal(4, r.DeterminePriceType(Cfg(material: "Cu", voltage: "10", power: "1000")));
    }

    [Fact]
    public void NotClassC_63kVWithComma_ReturnsPrice4()
    {
        var r = Create();
        Assert.Equal(4, r.DeterminePriceType(Cfg(material: "Cu", voltage: "6,3", power: "630")));
    }

    [Fact]
    public void NotClassC_105kV_ReturnsPrice4()
    {
        var r = Create();
        Assert.Equal(4, r.DeterminePriceType(Cfg(material: "Cu", voltage: "10.5", power: "630")));
    }

    // --- материал Cu/Al и границы мощности160 ---

    [Fact]
    public void NotClassC_10kV_CuAl_PowerBelow160_ReturnsPrice5()
    {
        var r = Create();
        Assert.Equal(5, r.DeterminePriceType(Cfg(material: "Cu/Al", voltage: "10", power: "100")));
    }

    [Fact]
    public void NotClassC_10kV_CuAl_Power200_ReturnsMinusOne_AsCorrectConfigOutsidePrices()
    {
        var r = Create();
        var n = r.DeterminePriceType(Cfg(material: "Cu/Al", voltage: "10", power: "200"));
        Assert.Equal(-1, n);
        Assert.Contains("не отнесена ни к одному прайсу", r.GetErrorsMessage());
    }

    [Fact]
    public void NotClassC_10kV_Aluminum_PowerAtBoundary160_ReturnsPrice5()
    {
        var r = Create();
        Assert.Equal(5, r.DeterminePriceType(Cfg(material: "Al", voltage: "10", power: "160")));
    }

    [Fact]
    public void NotClassC_10kV_Aluminum_Power159_ReturnsMinusOne()
    {
        var r = Create();
        Assert.Equal(-1, r.DeterminePriceType(Cfg(material: "Al", voltage: "10", power: "159")));
    }

    // --- некорректные данные: пустые и нечисловые значения ---

    [Fact]
    public void NonNumericPower_ReturnsMinusOne_WithDiagnostic()
    {
        var r = Create();
        var n = r.DeterminePriceType(Cfg(power: "abc"));
        Assert.Equal(-1, n);
        Assert.Contains("Некорректные данные", r.GetErrorsMessage());
        Assert.Contains("не является числом", r.GetErrorsMessage());
    }

    [Fact]
    public void EmptyPower_ReturnsMinusOne_WithDiagnostic()
    {
        var r = Create();
        var n = r.DeterminePriceType(Cfg(power: ""));
        Assert.Equal(-1, n);
        Assert.Contains("не заполнено", r.GetErrorsMessage());
    }

    [Fact]
    public void NonNumericVoltagePrimary_ReturnsMinusOne_WithDiagnostic()
    {
        var r = Create();
        var n = r.DeterminePriceType(Cfg(voltage: "10/11"));
        Assert.Equal(-1, n);
        Assert.Contains("VoltagePrimary", r.GetErrorsMessage());
    }

    [Fact]
    public void EmptyVoltagePrimary_ReturnsMinusOne_WithDiagnostic()
    {
        var r = Create();
        var n = r.DeterminePriceType(Cfg(voltage: ""));
        Assert.Equal(-1, n);
        Assert.Contains("не заполнено", r.GetErrorsMessage());
    }

    [Fact]
    public void WrongRegulationType_ReturnsMinusOne_WithDiagnostic()
    {
        var r = Create();
        var n = r.DeterminePriceType(Cfg(typeReg: "ХХХ"));
        Assert.Equal(-1, n);
        Assert.Contains("TypeReg", r.GetErrorsMessage());
    }

    [Fact]
    public void WrongRegulationFull_ReturnsMinusOne_WithDiagnostic()
    {
        var r = Create();
        var n = r.DeterminePriceType(Cfg(regulation: "Обычный регулятор"));
        Assert.Equal(-1, n);
        Assert.Contains("RegulationFull", r.GetErrorsMessage());
    }

    [Fact]
    public void WrongPhasesQuantity_ReturnsMinusOne_WithDiagnostic()
    {
        var r = Create();
        var n = r.DeterminePriceType(Cfg(phases: 2));
        Assert.Equal(-1, n);
        Assert.Contains("PhasesQuantity", r.GetErrorsMessage());
    }

    // --- разделение «некорректные данные» / «вне прайсов» ---

    [Fact]
    public void InvalidDataMessageDiffersFromOutsidePricesMessage()
    {
        var r1 = Create();
        r1.DeterminePriceType(Cfg(power: "abc"));
        Assert.StartsWith("Некорректные данные", r1.GetErrorsMessage());

        var r2 = Create();
        r2.DeterminePriceType(Cfg(material: "Cu/Al", voltage: "10", power: "200"));
        Assert.StartsWith("Корректная конфигурация", r2.GetErrorsMessage());
    }

    // --- наименование прайса ---

    [Fact]
    public void GetPriceName_ReturnsPriceName_ForValidConfig()
    {
        var r = Create();
        var name = r.GetPriceName(Cfg(cls: "Класс С", material: "Al"));
        Assert.Equal("СТ.Price-1.КлассС.Алюминий", name);
    }

    [Fact]
    public void GetPriceName_ReturnsNotMatched_ForInvalidConfig()
    {
        var r = Create();
        var name = r.GetPriceName(Cfg(power: "abc"));
        Assert.Equal("Не соответствует ни одному прайсу", name);
    }
}
