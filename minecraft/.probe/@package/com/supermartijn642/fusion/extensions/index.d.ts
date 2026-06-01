import { $TextureType } from "@package/com/supermartijn642/fusion/api/texture";
import { $Triple, $Triple_ } from "@package/com/supermartijn642/fusion/util";
import { $FusionModelPart } from "@package/com/supermartijn642/fusion/entity/model";
import { $FusionPackMetadata } from "@package/com/supermartijn642/fusion/resources";
import { $RenderType } from "@package/net/minecraft/client/renderer";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $ModelPart } from "@package/net/minecraft/client/model/geom";
import { $ModelInstance } from "@package/com/supermartijn642/fusion/api/model";
import { $List, $List_ } from "@package/java/util";
import { $Object } from "@package/java/lang";
import { $Pair } from "@package/com/supermartijn642/fusion/api/util";

declare module "@package/com/supermartijn642/fusion/extensions" {
    export class $PackResourcesExtension {
    }
    export interface $PackResourcesExtension {
        setFusionOverridesFolder(folder: string): void;
        set fusionOverridesFolder(value: string);
    }
    /**
     * Values that may be interpreted as {@link $PackResourcesExtension}.
     */
    export type $PackResourcesExtension_ = ((folder: string) => void);
    export class $EntityRendererExtension {
    }
    export interface $EntityRendererExtension {
        getFusionModelParts(): $List<$FusionModelPart>;
        setFusionModelParts(parts: $List_<$FusionModelPart>): void;
    }
    export class $EntityExtension {
    }
    export interface $EntityExtension {
        setFusionModel(layerIndex: number, model: $Triple_<$ModelPart, $ResourceLocation_, number>): void;
        getFusionModel(layerIndex: number): $Triple<$ModelPart, $ResourceLocation, number>;
        shouldFusionRecomputeModel(layerIndex: number): boolean;
        markFusionRecomputeModels(): void;
    }
    export class $BlockModelExtension {
    }
    export interface $BlockModelExtension {
        setFusionModel(model: $ModelInstance<never>): void;
        getFusionModel(): $ModelInstance<never>;
    }
    export class $PackExtension {
    }
    export interface $PackExtension {
        getFusionMetadata(): $FusionPackMetadata;
        get fusionMetadata(): $FusionPackMetadata;
    }
    /**
     * Values that may be interpreted as {@link $PackExtension}.
     */
    export type $PackExtension_ = (() => $FusionPackMetadata);
    export class $TextureAtlasSpriteExtension {
    }
    export interface $TextureAtlasSpriteExtension {
        getFusionTextureType(): $TextureType<never>;
        setFusionTextureType(type: $TextureType<never>): void;
    }
    export class $BufferSourceExtension {
    }
    export interface $BufferSourceExtension {
        fusionGetLastRenderType(): $RenderType;
    }
    /**
     * Values that may be interpreted as {@link $BufferSourceExtension}.
     */
    export type $BufferSourceExtension_ = (() => $RenderType);
    export class $SpriteContentsExtension {
    }
    export interface $SpriteContentsExtension {
        clearFusionTextureMetadata(): void;
        fusionTextureMetadata(): $Pair<$TextureType<$Object>, $Object>;
    }
}
