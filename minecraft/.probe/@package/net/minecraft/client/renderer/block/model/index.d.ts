import { $JsonDeserializationContext_, $JsonObject_, $JsonDeserializer, $Gson, $JsonElement_ } from "@package/com/google/gson";
import { $Either } from "@package/com/mojang/datafixers/util";
import { $LivingEntity } from "@package/net/minecraft/world/entity";
import { $BlockModelRotation, $ModelState, $BakedModel, $ModelBaker, $Material, $UnbakedModel } from "@package/net/minecraft/client/resources/model";
import { $List, $Map_, $List_, $Collection, $Map, $Set } from "@package/java/util";
import { $ClientLevel } from "@package/net/minecraft/client/multiplayer";
import { $Function_ } from "@package/java/util/function";
import { $Direction$Axis_, $Direction_, $Direction$Axis, $Direction } from "@package/net/minecraft/core";
import { $StateDefinition, $BlockState_, $BlockState } from "@package/net/minecraft/world/level/block/state";
import { $Type } from "@package/java/lang/reflect";
import { $ModelInstance } from "@package/com/supermartijn642/fusion/api/model";
import { $BakedQuadView } from "@package/net/caffeinemc/mods/sodium/client/model/quad";
import { $SpriteContents, $TextureAtlasSprite } from "@package/net/minecraft/client/renderer/texture";
import { $Enum, $Record, $RuntimeException } from "@package/java/lang";
import { $Reader } from "@package/java/io";
import { $BlockModelExtension } from "@package/com/supermartijn642/fusion/extensions";
import { $BlockGeometryBakingContext } from "@package/net/neoforged/neoforge/client/model/geometry";
import { $Logger } from "@package/org/slf4j";
import { $ItemStack_, $ItemDisplayContext_, $ItemDisplayContext } from "@package/net/minecraft/world/item";
import { $ImmutableList, $ImmutableMap } from "@package/com/google/common/collect";
import { $MultiPart } from "@package/net/minecraft/client/renderer/block/model/multipart";
import { $Stream } from "@package/java/util/stream";
import { $ExtraFaceData, $ExtraFaceData_ } from "@package/net/neoforged/neoforge/client/model";
import { $BakedQuadAccess } from "@package/malte0811/ferritecore/mixin/accessors";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $PoseStack } from "@package/com/mojang/blaze3d/vertex";
import { $ModelQuadFacing } from "@package/net/caffeinemc/mods/sodium/client/model/quad/properties";
import { $MutableObject } from "@package/org/apache/commons/lang3/mutable";
import { $Block_, $Block } from "@package/net/minecraft/world/level/block";
import { $Transformation } from "@package/com/mojang/math";
import { $Vector3f } from "@package/org/joml";
export * as multipart from "@package/net/minecraft/client/renderer/block/model/multipart";

declare module "@package/net/minecraft/client/renderer/block/model" {
    export class $BlockElement {
        getFaceData(): $ExtraFaceData;
        uvsByFace(arg0: $Direction_): number[];
        setFaceData(arg0: $ExtraFaceData_): void;
        rotation: $BlockElementRotation;
        shade: boolean;
        from: $Vector3f;
        to: $Vector3f;
        faces: $Map<$Direction, $BlockElementFace>;
        constructor(arg0: $Vector3f, arg1: $Vector3f, arg2: $Map_<$Direction_, $BlockElementFace_>, arg3: $BlockElementRotation_, arg4: boolean);
        constructor(arg0: $Vector3f, arg1: $Vector3f, arg2: $Map_<$Direction_, $BlockElementFace_>, arg3: $BlockElementRotation_, arg4: boolean, arg5: $ExtraFaceData_);
    }
    export class $BlockFaceUV {
        getV(arg0: number): number;
        getU(arg0: number): number;
        getReverseIndex(arg0: number): number;
        setMissingUv(arg0: number[]): void;
        uvs: number[];
        rotation: number;
        constructor(arg0: number[], arg1: number);
        set missingUv(value: number[]);
    }
    export class $FaceBakery {
        bakeQuad(arg0: $Vector3f, arg1: $Vector3f, arg2: $BlockElementFace_, arg3: $TextureAtlasSprite, arg4: $Direction_, arg5: $ModelState, arg6: $BlockElementRotation_, arg7: boolean): $BakedQuad;
        static calculateFacing(arg0: number[]): $Direction;
        static recomputeUVs(arg0: $BlockFaceUV, arg1: $Direction_, arg2: $Transformation): $BlockFaceUV;
        applyModelRotation(arg0: $Vector3f, arg1: $Transformation): void;
        static VERTEX_INT_SIZE: number;
        static UV_INDEX: number;
        static VERTEX_COUNT: number;
        constructor();
    }
    export class $ItemOverride$Predicate {
        getProperty(): $ResourceLocation;
        getValue(): number;
        constructor(arg0: $ResourceLocation_, arg1: number);
        get property(): $ResourceLocation;
        get value(): number;
    }
    export class $BlockModel$GuiLight extends $Enum<$BlockModel$GuiLight> {
        static values(): $BlockModel$GuiLight[];
        static valueOf(arg0: string): $BlockModel$GuiLight;
        static getByName(arg0: string): $BlockModel$GuiLight;
        lightLikeBlock(): boolean;
        getSerializedName(): string;
        static SIDE: $BlockModel$GuiLight;
        static FRONT: $BlockModel$GuiLight;
        get serializedName(): string;
    }
    /**
     * Values that may be interpreted as {@link $BlockModel$GuiLight}.
     */
    export type $BlockModel$GuiLight_ = "front" | "side";
    export class $BakedQuad implements $BakedQuadView, $BakedQuadAccess {
        getFlags(): number;
        getY(arg0: number): number;
        getNormalFace(): $ModelQuadFacing;
        getColor(arg0: number): number;
        isShade(): boolean;
        getTexV(arg0: number): number;
        getTexU(arg0: number): number;
        isTinted(): boolean;
        getFaceNormal(): number;
        getColorIndex(): number;
        getLightFace(): $Direction;
        getTintIndex(): number;
        getVertexNormal(arg0: number): number;
        getVertices(): number[];
        getDirection(): $Direction;
        getZ(arg0: number): number;
        getX(arg0: number): number;
        getSprite(): $TextureAtlasSprite;
        hasAmbientOcclusion(): boolean;
        getLight(arg0: number): number;
        hasAO(): boolean;
        hasShade(): boolean;
        getAccurateNormal(arg0: number): number;
        calculateNormal(): number;
        hasColor(): boolean;
        setVertices(arg0: number[]): void;
        tintIndex: number;
        vertices: number[];
        sprite: $TextureAtlasSprite;
        direction: $Direction;
        constructor(arg0: number[], arg1: number, arg2: $Direction_, arg3: $TextureAtlasSprite, arg4: boolean);
        constructor(arg0: number[], arg1: number, arg2: $Direction_, arg3: $TextureAtlasSprite, arg4: boolean, arg5: boolean);
        get flags(): number;
        get normalFace(): $ModelQuadFacing;
        get shade(): boolean;
        get tinted(): boolean;
        get faceNormal(): number;
        get colorIndex(): number;
        get lightFace(): $Direction;
    }
    export class $ItemOverride$Deserializer implements $JsonDeserializer<$ItemOverride> {
        deserialize(arg0: $JsonElement_, arg1: $Type, arg2: $JsonDeserializationContext_): $ItemOverride;
        getPredicates(arg0: $JsonObject_): $List<$ItemOverride$Predicate>;
        constructor();
    }
    export class $ItemTransforms {
        getTransform(arg0: $ItemDisplayContext_): $ItemTransform;
        hasTransform(arg0: $ItemDisplayContext_): boolean;
        static NO_TRANSFORMS: $ItemTransforms;
        head: $ItemTransform;
        firstPersonLeftHand: $ItemTransform;
        moddedTransforms: $ImmutableMap<$ItemDisplayContext, $ItemTransform>;
        firstPersonRightHand: $ItemTransform;
        thirdPersonRightHand: $ItemTransform;
        thirdPersonLeftHand: $ItemTransform;
        gui: $ItemTransform;
        ground: $ItemTransform;
        fixed: $ItemTransform;
        constructor(arg0: $ItemTransform, arg1: $ItemTransform, arg2: $ItemTransform, arg3: $ItemTransform, arg4: $ItemTransform, arg5: $ItemTransform, arg6: $ItemTransform, arg7: $ItemTransform, arg8: $ImmutableMap<$ItemDisplayContext_, $ItemTransform>);
        /**
         * @deprecated
         */
        constructor(arg0: $ItemTransform, arg1: $ItemTransform, arg2: $ItemTransform, arg3: $ItemTransform, arg4: $ItemTransform, arg5: $ItemTransform, arg6: $ItemTransform, arg7: $ItemTransform);
        constructor(arg0: $ItemTransforms);
    }
    export class $BlockModel$LoopException extends $RuntimeException {
        constructor(arg0: string);
    }
    export class $ItemOverride {
        getPredicates(): $Stream<$ItemOverride$Predicate>;
        getModel(): $ResourceLocation;
        constructor(arg0: $ResourceLocation_, arg1: $List_<$ItemOverride$Predicate>);
        get predicates(): $Stream<$ItemOverride$Predicate>;
        get model(): $ResourceLocation;
    }
    export class $BlockModel$Deserializer implements $JsonDeserializer<$BlockModel> {
        getElements(arg0: $JsonDeserializationContext_, arg1: $JsonObject_): $List<$BlockElement>;
        getOverrides(arg0: $JsonDeserializationContext_, arg1: $JsonObject_): $List<$ItemOverride>;
        getAmbientOcclusion(arg0: $JsonObject_): boolean;
        deserialize(arg0: $JsonElement_, arg1: $Type, arg2: $JsonDeserializationContext_): $BlockModel;
        constructor();
    }
    export class $BlockModel implements $UnbakedModel, $BlockModelExtension {
        isResolved(): boolean;
        static fromStream(arg0: $Reader): $BlockModel;
        static fromString(arg0: string): $BlockModel;
        /**
         * @deprecated
         */
        getElements(): $List<$BlockElement>;
        hasTexture(arg0: string): boolean;
        getOverrides(): $List<$ItemOverride>;
        getOverrides(arg0: $ModelBaker, arg1: $BlockModel, arg2: $Function_<$Material, $TextureAtlasSprite>): $ItemOverrides;
        getMaterial(arg0: string): $Material;
        bake(arg0: $ModelBaker, arg1: $Function_<$Material, $TextureAtlasSprite>, arg2: $ModelState): $BakedModel;
        bake(arg0: $ModelBaker, arg1: $BlockModel, arg2: $Function_<$Material, $TextureAtlasSprite>, arg3: $ModelState, arg4: boolean): $BakedModel;
        getDependencies(): $Collection<$ResourceLocation>;
        setFusionModel(fusionModel: $ModelInstance<any>): void;
        getFusionModel(): $ModelInstance<any>;
        getTransforms(): $ItemTransforms;
        resolveParents(arg0: $Function_<$ResourceLocation, $UnbakedModel>): void;
        hasAmbientOcclusion(): boolean;
        getParentLocation(): $ResourceLocation;
        bakeVanilla(arg0: $ModelBaker, arg1: $BlockModel, arg2: $Function_<$Material, $TextureAtlasSprite>, arg3: $ModelState, arg4: boolean): $BakedModel;
        findTextureEntry(arg0: string): $Either<$Material, string>;
        static isTextureReference(arg0: string): boolean;
        getGuiLight(): $BlockModel$GuiLight;
        getRootModel(): $BlockModel;
        static bakeFace(arg0: $BlockElement, arg1: $BlockElementFace_, arg2: $TextureAtlasSprite, arg3: $Direction_, arg4: $ModelState): $BakedQuad;
        parent: $BlockModel;
        parentLocation: $ResourceLocation;
        textureMap: $Map<string, $Either<$Material, string>>;
        guiLight: $BlockModel$GuiLight;
        transforms: $ItemTransforms;
        static GSON: $Gson;
        customData: $BlockGeometryBakingContext;
        overrides: $List<$ItemOverride>;
        static PARTICLE_TEXTURE_REFERENCE: string;
        elements: $List<$BlockElement>;
        name: string;
        static LOGGER: $Logger;
        constructor(arg0: $ResourceLocation_, arg1: $List_<$BlockElement>, arg2: $Map_<string, $Either<$Material, string>>, arg3: boolean, arg4: $BlockModel$GuiLight_, arg5: $ItemTransforms, arg6: $List_<$ItemOverride>);
        get resolved(): boolean;
        get dependencies(): $Collection<$ResourceLocation>;
        get rootModel(): $BlockModel;
    }
    export class $ItemModelGenerator$SpanFacing extends $Enum<$ItemModelGenerator$SpanFacing> {
    }
    /**
     * Values that may be interpreted as {@link $ItemModelGenerator$SpanFacing}.
     */
    export type $ItemModelGenerator$SpanFacing_ = "up" | "down" | "left" | "right";
    export class $ItemTransform {
        apply(arg0: boolean, arg1: $PoseStack): void;
        static NO_TRANSFORM: $ItemTransform;
        rotation: $Vector3f;
        translation: $Vector3f;
        scale: $Vector3f;
        rightRotation: $Vector3f;
        constructor(arg0: $Vector3f, arg1: $Vector3f, arg2: $Vector3f);
        constructor(arg0: $Vector3f, arg1: $Vector3f, arg2: $Vector3f, arg3: $Vector3f);
    }
    export class $BlockModelDefinition {
        getVariant(arg0: string): $MultiVariant;
        getVariants(): $Map<string, $MultiVariant>;
        static fromStream(arg0: $BlockModelDefinition$Context, arg1: $Reader): $BlockModelDefinition;
        isMultiPart(): boolean;
        getMultiPart(): $MultiPart;
        hasVariant(arg0: string): boolean;
        static fromJsonElement(arg0: $BlockModelDefinition$Context, arg1: $JsonElement_): $BlockModelDefinition;
        getMultiVariants(): $Set<$MultiVariant>;
        constructor(arg0: $List_<$BlockModelDefinition>);
        constructor(arg0: $Map_<string, $MultiVariant>, arg1: $MultiPart);
        get variants(): $Map<string, $MultiVariant>;
        get multiVariants(): $Set<$MultiVariant>;
    }
    export class $ItemModelGenerator {
        generateBlockModel(arg0: $Function_<$Material, $TextureAtlasSprite>, arg1: $BlockModel): $BlockModel;
        processFrames(arg0: number, arg1: string, arg2: $SpriteContents): $List<$BlockElement>;
        static LAYERS: $List<string>;
        constructor();
    }
    export class $MultiVariant$Deserializer implements $JsonDeserializer<$MultiVariant> {
        deserialize(arg0: $JsonElement_, arg1: $Type, arg2: $JsonDeserializationContext_): $MultiVariant;
        constructor();
    }
    export class $BlockElementFace$Deserializer implements $JsonDeserializer<$BlockElementFace> {
        getTintIndex(arg0: $JsonObject_): number;
        deserialize(arg0: $JsonElement_, arg1: $Type, arg2: $JsonDeserializationContext_): $BlockElementFace;
        constructor();
    }
    export class $BlockElementFace extends $Record {
        parent(): $MutableObject<$BlockElement>;
        texture(): string;
        uv(): $BlockFaceUV;
        cullForDirection(): $Direction;
        faceData(): $ExtraFaceData;
        tintIndex(): number;
        static NO_TINT: number;
        constructor(arg0: $Direction_, arg1: number, arg2: string, arg3: $BlockFaceUV);
        constructor(cullForDirection: $Direction_, tintIndex: number, texture: string, uv: $BlockFaceUV, faceData: $ExtraFaceData_, parent: $MutableObject<$BlockElement>);
    }
    /**
     * Values that may be interpreted as {@link $BlockElementFace}.
     */
    export type $BlockElementFace_ = { faceData?: $ExtraFaceData_, cullForDirection?: $Direction_, texture?: string, parent?: $MutableObject<$BlockElement>, tintIndex?: number, uv?: $BlockFaceUV,  } | [faceData?: $ExtraFaceData_, cullForDirection?: $Direction_, texture?: string, parent?: $MutableObject<$BlockElement>, tintIndex?: number, uv?: $BlockFaceUV, ];
    export class $ItemModelGenerator$Span {
    }
    export class $MultiVariant implements $UnbakedModel {
        getVariants(): $List<$Variant>;
        bake(arg0: $ModelBaker, arg1: $Function_<$Material, $TextureAtlasSprite>, arg2: $ModelState): $BakedModel;
        getDependencies(): $Collection<$ResourceLocation>;
        resolveParents(arg0: $Function_<any, any>): void;
        constructor(arg0: $List_<$Variant>);
        get variants(): $List<$Variant>;
        get dependencies(): $Collection<$ResourceLocation>;
    }
    export class $ItemOverrides$BakedOverride {
        test(arg0: number[]): boolean;
        model: $BakedModel;
        constructor(arg0: $ItemOverrides$PropertyMatcher[], arg1: $BakedModel);
    }
    export class $BlockModelDefinition$Deserializer implements $JsonDeserializer<$BlockModelDefinition> {
        getVariants(arg0: $JsonDeserializationContext_, arg1: $JsonObject_): $Map<string, $MultiVariant>;
        deserialize(arg0: $JsonElement_, arg1: $Type, arg2: $JsonDeserializationContext_): $BlockModelDefinition;
        getMultiPart(arg0: $JsonDeserializationContext_, arg1: $JsonObject_): $MultiPart;
        constructor();
    }
    export class $ItemOverrides$PropertyMatcher {
        index: number;
        value: number;
        constructor(arg0: number, arg1: number);
    }
    export class $ItemOverrides {
        resolve(arg0: $BakedModel, arg1: $ItemStack_, arg2: $ClientLevel, arg3: $LivingEntity, arg4: number): $BakedModel;
        getOverrides(): $ImmutableList<$ItemOverrides$BakedOverride>;
        static NO_OVERRIDE: number;
        overrides: $ItemOverrides$BakedOverride[];
        static EMPTY: $ItemOverrides;
        properties: $ResourceLocation[];
        constructor(arg0: $ModelBaker, arg1: $UnbakedModel, arg2: $List_<$ItemOverride>, arg3: $Function_<$Material, $TextureAtlasSprite>);
        /**
         * @deprecated
         */
        constructor(arg0: $ModelBaker, arg1: $BlockModel, arg2: $List_<$ItemOverride>);
        constructor();
    }
    export class $BlockModelDefinition$MissingVariantException extends $RuntimeException {
    }
    export class $Variant$Deserializer implements $JsonDeserializer<$Variant> {
        getBlockRotation(arg0: $JsonObject_): $BlockModelRotation;
        getWeight(arg0: $JsonObject_): number;
        getModel(arg0: $JsonObject_): $ResourceLocation;
        deserialize(arg0: $JsonElement_, arg1: $Type, arg2: $JsonDeserializationContext_): $Variant;
        static DEFAULT_Y_ROTATION: number;
        static DEFAULT_X_ROTATION: number;
        static DEFAULT_UVLOCK: boolean;
        static DEFAULT_WEIGHT: number;
        constructor();
    }
    export class $BlockElementRotation extends $Record {
        origin(): $Vector3f;
        axis(): $Direction$Axis;
        angle(): number;
        rescale(): boolean;
        constructor(arg0: $Vector3f, arg1: $Direction$Axis_, arg2: number, arg3: boolean);
    }
    /**
     * Values that may be interpreted as {@link $BlockElementRotation}.
     */
    export type $BlockElementRotation_ = { origin?: $Vector3f, rescale?: boolean, axis?: $Direction$Axis_, angle?: number,  } | [origin?: $Vector3f, rescale?: boolean, axis?: $Direction$Axis_, angle?: number, ];
    export class $BlockFaceUV$Deserializer implements $JsonDeserializer<$BlockFaceUV> {
        getRotation(arg0: $JsonObject_): number;
        deserialize(arg0: $JsonElement_, arg1: $Type, arg2: $JsonDeserializationContext_): $BlockFaceUV;
        constructor();
    }
    export class $ItemTransform$Deserializer implements $JsonDeserializer<$ItemTransform> {
        deserialize(arg0: $JsonElement_, arg1: $Type, arg2: $JsonDeserializationContext_): $ItemTransform;
        static DEFAULT_SCALE: $Vector3f;
        static MAX_TRANSLATION: number;
        static DEFAULT_ROTATION: $Vector3f;
        static DEFAULT_TRANSLATION: $Vector3f;
        static MAX_SCALE: number;
        constructor();
    }
    export class $BlockModelDefinition$Context {
        getDefinition(): $StateDefinition<$Block, $BlockState>;
        setDefinition(arg0: $StateDefinition<$Block_, $BlockState_>): void;
        gson: $Gson;
        constructor();
    }
    export class $Variant implements $ModelState {
        getWeight(): number;
        getRotation(): $Transformation;
        isUvLocked(): boolean;
        getModelLocation(): $ResourceLocation;
        mayApplyArbitraryRotation(): boolean;
        constructor(arg0: $ResourceLocation_, arg1: $Transformation, arg2: boolean, arg3: number);
        get weight(): number;
        get rotation(): $Transformation;
        get uvLocked(): boolean;
        get modelLocation(): $ResourceLocation;
    }
    export class $ItemTransforms$Deserializer implements $JsonDeserializer<$ItemTransforms> {
        deserialize(arg0: $JsonElement_, arg1: $Type, arg2: $JsonDeserializationContext_): $ItemTransforms;
        constructor();
    }
    export class $BlockElement$Deserializer implements $JsonDeserializer<$BlockElement> {
        deserialize(arg0: $JsonElement_, arg1: $Type, arg2: $JsonDeserializationContext_): $BlockElement;
        constructor();
    }
}
