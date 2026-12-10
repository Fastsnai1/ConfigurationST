using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Svel.ConfigurationST.Entities.Configurator.OptionsConstructor;

namespace Svel.ConfigurationST.Core.Configurator
{
    /// <summary>
    /// Сервис определения типа прайса для конфигурации трансформатора.
    /// Работает на основе справочника PriceType (5 фиксированных записей).
    /// </summary>
    public interface IPriceTypeResolver
    {
        /// <summary>
        /// Определяет номер прайса (1-5) для заданной конфигурации.
        /// Возвращает -1, если конфигурация не соответствует базовым критериям 
        /// ни одного прайса (не ПБВ, спецсимволы в напряжениях, не 3 фазы и т.д.).
        /// </summary>
        /// <param name="config">Конфигурация трансформатора.</param>
        /// <returns>Номер прайса (1-5) или -1 для невалидных конфигов.</returns>
        int DeterminePriceType(Configuration config);

        /// <summary>
        /// Возвращает запись справочника PriceType по номеру прайса (1-5).
        /// Возвращает null для невалидных номеров (включая -1) или неактивных записей.
        /// </summary>
        /// <param name="priceNumber">Номер прайса (1-5).</param>
        /// <returns>Запись PriceType или null.</returns>
        PriceType? GetPriceTypeByNumber(int priceNumber);

        /// <summary>
        /// Возвращает фиксированное название прайса для конфигурации.
        /// Для невалидных конфигураций (тип -1) возвращает строку-маркер.
        /// </summary>
        /// <param name="config">Конфигурация трансформатора.</param>
        /// <returns>Название прайса (например, "СТ.Price-3.А.3ф.Al.20кВ.50.ПБВ.2x2,5") 
        /// или "Не соответствует ни одному прайсу".</returns>
        string GetPriceName(Configuration config);
    }
}