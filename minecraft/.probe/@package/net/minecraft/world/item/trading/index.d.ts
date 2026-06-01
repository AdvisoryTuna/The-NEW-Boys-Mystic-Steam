import { $ItemLike_ } from "@package/net/minecraft/world/level";
import { $UnaryOperator_ } from "@package/java/util/function";
import { $SoundEvent } from "@package/net/minecraft/sounds";
import { $Holder_, $Holder } from "@package/net/minecraft/core";
import { $Codec } from "@package/com/mojang/serialization";
import { $ItemStack, $Item, $ItemStack_ } from "@package/net/minecraft/world/item";
import { $RegistryFriendlyByteBuf } from "@package/net/minecraft/network";
import { $Component_ } from "@package/net/minecraft/network/chat";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $DataComponentPredicate$Builder, $DataComponentPredicate } from "@package/net/minecraft/core/component";
import { $Record } from "@package/java/lang";
import { $ArrayList, $SequencedCollection } from "@package/java/util";
import { $StreamCodec } from "@package/net/minecraft/network/codec";

declare module "@package/net/minecraft/world/item/trading" {
    export class $MerchantOffer {
        getUses(): number;
        copy(): $MerchantOffer;
        getResult(): $ItemStack;
        take(arg0: $ItemStack_, arg1: $ItemStack_): boolean;
        resetUses(): void;
        satisfiedBy(arg0: $ItemStack_, arg1: $ItemStack_): boolean;
        static createFromStream(arg0: $RegistryFriendlyByteBuf): $MerchantOffer;
        isOutOfStock(): boolean;
        setToOutOfStock(): void;
        resetSpecialPriceDiff(): void;
        addToSpecialPriceDiff(arg0: number): void;
        getDemand(): number;
        getCostA(): $ItemStack;
        getCostB(): $ItemStack;
        getMaxUses(): number;
        setSpecialPriceDiff(arg0: number): void;
        getSpecialPriceDiff(): number;
        assemble(): $ItemStack;
        getXp(): number;
        needsRestock(): boolean;
        updateDemand(): void;
        getBaseCostA(): $ItemStack;
        shouldRewardExp(): boolean;
        getPriceMultiplier(): number;
        getItemCostB(): ($ItemCost) | undefined;
        getItemCostA(): $ItemCost;
        increaseUses(): void;
        static CODEC: $Codec<$MerchantOffer>;
        static STREAM_CODEC: $StreamCodec<$RegistryFriendlyByteBuf, $MerchantOffer>;
        constructor(arg0: $ItemCost_, arg1: ($ItemCost_) | undefined, arg2: $ItemStack_, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number);
        constructor(arg0: $ItemCost_, arg1: $ItemStack_, arg2: number, arg3: number, arg4: number);
        constructor(arg0: $ItemCost_, arg1: ($ItemCost_) | undefined, arg2: $ItemStack_, arg3: number, arg4: number, arg5: number);
        constructor(arg0: $ItemCost_, arg1: ($ItemCost_) | undefined, arg2: $ItemStack_, arg3: number, arg4: number, arg5: number, arg6: number);
        get uses(): number;
        get result(): $ItemStack;
        get outOfStock(): boolean;
        get demand(): number;
        get costA(): $ItemStack;
        get costB(): $ItemStack;
        get maxUses(): number;
        get xp(): number;
        get baseCostA(): $ItemStack;
        get priceMultiplier(): number;
        get itemCostB(): ($ItemCost) | undefined;
        get itemCostA(): $ItemCost;
    }
    export class $MerchantOffers extends $ArrayList<$MerchantOffer> {
        copy(): $MerchantOffers;
        getRecipeFor(arg0: $ItemStack_, arg1: $ItemStack_, arg2: number): $MerchantOffer;
        reversed(): $SequencedCollection<$MerchantOffer>;
        static CODEC: $Codec<$MerchantOffers>;
        static STREAM_CODEC: $StreamCodec<$RegistryFriendlyByteBuf, $MerchantOffers>;
        constructor();
    }
    export class $Merchant {
    }
    export interface $Merchant {
        canRestock(): boolean;
        overrideXp(arg0: number): void;
        getNotifyTradeSound(): $SoundEvent;
        getOffers(): $MerchantOffers;
        isClientSide(): boolean;
        getVillagerXp(): number;
        openTradingScreen(arg0: $Player, arg1: $Component_, arg2: number): void;
        setTradingPlayer(arg0: $Player): void;
        getTradingPlayer(): $Player;
        showProgressBar(): boolean;
        overrideOffers(arg0: $MerchantOffers): void;
        notifyTradeUpdated(arg0: $ItemStack_): void;
        notifyTrade(arg0: $MerchantOffer): void;
        get notifyTradeSound(): $SoundEvent;
        get offers(): $MerchantOffers;
        get clientSide(): boolean;
        get villagerXp(): number;
    }
    export class $ItemCost extends $Record {
        test(arg0: $ItemStack_): boolean;
        count(): number;
        item(): $Holder<$Item>;
        components(): $DataComponentPredicate;
        itemStack(): $ItemStack;
        withComponents(arg0: $UnaryOperator_<$DataComponentPredicate$Builder>): $ItemCost;
        static CODEC: $Codec<$ItemCost>;
        static OPTIONAL_STREAM_CODEC: $StreamCodec<$RegistryFriendlyByteBuf, ($ItemCost) | undefined>;
        static STREAM_CODEC: $StreamCodec<$RegistryFriendlyByteBuf, $ItemCost>;
        constructor(arg0: $Holder_<$Item>, arg1: number, arg2: $DataComponentPredicate, arg3: $ItemStack_);
        constructor(arg0: $Holder_<$Item>, arg1: number, arg2: $DataComponentPredicate);
        constructor(arg0: $ItemLike_, arg1: number);
        constructor(arg0: $ItemLike_);
    }
    /**
     * Values that may be interpreted as {@link $ItemCost}.
     */
    export type $ItemCost_ = { itemStack?: $ItemStack_, components?: $DataComponentPredicate, count?: number, item?: $Holder_<$Item>,  } | [itemStack?: $ItemStack_, components?: $DataComponentPredicate, count?: number, item?: $Holder_<$Item>, ];
}
