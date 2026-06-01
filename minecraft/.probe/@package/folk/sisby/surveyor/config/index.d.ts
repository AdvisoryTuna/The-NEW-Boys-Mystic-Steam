import { $Comparable, $Enum } from "@package/java/lang";

declare module "@package/folk/sisby/surveyor/config" {
    export class $NetworkMode extends $Enum<$NetworkMode> implements $Comparable<$NetworkMode> {
        static values(): $NetworkMode[];
        static valueOf(name: string): $NetworkMode;
        atLeast(other: $NetworkMode_): boolean;
        atMost(other: $NetworkMode_): boolean;
        static GROUP: $NetworkMode;
        static SERVER: $NetworkMode;
        static SOLO: $NetworkMode;
        static NONE: $NetworkMode;
    }
    /**
     * Values that may be interpreted as {@link $NetworkMode}.
     */
    export type $NetworkMode_ = "none" | "solo" | "group" | "server";
}
