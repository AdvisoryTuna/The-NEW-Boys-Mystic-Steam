import { $RelicTemplate } from "@package/it/hurts/sskirillss/relics/api/relics";
import { $ItemStack_ } from "@package/net/minecraft/world/item";
import { $LivingEntity } from "@package/net/minecraft/world/entity";
import { $RelicEvent } from "@package/it/hurts/sskirillss/relics/api/events/relic/base";
export * as leveling from "@package/it/hurts/sskirillss/relics/api/events/relic/leveling";
export * as base from "@package/it/hurts/sskirillss/relics/api/events/relic/base";
export * as abilities from "@package/it/hurts/sskirillss/relics/api/events/relic/abilities";

declare module "@package/it/hurts/sskirillss/relics/api/events/relic" {
    export class $GatherRelicTemplateEvent extends $RelicEvent {
        getTemplate(): $RelicTemplate;
        setTemplate(arg0: $RelicTemplate): void;
        constructor(arg0: $LivingEntity, arg1: $ItemStack_, arg2: $RelicTemplate);
    }
}
