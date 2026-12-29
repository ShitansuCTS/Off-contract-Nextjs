import { createProductInquiryService } from "@/services/product/product-inquiry.service";

export const createProductInquiryController = async ({ slug, body, req }) => {
  return createProductInquiryService({ slug, body, req });
};
