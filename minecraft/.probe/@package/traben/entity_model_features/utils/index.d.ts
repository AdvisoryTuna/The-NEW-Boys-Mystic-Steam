import { $WolfModel } from "@package/net/minecraft/client/model";
import { $ETFEntity } from "@package/traben/entity_texture_features/utils";
import { $LayerDefinition } from "@package/net/minecraft/client/model/geom/builders";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $ModelLayerLocation } from "@package/net/minecraft/client/model/geom";
import { $Map_, $Map } from "@package/java/util";
import { $Vec3 } from "@package/net/minecraft/world/phys";
import { $EMFModelPartRoot } from "@package/traben/entity_model_features/models/parts";
import { $Wolf } from "@package/net/minecraft/world/entity/animal";

declare module "@package/traben/entity_model_features/utils" {
    export class $IEMFTextureSizeSupplier {
    }
    export interface $IEMFTextureSizeSupplier {
        emf$getTextureSize(): number[];
        emf$setTextureSize(arg0: number[]): void;
    }
    export class $IEMFCustomModelHolder {
    }
    export interface $IEMFCustomModelHolder {
        emf$setModel(arg0: $EMFModelPartRoot): void;
        emf$getModel(): $EMFModelPartRoot;
        emf$hasModel(): boolean;
    }
    export class $EMFEntity {
    }
    export interface $EMFEntity extends $ETFEntity {
        emf$isAlive(): boolean;
        emf$isSprinting(): boolean;
        emf$isOnFire(): boolean;
        emf$getVelocity(): $Vec3;
        emf$getPitch(): number;
        emf$isSneaking(): boolean;
        emf$hasVehicle(): boolean;
        emf$getTypeString(): string;
        emf$getVariableMap(): $Map<string, number>;
        emf$isInLava(): boolean;
        emf$isOnGround(): boolean;
        emf$hasPassengers(): boolean;
        emf$isInvisible(): boolean;
        emf$isGlowing(): boolean;
        emf$prevPitch(): number;
        emf$getZ(): number;
        emf$getX(): number;
        emf$isWet(): boolean;
        emf$getYaw(): number;
        emf$prevY(): number;
        emf$prevX(): number;
        emf$prevZ(): number;
        emf$getY(): number;
        emf$age(): number;
        emf$isTouchingWater(): boolean;
    }
    export class $IEMFUnmodifiedLayerRootGetter {
    }
    export interface $IEMFUnmodifiedLayerRootGetter {
        emf$getUnmodifiedRoots(): $Map<$ModelLayerLocation, $LayerDefinition>;
    }
    /**
     * Values that may be interpreted as {@link $IEMFUnmodifiedLayerRootGetter}.
     */
    export type $IEMFUnmodifiedLayerRootGetter_ = (() => $Map_<$ModelLayerLocation, $LayerDefinition>);
    export class $IEMFWolfCollarHolder<T extends $Wolf> {
    }
    export interface $IEMFWolfCollarHolder<T extends $Wolf> {
        emf$setCollarModel(arg0: $WolfModel<T>): void;
        emf$hasCollarModel(): boolean;
        emf$getCollarModel(): $WolfModel<T>;
    }
    export class $EMFDirectoryHandler {
        static basic(filename: string): $EMFDirectoryHandler;
        packIndex(): number;
        getRelativeFilePossiblyEMFOverridden(jpmOrVariantFileNameWithSuffixAndFileType: string): $ResourceLocation;
        getRelativeDirectoryLocationNoValidation(fileName: string): string;
        static getDirectoryManagerOrNull(printing: boolean, namespace: string, modelFileName: string, suffixAndFileType: string): $EMFDirectoryHandler;
        getFileNameWithType(): string;
        getFinalFileLocation(): string;
        validForThisBase(propertiesOrSecond: $EMFDirectoryHandler): boolean;
        rawFileName: string;
        namespace: string;
        isSubFolder: boolean;
        get fileNameWithType(): string;
        get finalFileLocation(): string;
    }
    export class $IEMFCuboidDataSupplier {
    }
    export interface $IEMFCuboidDataSupplier {
        emf$getTextureUV(): number[];
        emf$getTextureXY(): number[];
        emf$getSizeAdd(): number[];
    }
}
