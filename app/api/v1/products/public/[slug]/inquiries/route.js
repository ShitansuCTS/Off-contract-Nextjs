import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { createProductInquiryController } from "@/controllers/product/product-inquiry.controller";

export async function POST(req, { params }) {
  try {
    const { slug } = await params;
    let body;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "A valid enquiry body is required." },
        { status: 400 },
      );
    }

    const result = await createProductInquiryController({ slug, body, req });
    return NextResponse.json(
      {
        success: true,
        emailSent: result.emailSent,
        leadId: result.leadId,
        message: result.emailSent
          ? "Your inquiry was sent to the product seller."
          : "Your inquiry was saved, but the seller email could not be delivered. Please try again later.",
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { success: false, message: error.issues[0]?.message || "Please check your enquiry details." },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { success: false, message: error?.message || "Unable to submit your enquiry." },
      { status: error?.statusCode || 500 },
    );
  }
}
