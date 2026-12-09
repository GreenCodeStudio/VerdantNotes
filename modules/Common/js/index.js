import {pageManager} from "../../Core/js/pageManager";
import {UserActionsLogger} from "../../LogCollector/js/UserActionsLogger";
pageManager.registerController('Start', () => import('./Controllers/Start'));
pageManager.registerController('Authorization', () => import('./Controllers/Authorization'));

UserActionsLogger.InitDefault();
