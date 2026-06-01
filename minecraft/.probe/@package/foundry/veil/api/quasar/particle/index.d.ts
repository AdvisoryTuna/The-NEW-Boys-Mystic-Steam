import { $Colorc } from "@package/foundry/veil/api/client/color";
import { $MultiBufferSource_, $RenderType } from "@package/net/minecraft/client/renderer";
import { $Codec } from "@package/com/mojang/serialization";
import { $Entity } from "@package/net/minecraft/world/entity";
import { $MolangEnvironment } from "@package/gg/moonflower/molangcompiler/api";
import { $Camera } from "@package/net/minecraft/client";
import { $Iterator, $List, $List_ } from "@package/java/util";
import { $RandomSource } from "@package/net/minecraft/util";
import { $ClientLevel } from "@package/net/minecraft/client/multiplayer";
import { $BlockPos } from "@package/net/minecraft/core";
import { $TickTaskScheduler } from "@package/foundry/veil/api";
import { $MatrixStack } from "@package/foundry/veil/api/client/render";
import { $Trail } from "@package/foundry/veil/api/quasar/fx";
import { $BlockState } from "@package/net/minecraft/world/level/block/state";
import { RegistryMarked, RegistryTypes } from "@special/types";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $CodeModule_ } from "@package/foundry/veil/api/quasar/data/module";
import { $VertexConsumer } from "@package/com/mojang/blaze3d/vertex";
import { $TextureAtlasSprite } from "@package/net/minecraft/client/renderer/texture";
import { $Record } from "@package/java/lang";
import { $AABB, $Vec3_ } from "@package/net/minecraft/world/phys";
import { $QuasarParticleData_, $QuasarParticleData, $ParticleSettings, $ParticleSettings_, $EmitterShapeSettings, $ParticleEmitterData, $EmitterShapeSettings_ } from "@package/foundry/veil/api/quasar/data";
import { $Vector4fc, $Vector3dc, $Vector3d, $Vector3f, $Vector4f, $Vector3fc } from "@package/org/joml";
import { $ForceParticleModule, $ParticleModule, $CollisionParticleModule, $UpdateParticleModule, $InitParticleModule, $RenderParticleModule } from "@package/foundry/veil/api/quasar/emitters/module";

declare module "@package/foundry/veil/api/quasar/particle" {
    export class $RenderStyle {
        static CODEC: $Codec<$RenderStyle>;
    }
    export interface $RenderStyle {
        clear(): void;
        setup(arg0: number): boolean;
        render(arg0: $MatrixStack, arg1: $QuasarParticle, arg2: $RenderData, arg3: $Vector3fc, arg4: $VertexConsumer, arg5: number, arg6: number): void;
        getRenderType(arg0: $QuasarParticle, arg1: $RenderData): $RenderType;
        set up(value: number);
    }
    /**
     * Values that may be interpreted as {@link $RenderStyle}.
     */
    export type $RenderStyle_ = RegistryTypes.VeilQuasarRenderStyle | ((arg0: $MatrixStack, arg1: $QuasarParticle, arg2: $RenderData, arg3: $Vector3fc, arg4: $VertexConsumer, arg5: number, arg6: number) => void);
    export class $RenderData {
        setSpriteData(arg0: $SpriteData_): void;
        setColor(arg0: $Colorc): void;
        setColor(arg0: $Vector4fc): void;
        setColor(arg0: number, arg1: number, arg2: number, arg3: number): void;
        setAlpha(arg0: number): void;
        render(arg0: $QuasarParticle, arg1: number): void;
        setAdditive(arg0: boolean): void;
        tick(arg0: $QuasarParticle, arg1: number): void;
        isAdditive(): boolean;
        markDirty(): void;
        getRenderType(): $RenderType;
        setFixedPackedLight(arg0: number): void;
        getPackedLight(): number;
        setAtlasSprite(arg0: $TextureAtlasSprite): void;
        setRed(arg0: number): void;
        setGreen(arg0: number): void;
        setBlue(arg0: number): void;
        getAtlasSprite(): $TextureAtlasSprite;
        getSpriteData(): $SpriteData;
        getRed(): number;
        getGreen(): number;
        getBlue(): number;
        getAlpha(): number;
        getRenderPosition(): $Vector3dc;
        getRenderAge(): number;
        getRenderRotation(): $Vector3fc;
        getRenderRadius(): number;
        getAgePercent(): number;
        renderTrails(arg0: $MatrixStack, arg1: $MultiBufferSource_, arg2: $Vec3_, arg3: number): void;
        getFixedPackedLight(): number;
        getTrails(): $List<$Trail>;
        /**
         * @deprecated
         */
        static BLANK: $ResourceLocation;
        agePercent: number;
        renderAge: number;
        constructor(arg0: $QuasarParticle, arg1: $QuasarParticleData_);
        get renderType(): $RenderType;
        get packedLight(): number;
        get renderPosition(): $Vector3dc;
        get renderRotation(): $Vector3fc;
        get renderRadius(): number;
        get trails(): $List<$Trail>;
    }
    export interface $RenderStyle extends RegistryMarked<RegistryTypes.VeilQuasarRenderStyleTag, RegistryTypes.VeilQuasarRenderStyle> {}
    export class $ParticleModuleSet {
        getInitModules(): $InitParticleModule[];
        updateEnabled(): void;
        getUpdateModules(): $UpdateParticleModule[];
        getForceModules(): $ForceParticleModule[];
        static builder(): $ParticleModuleSet$Builder;
        copy(): $ParticleModuleSet;
        getAllModules(): $ParticleModule[];
        getCollisionModules(): $CollisionParticleModule[];
        getEnabledRenderModuleCount(): number;
        getEnabledRenderModulesArray(): $RenderParticleModule[];
        getRenderModules(): $RenderParticleModule[];
        getEnabledRenderModules(): $Iterator<$RenderParticleModule>;
        get initModules(): $InitParticleModule[];
        get updateModules(): $UpdateParticleModule[];
        get forceModules(): $ForceParticleModule[];
        get allModules(): $ParticleModule[];
        get collisionModules(): $CollisionParticleModule[];
        get enabledRenderModuleCount(): number;
        get enabledRenderModulesArray(): $RenderParticleModule[];
        get renderModules(): $RenderParticleModule[];
        get enabledRenderModules(): $Iterator<$RenderParticleModule>;
    }
    export class $ParticleModuleSet$Builder {
        build(): $ParticleModuleSet;
        addModule(arg0: $ParticleModule): void;
        constructor();
    }
    export class $QuasarParticle {
        vectorToRotation(arg0: number, arg1: number, arg2: number): void;
        remove(): void;
        init(): void;
        getData(): $QuasarParticleData;
        getLevel(): $ClientLevel;
        getPosition(): $Vector3d;
        render(arg0: number): void;
        getAge(): number;
        getScheduler(): $TickTaskScheduler;
        getEnvironment(): $MolangEnvironment;
        setAge(arg0: number): void;
        getVelocity(): $Vector3d;
        tick(): void;
        getLifetime(): number;
        getSettings(): $ParticleSettings;
        onRemove(): void;
        isRemoved(): boolean;
        getRandomSource(): $RandomSource;
        getRenderData(): $RenderData;
        getModules(): $ParticleModuleSet;
        getBoundingBox(): $AABB;
        getEmitter(): $ParticleEmitter;
        getBlockPosition(): $BlockPos;
        getRotation(): $Vector3f;
        getBlockStateInOrUnder(): $BlockState;
        setRadius(arg0: number): void;
        getRadius(): number;
        constructor(arg0: $ClientLevel, arg1: $RandomSource, arg2: $TickTaskScheduler, arg3: $QuasarParticleData_, arg4: $ParticleModuleSet, arg5: $ParticleSettings_, arg6: $ParticleEmitter);
        get data(): $QuasarParticleData;
        get level(): $ClientLevel;
        get position(): $Vector3d;
        get scheduler(): $TickTaskScheduler;
        get environment(): $MolangEnvironment;
        get velocity(): $Vector3d;
        get lifetime(): number;
        get settings(): $ParticleSettings;
        get removed(): boolean;
        get randomSource(): $RandomSource;
        get renderData(): $RenderData;
        get modules(): $ParticleModuleSet;
        get boundingBox(): $AABB;
        get emitter(): $ParticleEmitter;
        get blockPosition(): $BlockPos;
        get rotation(): $Vector3f;
        get blockStateInOrUnder(): $BlockState;
    }
    export class $ParticleEmitter {
        remove(): void;
        reset(): void;
        trim(arg0: number): number;
        getCount(): number;
        isLoop(): boolean;
        getData(): $ParticleEmitterData;
        getPosition(): $Vector3d;
        render(arg0: $MatrixStack, arg1: $MultiBufferSource_, arg2: $Camera, arg3: number): void;
        setCount(arg0: number): void;
        isRemoved(): boolean;
        setPosition(arg0: $Vec3_): void;
        setPosition(arg0: $Vector3dc): void;
        setPosition(arg0: number, arg1: number, arg2: number): void;
        getRegistryName(): $ResourceLocation;
        getRate(): number;
        setRate(arg0: number): void;
        setLoop(arg0: boolean): void;
        getParticleCount(): number;
        getMaxParticles(): number;
        setMaxLifetime(arg0: number): void;
        setMaxParticles(arg0: number): void;
        setForceSpawn(arg0: boolean): void;
        setParticleData(arg0: $QuasarParticleData_): void;
        setAttachedEntity(arg0: $Entity): void;
        isForceSpawn(): boolean;
        addCodeModule(arg0: $CodeModule_): void;
        getMaxLifetime(): number;
        static clearErrors(): void;
        getParticleData(): $QuasarParticleData;
        getAttachedEntity(): $Entity;
        getEmitterShapeSettings(): $List<$EmitterShapeSettings>;
        setParticleSettings(arg0: $ParticleSettings_): void;
        getParticleSettings(): $ParticleSettings;
        setEmitterShapeSettings(arg0: $List_<$EmitterShapeSettings_>): void;
        get data(): $ParticleEmitterData;
        get removed(): boolean;
        get registryName(): $ResourceLocation;
        get particleCount(): number;
    }
    export class $SpriteData extends $Record {
        v(arg0: number, arg1: number, arg2: number): number;
        u(arg0: number, arg1: number, arg2: number): number;
        frameWidth(): number;
        uv(arg0: number, arg1: number, arg2: $Vector4f): $Vector4f;
        frameHeight(): number;
        stretchToLifetime(): boolean;
        sprite(): $ResourceLocation;
        frameCount(): number;
        frameTime(): number;
        static CODEC: $Codec<$SpriteData>;
        constructor(sprite: $ResourceLocation_, frameCount: number, frameTime: number, frameWidth: number, frameHeight: number, stretchToLifetime: boolean);
    }
    /**
     * Values that may be interpreted as {@link $SpriteData}.
     */
    export type $SpriteData_ = { sprite?: $ResourceLocation_, frameTime?: number, frameHeight?: number, frameCount?: number, stretchToLifetime?: boolean, frameWidth?: number,  } | [sprite?: $ResourceLocation_, frameTime?: number, frameHeight?: number, frameCount?: number, stretchToLifetime?: boolean, frameWidth?: number, ];
}
