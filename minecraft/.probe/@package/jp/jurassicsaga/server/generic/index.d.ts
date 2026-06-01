import { $ResourceLocation, $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $Record } from "@package/java/lang";

declare module "@package/jp/jurassicsaga/server/generic" {
    export class $Versions$Version extends $Record {
        versionId(): number;
        resourceLocation(): $ResourceLocation;
        constructor(versionId: number, resourceLocation: $ResourceLocation_);
    }
    /**
     * Values that may be interpreted as {@link $Versions$Version}.
     */
    export type $Versions$Version_ = { versionId?: number, resourceLocation?: $ResourceLocation_,  } | [versionId?: number, resourceLocation?: $ResourceLocation_, ];
}
