import { $DeferredHolder, $DeferredRegister } from "@package/net/neoforged/neoforge/registries";
import { $RegisterBrewingRecipesEvent } from "@package/net/neoforged/neoforge/event/brewing";
import { $IEventBus } from "@package/net/neoforged/bus/api";
import { $Potion } from "@package/net/minecraft/world/item/alchemy";

declare module "@package/io/redspace/ironsspellbooks/registries" {
    export class $PotionRegistry {
        static register(arg0: $IEventBus): void;
        static addRecipes(arg0: $RegisterBrewingRecipesEvent): void;
        static POTIONS: $DeferredRegister<$Potion>;
        static INSTANT_MANA_ONE: $DeferredHolder<$Potion, $Potion>;
        static INSTANT_MANA_TWO: $DeferredHolder<$Potion, $Potion>;
        static INSTANT_MANA_FOUR: $DeferredHolder<$Potion, $Potion>;
        static INSTANT_MANA_THREE: $DeferredHolder<$Potion, $Potion>;
        constructor();
    }
}
