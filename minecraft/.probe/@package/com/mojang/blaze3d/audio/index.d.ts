import { $ChannelAccessor } from "@package/dev/ryanhcode/sable/mixin/sublevel_sounds";
import { $AudioStream } from "@package/net/minecraft/client/sounds";
import { $IChannelDuck } from "@package/com/yungnickyoung/minecraft/ribbits/mixin/interfaces/client";
import { $AudioFormat } from "@package/javax/sound/sampled";
import { $SoundInstance } from "@package/net/minecraft/client/resources/sounds";
import { $Enum, $Record } from "@package/java/lang";
import { $List, $OptionalInt } from "@package/java/util";
import { $ByteBuffer } from "@package/java/nio";
import { $Vec3_, $Vec3 } from "@package/net/minecraft/world/phys";
import { $SoundBufferAccessor } from "@package/com/yungnickyoung/minecraft/ribbits/mixin/mixins/client/accessor";

declare module "@package/com/mojang/blaze3d/audio" {
    export class $Library$CountingChannelPool implements $Library$ChannelPool {
    }
    export class $ListenerTransform extends $Record {
        position(): $Vec3;
        right(): $Vec3;
        up(): $Vec3;
        forward(): $Vec3;
        static INITIAL: $ListenerTransform;
        constructor(arg0: $Vec3_, arg1: $Vec3_, arg2: $Vec3_);
    }
    /**
     * Values that may be interpreted as {@link $ListenerTransform}.
     */
    export type $ListenerTransform_ = { position?: $Vec3_, up?: $Vec3_, forward?: $Vec3_,  } | [position?: $Vec3_, up?: $Vec3_, forward?: $Vec3_, ];
    export class $Library {
        init(arg0: string, arg1: boolean): void;
        cleanup(): void;
        getListener(): $Listener;
        getAvailableSoundDevices(): $List<string>;
        releaseChannel(arg0: $Channel): void;
        acquireChannel(arg0: $Library$Pool_): $Channel;
        isCurrentDeviceDisconnected(): boolean;
        getDebugString(): string;
        static getDefaultDeviceName(): string;
        hasDefaultDeviceChanged(): boolean;
        getCurrentDeviceName(): string;
        constructor();
        get listener(): $Listener;
        get availableSoundDevices(): $List<string>;
        get currentDeviceDisconnected(): boolean;
        get debugString(): string;
        static get defaultDeviceName(): string;
        get currentDeviceName(): string;
    }
    export class $Library$Pool extends $Enum<$Library$Pool> {
        static values(): $Library$Pool[];
        static valueOf(arg0: string): $Library$Pool;
        static STREAMING: $Library$Pool;
        static STATIC: $Library$Pool;
    }
    /**
     * Values that may be interpreted as {@link $Library$Pool}.
     */
    export type $Library$Pool_ = "static" | "streaming";
    export class $Library$ChannelPool {
    }
    export interface $Library$ChannelPool {
    }
    export class $Listener {
        reset(): void;
        getTransform(): $ListenerTransform;
        setTransform(arg0: $ListenerTransform_): void;
        setGain(arg0: number): void;
        getGain(): number;
        constructor();
    }
    export class $OpenAlUtil {
        constructor();
    }
    export class $Channel implements $ChannelAccessor, $IChannelDuck {
        stop(): void;
        destroy(): void;
        unpause(): void;
        stopped(): boolean;
        ribbits$attachStaticBufferWithTickOffset(arg0: $SoundInstance, arg1: $SoundBuffer, arg2: number): void;
        ribbits$attachStaticBufferWithByteOffset(arg0: $SoundInstance, arg1: $SoundBuffer, arg2: number): void;
        setPitch(arg0: number): void;
        setLooping(arg0: boolean): void;
        play(): void;
        setVolume(arg0: number): void;
        pause(): void;
        playing(): boolean;
        linearAttenuation(arg0: number): void;
        attachBufferStream(arg0: $AudioStream): void;
        attachStaticBuffer(arg0: $SoundBuffer): void;
        disableAttenuation(): void;
        setSelfPosition(arg0: $Vec3_): void;
        updateStream(): void;
        setRelative(arg0: boolean): void;
        getSource(): number;
        static BUFFER_DURATION_SECONDS: number;
        set pitch(value: number);
        set looping(value: boolean);
        set volume(value: number);
        set selfPosition(value: $Vec3_);
        set relative(value: boolean);
        get source(): number;
    }
    export class $SoundBuffer implements $SoundBufferAccessor {
        discardAlBuffer(): void;
        releaseAlBuffer(): $OptionalInt;
        callGetAlBuffer(): $OptionalInt;
        constructor(arg0: $ByteBuffer, arg1: $AudioFormat);
    }
}
