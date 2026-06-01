import { $DefaultConstructorMarker } from "@package/kotlin/jvm/internal";
import { $RegistryAccess } from "@package/net/minecraft/core";
import { $Codec } from "@package/com/mojang/serialization";
import { $WrittenBookContent } from "@package/net/minecraft/world/item/component";
import { RegistryTypes, RegistryMarked } from "@special/types";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $Optional } from "@package/java/util";
import { $Object } from "@package/java/lang";

declare module "@package/dev/hybridlabs/aquatic/block" {
    export class $SeaMessage {
        getId(arg0: $RegistryAccess): $ResourceLocation;
        copy(arg0: string, arg1: boolean, arg2: boolean, arg3: (string) | undefined): $SeaMessage;
        getWrittenBookContent(): $WrittenBookContent;
        getAuthor(): (string) | undefined;
        getTranslationKey(): string;
        component2(): boolean;
        component1(): string;
        static copy$default(arg0: $SeaMessage_, arg1: string, arg2: boolean, arg3: boolean, arg4: $Optional<any>, arg5: number, arg6: $Object): $SeaMessage;
        component3(): boolean;
        component4(): (string) | undefined;
        static access$getCODEC$cp(): $Codec<any>;
        getHasTitle(): boolean;
        getInfinite(): boolean;
        static Companion: $SeaMessage$Companion;
        constructor(arg0: string, arg1: boolean, arg2: boolean, arg3: (string) | undefined);
        get writtenBookContent(): $WrittenBookContent;
        get author(): (string) | undefined;
        get translationKey(): string;
        get hasTitle(): boolean;
        get infinite(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $SeaMessage}.
     */
    export type $SeaMessage_ = RegistryTypes.Hybrid-aquaticSeaMessage;
    export class $SeaMessage$Companion {
        getCODEC(): $Codec<$SeaMessage>;
        constructor(arg0: $DefaultConstructorMarker);
        get CODEC(): $Codec<$SeaMessage>;
    }
    export interface $SeaMessage extends RegistryMarked<RegistryTypes.Hybrid-aquaticSeaMessageTag, RegistryTypes.Hybrid-aquaticSeaMessage> {}
}
