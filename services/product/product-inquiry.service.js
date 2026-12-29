import validator from "validator";
import xss from "xss";
import { prisma } from "@/lib/prisma";
import { sendProductInquiryEmail } from "@/lib/mail";
import { productInquirySchema } from "@/validations/product-inquiry.validation";

export const createProductInquiryService = async ({ slug, body, req }) => {
  const input = productInquirySchema.parse(body);
  const product = await prisma.product.findFirst({
    where: { slug, status: "ACTIVE" },
    include: {
      user: { select: { id: true, email: true, role: true } },
      company: { select: { name: true } },
      category: { select: { name: true, slug: true } },
      subCategory: { select: { name: true, slug: true } },
    },
  });

  if (!product) {
    const error = new Error("This product is no longer available.");
    error.statusCode = 404;
    throw error;
  }

  if (!product.user?.email) {
    const error = new Error("The product seller does not have an email address available.");
    error.statusCode = 409;
    throw error;
  }

  const customer = {
    name: xss(input.name),
    email: validator.normalizeEmail(input.email) || input.email.toLowerCase(),
    phone: xss(input.phone),
    message: xss(input.message),
  };
  const productDetails = {
    id: product.id,
    slug: product.slug,
    title: product.title,
    price: product.price,
    unit: product.unit,
    brand: product.brand,
    productModel: product.productModel,
    category: product.category?.name || null,
    subCategory: product.subCategory?.name || null,
    company: product.company?.name || null,
  };

  const lead = await prisma.lead.create({
    data: {
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      subject: `Product inquiry: ${product.title}`,
      message: customer.message,
      formType: "MATERIAL_INQUIRY",
      assignedToId: product.user.id,
      sourcePage: `/products/${product.category?.slug || "category"}/${product.subCategory?.slug || "general"}/${product.slug}`,
      sourceWebsite: req.nextUrl.origin,
      ipAddress: req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null,
      formData: { product: productDetails },
    },
    select: { id: true, createdAt: true },
  });

  try {
    await sendProductInquiryEmail({
      to: product.user.email,
      replyTo: customer.email,
      customer,
      product: productDetails,
      productUrl: new URL(lead.sourcePage, process.env.NEXT_PUBLIC_APP_URL || req.nextUrl.origin).toString(),
    });
    return { leadId: lead.id, emailSent: true };
  } catch (error) {
    console.error("PRODUCT_INQUIRY_EMAIL_FAILED", {
      leadId: lead.id,
      productId: product.id,
      error: error instanceof Error ? error.message : "Unknown email error",
    });
    return { leadId: lead.id, emailSent: false };
  }
};
