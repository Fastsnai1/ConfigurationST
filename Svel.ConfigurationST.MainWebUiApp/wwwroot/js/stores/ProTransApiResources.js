import { makeAutoObservable } from '../../lib/mobx/mobx.esm.production.min.js';

class ProTransApiResources {
    constructor() { makeAutoObservable(this); }

    loadResources(apiResources) {
        this.CrmRequests = apiResources.CrmRequests;
        this.CrmRequestsProcess = apiResources.CrmRequestsProcess;
        this.UsersAndRoles = apiResources.UsersAndRoles;
        this.IdentityNtlm = apiResources.IdentityNtlm;
        this.CompResult = apiResources.CompResult;
        this.Directories = apiResources.Directories;
        this.AppMainMenu = apiResources.AppMainMenu;
        this.OutputDocs = apiResources.OutputDocs;
        this.ParamsInfo = apiResources.ParamsInfo;
        this.SeriesTransformer = apiResources.SeriesTransformer;
    }
}

export const ApiResourcesStore = new ProTransApiResources();