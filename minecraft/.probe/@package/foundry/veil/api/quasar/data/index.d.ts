import { $Holder_, $Holder } from "@package/net/minecraft/core";
import { $Codec } from "@package/com/mojang/serialization";
import { $SpriteData, $RenderStyle, $RenderStyle_, $SpriteData_ } from "@package/foundry/veil/api/quasar/particle";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $ParticleModuleData } from "@package/foundry/veil/api/quasar/data/module";
import { $Record } from "@package/java/lang";
import { $List, $List_ } from "@package/java/util";
import { $EmitterShape_, $EmitterShape } from "@package/foundry/veil/api/quasar/emitters/shape";
import { $RandomSource } from "@package/net/minecraft/util";
import { $Vector3dc, $Vector3fc, $Vector3d, $Vector3f } from "@package/org/joml";
export * as module from "@package/foundry/veil/api/quasar/data/module";

declare module "@package/foundry/veil/api/quasar/data" {
    export class $QuasarParticleData extends $Record {
        additive(): boolean;
        shouldCollide(): boolean;
        velocityStretchFactor(): number;
        faceVelocity(): boolean;
        initModules(): $List<$Holder<$ParticleModuleData>>;
        updateModules(): $List<$Holder<$ParticleModuleData>>;
        collisionModules(): $List<$Holder<$ParticleModuleData>>;
        forceModules(): $List<$Holder<$ParticleModuleData>>;
        renderModules(): $List<$Holder<$ParticleModuleData>>;
        getAllModules(): $List<$Holder<$ParticleModuleData>>;
        getRegistryId(): $ResourceLocation;
        renderStyle(): $RenderStyle;
        spriteData(): $SpriteData;
        static CODEC: $Codec<$Holder<$QuasarParticleData>>;
        static DIRECT_CODEC: $Codec<$QuasarParticleData>;
        constructor(shouldCollide: boolean, faceVelocity: boolean, velocityStretchFactor: number, initModules: $List_<$Holder_<$ParticleModuleData>>, updateModules: $List_<$Holder_<$ParticleModuleData>>, collisionModules: $List_<$Holder_<$ParticleModuleData>>, forceModules: $List_<$Holder_<$ParticleModuleData>>, renderModules: $List_<$Holder_<$ParticleModuleData>>, spriteData: $SpriteData_, additive: boolean, renderStyle: $RenderStyle_);
        get allModules(): $List<$Holder<$ParticleModuleData>>;
        get registryId(): $ResourceLocation;
    }
    /**
     * Values that may be interpreted as {@link $QuasarParticleData}.
     */
    export type $QuasarParticleData_ = { initModules?: $List_<$Holder_<$ParticleModuleData>>, forceModules?: $List_<$Holder_<$ParticleModuleData>>, velocityStretchFactor?: number, updateModules?: $List_<$Holder_<$ParticleModuleData>>, spriteData?: $SpriteData_, faceVelocity?: boolean, renderModules?: $List_<$Holder_<$ParticleModuleData>>, additive?: boolean, renderStyle?: $RenderStyle_, collisionModules?: $List_<$Holder_<$ParticleModuleData>>, shouldCollide?: boolean,  } | [initModules?: $List_<$Holder_<$ParticleModuleData>>, forceModules?: $List_<$Holder_<$ParticleModuleData>>, velocityStretchFactor?: number, updateModules?: $List_<$Holder_<$ParticleModuleData>>, spriteData?: $SpriteData_, faceVelocity?: boolean, renderModules?: $List_<$Holder_<$ParticleModuleData>>, additive?: boolean, renderStyle?: $RenderStyle_, collisionModules?: $List_<$Holder_<$ParticleModuleData>>, shouldCollide?: boolean, ];
    export class $EmitterShapeSettings extends $Record {
        dimensions(): $Vector3fc;
        shape(): $EmitterShape;
        getPos(arg0: $RandomSource, arg1: $Vector3dc): $Vector3d;
        rotation(): $Vector3fc;
        fromSurface(): boolean;
        getRegistryId(): $ResourceLocation;
        static CODEC: $Codec<$Holder<$EmitterShapeSettings>>;
        static DIRECT_CODEC: $Codec<$EmitterShapeSettings>;
        constructor(shape: $EmitterShape_, dimensions: $Vector3fc, rotation: $Vector3fc, fromSurface: boolean);
        get registryId(): $ResourceLocation;
    }
    /**
     * Values that may be interpreted as {@link $EmitterShapeSettings}.
     */
    export type $EmitterShapeSettings_ = { dimensions?: $Vector3fc, rotation?: $Vector3fc, shape?: $EmitterShape_, fromSurface?: boolean,  } | [dimensions?: $Vector3fc, rotation?: $Vector3fc, shape?: $EmitterShape_, fromSurface?: boolean, ];
    export class $ParticleEmitterData extends $Record {
        count(): number;
        loop(): boolean;
        rate(): number;
        maxLifetime(): number;
        particleDataHolder(): $Holder<$QuasarParticleData>;
        maxParticles(): number;
        emitterSettings(): $EmitterSettings;
        getRegistryId(): $ResourceLocation;
        particleData(): $QuasarParticleData;
        static CODEC: $Codec<$Holder<$ParticleEmitterData>>;
        static DIRECT_CODEC: $Codec<$ParticleEmitterData>;
        constructor(maxLifetime: number, loop: boolean, rate: number, count: number, maxParticles: number, emitterSettings: $EmitterSettings_, particleDataHolder: $Holder_<$QuasarParticleData>);
        get registryId(): $ResourceLocation;
    }
    /**
     * Values that may be interpreted as {@link $ParticleEmitterData}.
     */
    export type $ParticleEmitterData_ = { particleDataHolder?: $Holder_<$QuasarParticleData>, maxParticles?: number, count?: number, emitterSettings?: $EmitterSettings_, maxLifetime?: number, rate?: number, loop?: boolean,  } | [particleDataHolder?: $Holder_<$QuasarParticleData>, maxParticles?: number, count?: number, emitterSettings?: $EmitterSettings_, maxLifetime?: number, rate?: number, loop?: boolean, ];
    export class $ParticleSettings extends $Record {
        randomSize(): boolean;
        particleSize(arg0: $RandomSource): number;
        particleSize(): number;
        particleSizeVariation(): number;
        particleLifetimeVariation(): number;
        randomInitialRotation(): boolean;
        randomInitialDirection(): boolean;
        getRegistryId(): $ResourceLocation;
        initialDirection(arg0: $RandomSource): $Vector3fc;
        initialDirection(): $Vector3fc;
        randomSpeed(): boolean;
        randomLifetime(): boolean;
        particleLifetime(arg0: $RandomSource): number;
        particleLifetime(): number;
        particleSpeed(): number;
        particleSpeed(arg0: $RandomSource): number;
        particleDirection(arg0: $RandomSource): $Vector3f;
        static CODEC: $Codec<$Holder<$ParticleSettings>>;
        static DIRECT_CODEC: $Codec<$ParticleSettings>;
        constructor(particleSpeed: number, particleSize: number, particleSizeVariation: number, particleLifetime: number, particleLifetimeVariation: number, initialDirection: $Vector3fc, randomInitialDirection: boolean, randomInitialRotation: boolean, randomSpeed: boolean, randomSize: boolean, randomLifetime: boolean);
        get registryId(): $ResourceLocation;
    }
    /**
     * Values that may be interpreted as {@link $ParticleSettings}.
     */
    export type $ParticleSettings_ = { randomInitialRotation?: boolean, randomLifetime?: boolean, particleLifetime?: number, particleLifetimeVariation?: number, randomInitialDirection?: boolean, particleSize?: number, randomSize?: boolean, initialDirection?: $Vector3fc, randomSpeed?: boolean, particleSpeed?: number, particleSizeVariation?: number,  } | [randomInitialRotation?: boolean, randomLifetime?: boolean, particleLifetime?: number, particleLifetimeVariation?: number, randomInitialDirection?: boolean, particleSize?: number, randomSize?: boolean, initialDirection?: $Vector3fc, randomSpeed?: boolean, particleSpeed?: number, particleSizeVariation?: number, ];
    export class $EmitterSettings extends $Record {
        particleSettings(): $ParticleSettings;
        emitterShapeSettingsHolders(): $List<$Holder<$EmitterShapeSettings>>;
        forceSpawn(): boolean;
        emitterShapeSettings(): $List<$EmitterShapeSettings>;
        particleSettingsHolder(): $Holder<$ParticleSettings>;
        static CODEC: $Codec<$EmitterSettings>;
        constructor(emitterShapeSettingsHolders: $List_<$Holder_<$EmitterShapeSettings>>, particleSettingsHolder: $Holder_<$ParticleSettings>, forceSpawn: boolean);
    }
    /**
     * Values that may be interpreted as {@link $EmitterSettings}.
     */
    export type $EmitterSettings_ = { emitterShapeSettingsHolders?: $List_<$Holder_<$EmitterShapeSettings>>, forceSpawn?: boolean, particleSettingsHolder?: $Holder_<$ParticleSettings>,  } | [emitterShapeSettingsHolders?: $List_<$Holder_<$EmitterShapeSettings>>, forceSpawn?: boolean, particleSettingsHolder?: $Holder_<$ParticleSettings>, ];
}
