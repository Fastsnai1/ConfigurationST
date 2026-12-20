using Svel.ConfigurationST.Core.Configurator;
using Svel.ConfigurationST.Entities.Configurator.OptionsConstructor;
using Svel.Integration.Zacazchik.Models;
using Xunit;

namespace Svel.ConfigurationST.Core.Tests.Configurator;

/// <summary>
/// Тесты серверной валидации конфигурации: проверка полноты конфигурации
/// по обязательным опциям ОВ и правил добавления/исключения опций.
/// </summary>
public class ConfiguratorActionTests
{
    private static Configuration ConfigWithOption(string typeName, bool addOrExclude)
    {
        var optionType = new OptionType { Id = Guid.NewGuid(), Name = typeName, IsBool = true };
        var optionName = new OptionName
        {
            Id = Guid.NewGuid(),
            Name = "Тестовая опция",
            OptionType = optionType,
            OptionTypeFk = optionType.Id,
        };
        var optionZip = new OptionZip
        {
            Id = Guid.NewGuid(),
            Name = "Тестовый ЗИП",
            Designation = "T-1",
            OptionName = optionName,
            OptionNameFk = optionName.Id,
        };
        var conf = new Configuration { Id = Guid.NewGuid(), ProductName = "Тест" };
        conf.PossibleConfigurations = new List<PossibleConfiguration>
        {
            new()
            {
                Id = Guid.NewGuid(),
                AddOrExclude = addOrExclude,
                Configuration = conf,
                ConfigurationFk = conf.Id,
                OptionZip = optionZip,
                OptionZipFk = optionZip.Id,
            },
        };
        return conf;
    }

    private static Configuration EmptyConfig() =>
        new() { Id = Guid.NewGuid(), ProductName = "Тест", PossibleConfigurations = new List<PossibleConfiguration>() };

    [Fact]
    public void IsFullConfiguration_OVHasRinks_ConfHasRinks_ReturnsTrue()
    {
        var view = new TransformerView { Rinks = true };
        var conf = ConfigWithOption("Катки", addOrExclude: true);
        Assert.True(ConfiguratorAction.IsFullConfiguration(conf, view));
    }

    [Fact]
    public void IsFullConfiguration_OVHasRinks_ConfWithoutRinks_ReturnsFalse()
    {
        var view = new TransformerView { Rinks = true };
        var conf = EmptyConfig();
        Assert.False(ConfiguratorAction.IsFullConfiguration(conf, view));
    }

    [Fact]
    public void IsFullConfiguration_OVHasFuse_ConfWithoutFuse_ReturnsFalse()
    {
        var view = new TransformerView { Fuse = true };
        var conf = EmptyConfig();
        Assert.False(ConfiguratorAction.IsFullConfiguration(conf, view));
    }

    [Fact]
    public void IsFullConfiguration_OVWithoutSpecials_ConfEmpty_ReturnsTrue()
    {
        var view = new TransformerView(); // ни каток, ни ОПН, ни виброгасителей, ни предохранителя
        var conf = EmptyConfig();
        Assert.True(ConfiguratorAction.IsFullConfiguration(conf, view));
    }

    [Fact]
    public void CanItBeAddOrExcluded_OVAlreadyHasRinks_AddDirection_ReturnsFalse()
    {
        // ОВ уже содержит катки: направление «добавить» блокируется —
        // конфигурация не должна дублировать опцию, уже имеющуюся в ОВ
        var view = new TransformerView { Rinks = true };
        var conf = ConfigWithOption("Катки", addOrExclude: true);
        var option = conf.PossibleConfigurations!.First();
        Assert.False(ConfiguratorAction.CanItBeAddOrExcluded(option, view));
    }

    [Fact]
    public void CanItBeAddOrExcluded_OVAlreadyHasRinks_ExcludeDirection_ReturnsTrue()
    {
        // ОВ содержит катки: направление «исключить» разрешено —
        // снимается лишняя опция, фактически присутствующая в ОВ
        var view = new TransformerView { Rinks = true };
        var conf = ConfigWithOption("Катки", addOrExclude: false);
        var option = conf.PossibleConfigurations!.First();
        Assert.True(ConfiguratorAction.CanItBeAddOrExcluded(option, view));
    }

    [Fact]
    public void GetErrMessageAddOrEx_Add_DescribesExistingOption()
    {
        var msg = ConfiguratorAction.GetErrMessageAddOrEx(addOrEx: true);
        Assert.Contains("уже есть в ОВ", msg);
    }

    [Fact]
    public void GetErrMessageAddOrEx_Exclude_DescribesMissingOption()
    {
        var msg = ConfiguratorAction.GetErrMessageAddOrEx(addOrEx: false);
        Assert.Contains("Нельзя исключить", msg);
    }
}
