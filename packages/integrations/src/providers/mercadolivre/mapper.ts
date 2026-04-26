import type { ProductImportInput } from '@vitrio/validation'
import type { MLItemResponse, MLSearchResult } from './dtos'
import type { MLScrapedProduct } from './scraper-dtos'

export function mapMLItemToImport(item: MLItemResponse): ProductImportInput {
    return {
        source: 'mercadolivre',
        sourceProductId: item.id,
        title: item.title,
        currentPrice: item.price,
        originalPrice: item.original_price ?? undefined,
        currency: item.currency_id,
        isAvailable: item.available_quantity > 0 && item.status === 'active',
        stockQuantity: item.available_quantity,
        thumbnailUrl: item.thumbnail?.replace('http:', 'https:'),
        sourceUrl: item.permalink,
        rating: undefined,
        reviewCount: 0,
        sellerExternalId: String(item.seller_id),
        images: item.pictures.map((pic) => ({
            url: pic.secure_url || pic.url,
        })),
        attributes: item.attributes
            .filter((attr) => attr.value_name)
            .map((attr) => ({
                key: attr.name,
                value: attr.value_name!,
                group: attr.attribute_group_name ?? undefined,
            })),
    }
}

export function mapMLSearchResultToImport(result: MLSearchResult): ProductImportInput {
    return {
        source: 'mercadolivre',
        sourceProductId: result.id,
        title: result.title,
        currentPrice: result.price,
        originalPrice: result.original_price ?? undefined,
        currency: result.currency_id,
        isAvailable: result.available_quantity > 0,
        thumbnailUrl: result.thumbnail?.replace('http:', 'https:'),
        sourceUrl: result.permalink,
        sellerName: result.seller?.nickname,
        sellerExternalId: result.seller ? String(result.seller.id) : undefined,
        reviewCount: 0,
        attributes: result.attributes
            .filter((attr) => attr.value_name)
            .map((attr) => ({
                key: attr.name,
                value: attr.value_name!,
                group: attr.attribute_group_name ?? undefined,
            })),
    }
}

export function mapScrapedProductToImport(product: MLScrapedProduct): ProductImportInput {
    return {
        source: 'mercadolivre',
        sourceProductId: product.id,
        title: product.title,
        currentPrice: product.currentPrice,
        originalPrice: product.originalPrice ?? undefined,
        currency: product.currency,
        isAvailable: true,
        thumbnailUrl: product.thumbnailUrl,
        sourceUrl: product.permalink,
        shortDescription: product.description?.substring(0, 250) ?? undefined,
        longDescription: product.description ?? undefined,
        rating: product.rating ?? undefined,
        reviewCount: product.reviewCount,
        sellerName: product.sellerName ?? undefined,
        categoryName: product.categoryPath ?? undefined,
        images: product.images.map((url) => ({ url })),
        attributes: product.attributes.map((attr, i) => ({
            key: attr.key,
            value: attr.value,
            group: undefined,
        })),
    }
}

