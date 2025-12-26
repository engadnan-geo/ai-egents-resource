import {serve} from "inngest/next";
import {inngest} from "../../inngest/client";
import { apiFetcher, approvalWorkflow, dailyReport, dataprocesser, emailSender, simpleGreate, userRegistration } from "@/app/inngest/functions";


export const {GET,POST,PUT}=serve({
    client:inngest,
    functions :[
        simpleGreate,
        dataprocesser,
        emailSender,
        approvalWorkflow,
        apiFetcher,
        dailyReport,
        userRegistration
    ]
})



    



