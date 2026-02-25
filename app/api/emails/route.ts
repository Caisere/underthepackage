// import { NextRequest, NextResponse } from "next/server";
// import { Resend } from "resend";
//
// const resend = new Resend(process.env.RESEND_API_KEY);
//
// export async function POST(req: NextRequest) {
//   try {
//     const { name, email, packageName } = await req.json();
//     console.log(name, email, packageName);
//
//     if (!name && !email && !packageName) {
//       return NextResponse.json({
//         status: "fail",
//         message:
//           "Required field missing. Please, provide the necessary requirement",
//       });
//     }
//
//     const { data, error } = await resend.emails.send({
//       from: 'onboarding@resend.dev', //TODO replace with real domain in production
//       to: email,
//       subject: "Package Request on UnderThePackage",
//       html: "<p>Your Request for a Package has been successfully submitted and you'll be notify once it's available. Thanks</p>", //TODO - replace with react.email component for better email templeate
//     });
//
//     if (error) {
//       return Response.json({ error }, { status: 500 });
//     }
//
//     // return Response.json(data);
//
//     return NextResponse.json({
//       status: "success",
//       message: "Submitted Successfully",
//       data: data
//     });
//   } catch (error) {
//     return NextResponse.json({
//       status: "fail",
//       message: error,
//     });
//   }
// }
