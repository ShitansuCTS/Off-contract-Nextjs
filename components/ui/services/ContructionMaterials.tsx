"use client";

import { useEffect } from "react";
import Link from "next/link";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { usePublicProductsStore } from "@/stores/usePublicProductsStore";
import "react-loading-skeleton/dist/skeleton.css";
import "@/styles/public/services/constructsionMetrial.css";

const fallbackImage = "/assets/img/all-images/products/1.jpeg";

export default function ContructionMaterials() {
    const products = usePublicProductsStore((state) => state.products);
    const loading = usePublicProductsStore((state) => state.loading);
    const error = usePublicProductsStore((state) => state.error);
    const fetchPublicProducts = usePublicProductsStore((state) => state.fetchPublicProducts);
    const pagination = usePublicProductsStore((state) => state.pagination);
    const setPage = usePublicProductsStore((state) => state.setPage);

    useEffect(() => {
        fetchPublicProducts();
    }, [fetchPublicProducts]);

    return (
        <section className="construction-products-section" id="construction-items">
            <div className="container">
                <header className="construction-products-heading">
                    <h2>Construction Products</h2>
                    <p>Explore products from construction suppliers and find the right fit for your project.</p>
                </header>

                {loading ? (
                    <SkeletonTheme baseColor="#e9efed" highlightColor="#f8faf9">
                        <div className="row g-4" aria-label="Loading construction products">
                            {Array.from({ length: 8 }, (_, index) => (
                                <div className="col-xl-3 col-lg-4 col-md-6" key={index}>
                                    <div className="construction-product-card construction-product-skeleton" aria-hidden="true">
                                        <Skeleton className="construction-product-skeleton-image" />
                                        <div className="construction-product-card-body">
                                            <div className="construction-product-title-row">
                                                <Skeleton width="68%" height={23} />
                                                <Skeleton width={64} height={25} borderRadius={8} />
                                            </div>
                                            <Skeleton count={3} height={15} className="mt-3" />
                                            <div className="construction-product-card-footer">
                                                <Skeleton width={150} height={46} borderRadius={30} />
                                                <Skeleton width={94} height={38} borderRadius={10} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </SkeletonTheme>
                ) : error ? (
                    <div className="construction-products-message text-danger" role="alert">{error}</div>
                ) : products.length === 0 ? (
                    <div className="construction-products-message">No products found.</div>
                ) : (
                    <>
                        <div className="row g-4">
                            {products.map((item, index) => {
                                const productUrl = `/products/${item.category?.slug || "category"}/${item.subCategory?.slug || "general"}/${item.slug}`;
                                const availability = item.stock == null
                                    ? "Availability on request"
                                    : item.stock > 0
                                        ? "In stock"
                                        : "Out of stock";

                                return (
                                    <div className="col-xl-3 col-lg-4 col-md-6" key={item.id}>
                                        <article className="construction-product-card">
                                            <Link href={productUrl} className="construction-product-image-link" aria-label={`View ${item.title}`}>
                                                <div className="construction-product-image">
                                                    <img
                                                        src={item.imageUrl || fallbackImage}
                                                        alt={item.title}
                                                        width={640}
                                                        height={420}
                                                        loading={index === 0 ? "eager" : "lazy"}
                                                        fetchPriority={index === 0 ? "high" : "auto"}
                                                        decoding="async"
                                                    />
                                                    <span className="construction-product-category">{item.category?.name || "Construction Items"}</span>
                                                    <span className={`construction-product-availability ${item.stock != null && item.stock <= 0 ? "is-unavailable" : ""}`}>
                                                        <span aria-hidden="true" />{availability}
                                                    </span>
                                                </div>
                                            </Link>

                                            <div className="construction-product-card-body">
                                                <div className="construction-product-title-row">
                                                    <h3><Link href={productUrl}>{item.title}</Link></h3>
                                                    {item.brand && <span className="construction-product-brand">{item.brand}</span>}
                                                </div>
                                                <p className="construction-product-description">
                                                    {item.description?.trim() || "Contact the supplier for product details and current availability."}
                                                </p>
                                                <div className="construction-product-card-footer">
                                                    <Link href={productUrl} className="construction-product-view-link">
                                                        View product <span aria-hidden="true">→</span>
                                                    </Link>
                                                    <div className="construction-product-price">
                                                        <span>{item.price == null ? "Request price" : `₹${item.price.toLocaleString("en-IN")}`}</span>
                                                        {item.price != null && <small> / {item.unit || "unit"}</small>}
                                                    </div>
                                                </div>
                                            </div>
                                        </article>
                                    </div>
                                );
                            })}
                        </div>

                        {pagination && pagination.totalPages > 1 && (
                            <nav className="construction-products-pagination" aria-label="Product pages">
                                <button disabled={!pagination.hasPrev} onClick={() => setPage(pagination.page - 1)} className="pagination-btn" aria-label="Previous page">←</button>
                                {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, index) => {
                                    const pageNumber = index + 1;
                                    return (
                                        <button
                                            key={pageNumber}
                                            onClick={() => setPage(pageNumber)}
                                            className={pagination.page === pageNumber ? "pagination-number active" : "pagination-number"}
                                            aria-current={pagination.page === pageNumber ? "page" : undefined}
                                        >
                                            {pageNumber}
                                        </button>
                                    );
                                })}
                                {pagination.totalPages > 5 && <>
                                    <span aria-hidden="true">…</span>
                                    <button onClick={() => setPage(pagination.totalPages)} className="pagination-number">{pagination.totalPages}</button>
                                </>}
                                <button disabled={!pagination.hasNext} onClick={() => setPage(pagination.page + 1)} className="pagination-btn" aria-label="Next page">→</button>
                            </nav>
                        )}
                    </>
                )}
            </div>
        </section>
    );
}
