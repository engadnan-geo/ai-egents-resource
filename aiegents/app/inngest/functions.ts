import { inngest } from "./client";

export const simpleGreate = inngest.createFunction(
    
    {
        id:"simple-greate"

},
{
    event:"greet/user"
},
async({event,step})=>{
    const result=await step.run("say-hello",async()=>{
        return `hello ${event.data.name}`
    })
    return result
}

);

export const dataprocesser=inngest.createFunction(
    
    {
        id:"dataprocesser"

},

{
    event:"process/data"
},
async({event,step})=>{
   //step1
   const rawdata=await  step.run("fetch-data",async()=>{
    console.log("fetching data")
    await new Promise((resolve)=>{
        setTimeout(resolve,3000)
    })
    return {
        users:["ali","ahmed","mohamed"]
    }
   })

   //step2
   const transformdata=await step.run("transform-data",async()=>{
       console.log("transforming data")
    return rawdata.users.map((name)=>name.toUpperCase())
   })
//   step3
const savedata=await step.run("save-data",async()=>{
    console.log("saving data")
    return transformdata
})
await new Promise((resolve)=>{
    setTimeout(resolve,2000)
})

return savedata


       
   })



   export const emailSender=inngest.createFunction(
    
    {
        id:"email-sender"

},
{
    event:"send-email"
},

async({event,step})=>{
//step1 send email

const {emails}=event.data

const results=[]

for(const email of emails){

    //send email
const result=await step.run("send-email",async()=>{

    console.log("sending email")
    await new Promise(resolve=>setTimeout(resolve,2000))
    return{email,status:"success",timestamp:new Date().toISOString()}
})
results.push(result)

if(email !== emails[emails.length-1]){
    await step.sleep("wait email for -nextemail",3000)
}

}

}




)



export const approvalWorkflow = inngest.createFunction(
  { id: "approval-workflow" },
  { event: "workflow/start" },
  async ({ event, step }) => {
    const { requestId, action } = event.data;

    // Step 1: Process the request
    const processed = await step.run("process-request", async () => {
      console.log(`Processing request: ${action}`);
      return { requestId, action, status: "pending_approval" };
    });

    // Step 2: Wait for approval (up to 1 hour)
    const approval = await step.waitForEvent("wait-for-approval", {
      event: "workflow/approval",
      timeout: "1m",
      match: "data.requestId", // Match on requestId
    });

    if (!approval) {
      return {
        requestId,
        status: "timeout",
        message: "Approval not received within 1 hour"
      };
    }

    // Step 3: Execute approved action
    const result = await step.run("execute-action", async () => {
      if (approval.data.approved) {
        console.log(`Executing approved action: ${action}`);
        return { requestId, status: "completed", action };
      } else {
        return { requestId, status: "rejected", reason: approval.data.reason };
      }
    });

    return result;
  }
);


export const apiFetcher = inngest.createFunction(
  { id: "api-fetcher" },
  { event: "api/fetch" },
  async ({ event, step }) => {
    const { url } = event.data;

    // This will automatically retry if it fails
    const data = await step.run("fetch-api", async () => {
      console.log(`Fetching from ${url}...`);

      // Simulate random failures (for demo)
      if (Math.random() > 0.3) {
        throw new Error("API temporarily unavailable");
      }

      return { url, data: "Success!" };
    });

    return data;
  }
);


export const dailyReport = inngest.createFunction(
  { id: "daily-report" },
  // Run every minute (for testing - change to "0 9 * * *" for 9 AM daily)
  { cron: "*/1 * * * *" }, // Every minute
  async ({ step }) => {
    const report = await step.run("generate-report", async () => {
      const timestamp = new Date().toISOString();
      console.log(`📊 Generating daily report at ${timestamp}`);

      // Simulate report generation
      return {
        date: new Date().toDateString(),
        metrics: {
          users: Math.floor(Math.random() * 1000),
          revenue: Math.floor(Math.random() * 10000),
        },
        generatedAt: timestamp,
      };
    });

    return report;
  }
);







export const userRegistration = inngest.createFunction(
  { id: "approval-workflow" },
  { event: "workflow/user-registration" },
  async ({ event, step }) => {
    const { email, name } = event.data;

    // Step 1: Process the request
    const register = await step.run("process-request", async () => {
      console.log(`Processing request: ${name}`);
      return { email, name, status: "pending_approval" };
    });

    // Step 2: Wait for approval (up to 1 hour)
    const approval = await step.waitForEvent("wait-for-approval", {
      event: "workflow/approval",
      timeout: "1m",
      match: "data.email", // Match on requestId
    });

    if (!approval) {
      return {
        email,
        status: "timeout",
        message: "Approval not received within 1 hour"
      };
    }

    // Step 3: Execute approved action
    const result = await step.run("execute-action", async () => {
      if (approval.data.approved) {
        console.log(`Executing approved action: ${name}`);
        return {email, status: "completed",name };
      } else {
        return { email, status: "rejected", reason: approval.data.reason };
      }
    });

    return result;
  }
);


