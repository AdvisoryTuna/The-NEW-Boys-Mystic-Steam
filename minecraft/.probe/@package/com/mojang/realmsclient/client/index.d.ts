import { $File_ } from "@package/java/io";
import { $Logger } from "@package/org/slf4j";
import { $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $WorldGenerationInfo_ } from "@package/com/mojang/realmsclient/util";
import { $RealmsDownloadLatestWorldScreen$DownloadStatus, $UploadResult } from "@package/com/mojang/realmsclient/gui/screens";
import { $Minecraft, $User } from "@package/net/minecraft/client";
import { $List, $UUID_, $List_ } from "@package/java/util";
import { $LevelStorageSource } from "@package/net/minecraft/world/level/storage";
import { $RealmsHttpException } from "@package/com/mojang/realmsclient/exception";
import { $InputStreamEntity } from "@package/org/apache/http/entity";
import { $UploadInfo, $RealmsServer, $RealmsServerPlayerLists, $Subscription, $PendingInvitesList, $RealmsWorldOptions, $RealmsNews, $ServerActivityList, $RealmsServerAddress, $Ops, $RealmsServerList, $BackupList, $WorldTemplatePaginatedList, $RegionPingResult, $PingResult, $WorldDownload, $RealmsServer$WorldType_, $RealmsNotification } from "@package/com/mojang/realmsclient/dto";
import { $CountingOutputStream } from "@package/org/apache/commons/io/output";
import { $Consumer_ } from "@package/java/util/function";
import { $Proxy, $HttpURLConnection } from "@package/java/net";
import { $ActionListener } from "@package/java/awt/event";
import { $Enum, $Record } from "@package/java/lang";

declare module "@package/com/mojang/realmsclient/client" {
    export class $RealmsError$AuthenticationError extends $Record implements $RealmsError {
        message(): string;
        logMessage(): string;
        errorMessage(): $Component;
        errorCode(): number;
        static ERROR_CODE: number;
        constructor(arg0: string);
    }
    /**
     * Values that may be interpreted as {@link $RealmsError$AuthenticationError}.
     */
    export type $RealmsError$AuthenticationError_ = { message?: string,  } | [message?: string, ];
    export class $FileDownload {
        static findAvailableFolderName(arg0: string): string;
        cancel(): void;
        isError(): boolean;
        contentLength(arg0: string): number;
        download(arg0: $WorldDownload, arg1: string, arg2: $RealmsDownloadLatestWorldScreen$DownloadStatus, arg3: $LevelStorageSource): void;
        isFinished(): boolean;
        isExtracting(): boolean;
        constructor();
        get error(): boolean;
        get finished(): boolean;
        get extracting(): boolean;
    }
    export class $RealmsError$ErrorWithJsonPayload extends $Record implements $RealmsError {
        reason(): string;
        code(): number;
        message(): string;
        httpCode(): number;
        logMessage(): string;
        errorMessage(): $Component;
        errorCode(): number;
        constructor(arg0: number, arg1: number, arg2: string, arg3: string);
    }
    /**
     * Values that may be interpreted as {@link $RealmsError$ErrorWithJsonPayload}.
     */
    export type $RealmsError$ErrorWithJsonPayload_ = { code?: number, httpCode?: number, message?: string, reason?: string,  } | [code?: number, httpCode?: number, message?: string, reason?: string, ];
    export class $RealmsClient {
        update(arg0: number, arg1: string, arg2: string): void;
        join(arg0: number): $RealmsServerAddress;
        op(arg0: number, arg1: $UUID_): $Ops;
        close(arg0: number): boolean;
        open(arg0: number): boolean;
        static create(): $RealmsClient;
        static create(arg0: $Minecraft): $RealmsClient;
        notificationsDismiss(arg0: $List_<$UUID_>): void;
        getNotifications(): $List<$RealmsNotification>;
        getActivity(arg0: number): $ServerActivityList;
        putIntoMinigameMode(arg0: number, arg1: string): boolean;
        fetchWorldTemplates(arg0: number, arg1: number, arg2: $RealmsServer$WorldType_): $WorldTemplatePaginatedList;
        resetWorldWithTemplate(arg0: number, arg1: string): boolean;
        createSnapshotRealm(arg0: number): $RealmsServer;
        requestDownloadInfo(arg0: number, arg1: number): $WorldDownload;
        sendPingResults(arg0: $PingResult): void;
        notificationsSeen(arg0: $List_<$UUID_>): void;
        updateSlot(arg0: number, arg1: number, arg2: $RealmsWorldOptions): void;
        deop(arg0: number, arg1: $UUID_): $Ops;
        switchSlot(arg0: number, arg1: number): boolean;
        uninvite(arg0: number, arg1: $UUID_): void;
        backupsFor(arg0: number): $BackupList;
        agreeToTos(): void;
        listRealms(): $RealmsServerList;
        getNews(): $RealmsNews;
        invite(arg0: number, arg1: string): $RealmsServer;
        uninviteMyselfFrom(arg0: number): void;
        pendingInvites(): $PendingInvitesList;
        resetWorldWithSeed(arg0: number, arg1: $WorldGenerationInfo_): boolean;
        restoreWorld(arg0: number, arg1: string): void;
        hasParentalConsent(): boolean;
        subscriptionFor(arg0: number): $Subscription;
        acceptInvitation(arg0: string): void;
        requestUploadInfo(arg0: number, arg1: string): $UploadInfo;
        initializeRealm(arg0: number, arg1: string, arg2: string): void;
        clientCompatible(): $RealmsClient$CompatibleVersionResponse;
        getOwnRealm(arg0: number): $RealmsServer;
        rejectInvitation(arg0: string): void;
        deleteRealm(arg0: number): void;
        listSnapshotEligibleRealms(): $List<$RealmsServer>;
        pendingInvitesCount(): number;
        trialAvailable(): boolean;
        getLiveStats(): $RealmsServerPlayerLists;
        static ENVIRONMENT: $RealmsClient$Environment;
        constructor(arg0: string, arg1: string, arg2: $Minecraft);
        get notifications(): $List<$RealmsNotification>;
        get news(): $RealmsNews;
        get liveStats(): $RealmsServerPlayerLists;
    }
    export class $RealmsError$CustomError extends $Record implements $RealmsError {
        payload(): $Component;
        httpCode(): number;
        static unknownCompatibilityResponse(arg0: string): $RealmsError$CustomError;
        static retry(arg0: number): $RealmsError$CustomError;
        logMessage(): string;
        errorMessage(): $Component;
        errorCode(): number;
        static noPayload(arg0: number): $RealmsError$CustomError;
        static connectivityError(arg0: $RealmsHttpException): $RealmsError$CustomError;
        static SERVICE_BUSY: $RealmsError$CustomError;
        static RETRY_MESSAGE: $Component;
        constructor(arg0: number, arg1: $Component_);
    }
    /**
     * Values that may be interpreted as {@link $RealmsError$CustomError}.
     */
    export type $RealmsError$CustomError_ = { httpCode?: number, payload?: $Component_,  } | [httpCode?: number, payload?: $Component_, ];
    export class $Request$Post extends $Request<$Request$Post> {
        doConnect(): $Request$Post;
        constructor(arg0: string, arg1: string, arg2: number, arg3: number);
    }
    export class $UploadStatus {
        bytesWritten: number;
        totalBytes: number;
        constructor();
    }
    export class $Request$Put extends $Request<$Request$Put> {
        doConnect(): $Request$Put;
        constructor(arg0: string, arg1: string, arg2: number, arg3: number);
    }
    export class $RealmsError {
        static parse(arg0: number, arg1: string): $RealmsError;
        static LOGGER: $Logger;
        static NO_MESSAGE: $Component;
    }
    export interface $RealmsError {
        logMessage(): string;
        errorMessage(): $Component;
        errorCode(): number;
    }
    export class $Ping$Region extends $Enum<$Ping$Region> {
    }
    /**
     * Values that may be interpreted as {@link $Ping$Region}.
     */
    export type $Ping$Region_ = "us_east_1" | "us_west_2" | "us_west_1" | "eu_west_1" | "ap_southeast_1" | "ap_southeast_2" | "ap_northeast_1" | "sa_east_1";
    export class $RealmsClient$Environment extends $Enum<$RealmsClient$Environment> {
        static values(): $RealmsClient$Environment[];
        static valueOf(arg0: string): $RealmsClient$Environment;
        static byName(arg0: string): ($RealmsClient$Environment) | undefined;
        baseUrl: string;
        protocol: string;
        static STAGE: $RealmsClient$Environment;
        static LOCAL: $RealmsClient$Environment;
        static PRODUCTION: $RealmsClient$Environment;
    }
    /**
     * Values that may be interpreted as {@link $RealmsClient$Environment}.
     */
    export type $RealmsClient$Environment_ = "production" | "stage" | "local";
    export class $FileDownload$ProgressListener implements $ActionListener {
    }
    export class $RealmsClient$CompatibleVersionResponse extends $Enum<$RealmsClient$CompatibleVersionResponse> {
        static values(): $RealmsClient$CompatibleVersionResponse[];
        static valueOf(arg0: string): $RealmsClient$CompatibleVersionResponse;
        static OTHER: $RealmsClient$CompatibleVersionResponse;
        static COMPATIBLE: $RealmsClient$CompatibleVersionResponse;
        static OUTDATED: $RealmsClient$CompatibleVersionResponse;
    }
    /**
     * Values that may be interpreted as {@link $RealmsClient$CompatibleVersionResponse}.
     */
    export type $RealmsClient$CompatibleVersionResponse_ = "compatible" | "outdated" | "other";
    export class $RealmsError$ErrorWithRawPayload extends $Record implements $RealmsError {
        payload(): string;
        httpCode(): number;
        logMessage(): string;
        errorMessage(): $Component;
        errorCode(): number;
        constructor(arg0: number, arg1: string);
    }
    /**
     * Values that may be interpreted as {@link $RealmsError$ErrorWithRawPayload}.
     */
    export type $RealmsError$ErrorWithRawPayload_ = { httpCode?: number, payload?: string,  } | [httpCode?: number, payload?: string, ];
    export class $Request$Delete extends $Request<$Request$Delete> {
        doConnect(): $Request$Delete;
        constructor(arg0: string, arg1: number, arg2: number);
    }
    export class $RealmsClientConfig {
        static getProxy(): $Proxy;
        static setProxy(arg0: $Proxy): void;
        constructor();
    }
    export class $Request$Get extends $Request<$Request$Get> {
        doConnect(): $Request$Get;
        constructor(arg0: string, arg1: number, arg2: number);
    }
    export class $FileDownload$DownloadCountingOutputStream extends $CountingOutputStream {
    }
    export class $FileUpload$CustomInputStreamEntity extends $InputStreamEntity {
    }
    export class $Ping {
        static pingAllRegions(): $List<$RegionPingResult>;
        static ping(...arg0: $Ping$Region_[]): $List<$RegionPingResult>;
        constructor();
    }
    export class $Request<T extends $Request<T>> {
        static get(arg0: string): $Request<never>;
        static get(arg0: string, arg1: number, arg2: number): $Request<never>;
        static put(arg0: string, arg1: string, arg2: number, arg3: number): $Request<never>;
        static put(arg0: string, arg1: string): $Request<never>;
        static "delete"(arg0: string): $Request<never>;
        text(): string;
        responseCode(): number;
        getHeader(arg0: string): string;
        static getHeader(arg0: $HttpURLConnection, arg1: string): string;
        static cookie(arg0: $HttpURLConnection, arg1: string, arg2: string): void;
        cookie(arg0: string, arg1: string): void;
        static post(arg0: string, arg1: string): $Request<never>;
        static post(arg0: string, arg1: string, arg2: number, arg3: number): $Request<never>;
        getRetryAfterHeader(): number;
        static getRetryAfterHeader(arg0: $HttpURLConnection): number;
        addSnapshotHeader(arg0: boolean): void;
        constructor(arg0: string, arg1: number, arg2: number);
    }
    export class $FileUpload {
        cancel(): void;
        upload(arg0: $Consumer_<$UploadResult>): void;
        isFinished(): boolean;
        constructor(arg0: $File_, arg1: number, arg2: number, arg3: $UploadInfo, arg4: $User, arg5: string, arg6: string, arg7: $UploadStatus);
        get finished(): boolean;
    }
    export class $FileDownload$ResourcePackProgressListener implements $ActionListener {
    }
}
