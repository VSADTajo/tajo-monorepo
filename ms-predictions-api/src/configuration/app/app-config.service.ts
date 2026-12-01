import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AllConfig } from '@config/configuration.type';
import { ModelSource } from '@domain/entities/simulation.entity';

/**
 * Service dealing with db config based operations.
 *
 * @class
 */
@Injectable()
export class AppConfigService {
    constructor(private configService: ConfigService<AllConfig>) {}

    public get nodeEnv(): string {
        return this.configService.getOrThrow('app.nodeEnv', { infer: true });
    }

    public get name(): string {
        return this.configService.getOrThrow('app.name', { infer: true });
    }

    public get url(): string {
        return this.configService.getOrThrow('app.url', { infer: true });
    }

    public get port(): number {
        return this.configService.getOrThrow('app.port', { infer: true });
    }

    public get apiPrefix(): string {
        return this.configService.getOrThrow('app.apiPrefix', { infer: true });
    }

    public get logLevel(): string {
        return this.configService.getOrThrow('app.logLevel', { infer: true });
    }

    public get logsApiUrl(): string {
        return this.configService.getOrThrow('app.logsApiUrl', { infer: true });
    }

    public get xApiKey(): string {
        return this.configService.getOrThrow('app.xApiKey', { infer: true });
    }

    public get manualSimulationModuleInstanceId(): string {
        return this.configService.getOrThrow('app.manualSimulationModuleInstanceId', { infer: true });
    }

    public get manualSimulationParameterId(): string {
        return this.configService.getOrThrow('app.manualSimulationParameterId', { infer: true });
    }

    public get manualSimulationModelSource(): ModelSource {
        return this.configService.getOrThrow('app.manualSimulationModelSource', { infer: true });
    }
}
