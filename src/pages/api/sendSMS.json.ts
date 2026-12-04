
export const prerender = false;

import type { APIRoute } from 'astro';
import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";


//vercel
const smsIDKey = process.env.AWS_SNS_KEY
const smsHemligKey = process.env.AWS_SNS_HEMLIG
const smsSenderID = process.env.SMS_SENDER_ID 
const awsRegion = process.env.AWS_REGION
const snsCGMobilNummer = process.env.AWS_SNS_NUMBER
const snsSkysportNummer = process.env.AWS_SNS_SKY_NUMBER

//local SMS via AWS SNS
/* const smsIDKey="AKIAQPMQAGARLOVZ3EFI"
const smsHemligKey="RbUHdzcv2ZDJU15E+7ggm7+TmHwBnDfCF3Jlnpb1"
const awsRegion="eu-north-1"
const smsSenderID="Skysport" */




const snsClient = new SNSClient({
  region: awsRegion,
  credentials: {
    accessKeyId: smsIDKey,
    secretAccessKey: smsHemligKey,
  },
});

console.log('SNS Client initialized with region:', awsRegion);

export const POST: APIRoute = async ({ request }) => {

  if (request.headers.get('Content-Type') === 'application/json') {
    const formData = await request.json()
    const name = formData.name
    const email = formData.email
    const tel = formData.tel
    const TandemDate = formData.Tdate
    const Meddelande = formData.message
    const smsMobilNummer = '+46705699089'
    //const smsMobilNummer = '+46722323010'
    const smsMessage = 'Tandembokning: ' + TandemDate + '\n' + 'Telefon: ' + tel + '\n' + 'Namn: ' + name + '\n'  + 'Meddelande: ' + Meddelande + '\n' + 'Epost: ' + email ;

    const response = await snsClient.send(
      new PublishCommand({
        Message: smsMessage,
        PhoneNumber: smsMobilNummer,
        MessageAttributes: {
            'AWS.SNS.SMS.SenderID': {
                'DataType': 'String',
                'StringValue': smsSenderID
            }
        }
      }),
    );
    console.log(response);
      
    return new Response(JSON.stringify(smsMessage), {
      status: 200,

    })  
 }
return new Response(null, { status: 400 }) 
}
