import { $Holder_, $HolderSet_, $Holder, $RegistryAccess, $HolderSet } from "@package/net/minecraft/core";
import { $Codec } from "@package/com/mojang/serialization";
import { $RegistryFriendlyByteBuf } from "@package/net/minecraft/network";
import { RegistryMarked, RegistryTypes } from "@special/types";
import { $Component, $Component_ } from "@package/net/minecraft/network/chat";
import { $Biome } from "@package/net/minecraft/world/level/biome";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $WeightedEntry, $Weight } from "@package/net/minecraft/util/random";
import { $Record } from "@package/java/lang";
import { $RandomSource } from "@package/net/minecraft/util";
import { $StreamCodec } from "@package/net/minecraft/network/codec";

declare module "@package/com/teamabnormals/upgrade_aquatic/common/entity/animal" {
    export interface $PikeVariant extends RegistryMarked<RegistryTypes.UpgradeAquaticPikeVariantTag, RegistryTypes.UpgradeAquaticPikeVariant> {}
    export class $PikeVariant extends $Record implements $WeightedEntry {
        size(): number;
        description(): $Component;
        assetId(): $ResourceLocation;
        weight(): number;
        getWeight(): $Weight;
        biomes(): ($HolderSet<$Biome>) | undefined;
        static getSpawnVariant(arg0: $RegistryAccess, arg1: $Holder_<$Biome>, arg2: boolean, arg3: $RandomSource): $Holder<$PikeVariant>;
        glowAssetId(): ($ResourceLocation) | undefined;
        static CODEC: $Codec<$Holder<$PikeVariant>>;
        static DIRECT_CODEC: $Codec<$PikeVariant>;
        static DIRECT_STREAM_CODEC: $StreamCodec<$RegistryFriendlyByteBuf, $PikeVariant>;
        static STREAM_CODEC: $StreamCodec<$RegistryFriendlyByteBuf, $Holder<$PikeVariant>>;
        constructor(assetId: $ResourceLocation_, description: $Component_, size: number, weight: number, biomes: ($HolderSet_<$Biome>) | undefined, glowAssetId: ($ResourceLocation_) | undefined);
    }
    /**
     * Values that may be interpreted as {@link $PikeVariant}.
     */
    export type $PikeVariant_ = RegistryTypes.UpgradeAquaticPikeVariant | { weight?: number, glowAssetId?: ($ResourceLocation_) | undefined, biomes?: ($HolderSet_<$Biome>) | undefined, description?: $Component_, assetId?: $ResourceLocation_, size?: number,  } | [weight?: number, glowAssetId?: ($ResourceLocation_) | undefined, biomes?: ($HolderSet_<$Biome>) | undefined, description?: $Component_, assetId?: $ResourceLocation_, size?: number, ];
}
