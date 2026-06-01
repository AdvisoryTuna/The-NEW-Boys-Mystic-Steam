import { $RelicTemplate, $IRelicItem, $IRelicItem_, $RelicComponent } from "@package/it/hurts/sskirillss/relics/api/relics";
import { $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $LivingEntity } from "@package/net/minecraft/world/entity";

declare module "@package/it/hurts/sskirillss/relics/api/relics/data" {
    export class $RelicData {
        getStack(): $ItemStack;
        getEntity(): $LivingEntity;
        getComponent(): $RelicComponent;
        calculateProgress(): number;
        getTemplate(): $RelicTemplate;
        isFlawless(): boolean;
        calculateMaxLevel(): number;
        getLevelingData(): $LevelingData;
        getStatisticData(): $RelicStatisticData;
        getAbilitiesData(): $AbilitiesData;
        isVisuallyFlawless(): boolean;
        setComponent(arg0: $RelicComponent): void;
        isMaxLevel(): boolean;
        isMaxQuality(): boolean;
        calculateQuality(): number;
        getMaxQuality(): number;
        getRelic(): $IRelicItem;
        getOptionsData(): $RelicOptionsData;
        isMaxRank(): boolean;
        constructor(arg0: $IRelicItem_, arg1: $LivingEntity, arg2: $ItemStack_);
        get stack(): $ItemStack;
        get entity(): $LivingEntity;
        get template(): $RelicTemplate;
        get flawless(): boolean;
        get levelingData(): $LevelingData;
        get statisticData(): $RelicStatisticData;
        get abilitiesData(): $AbilitiesData;
        get visuallyFlawless(): boolean;
        get maxLevel(): boolean;
        get relic(): $IRelicItem;
        get optionsData(): $RelicOptionsData;
        get maxRank(): boolean;
    }
}
