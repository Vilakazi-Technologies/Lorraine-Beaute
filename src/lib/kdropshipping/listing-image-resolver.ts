/**
 * Official packshots for the current Anua, Isntree, rom&nd, LANEIGE, and
 * Beauty of Joseon listings.
 * The dropshipper sheet has no image column, so each name maps to the brand photo.
 */
const ANUA = "https://cdn.shopify.com/s/files/1/0753/1429/9158/files";
const ISNTREE = "https://cdn.shopify.com/s/files/1/0685/1762/5926/files";
const ROMAND = "https://cdn.shopify.com/s/files/1/0598/8578/1067/files";
const BOJ = "https://cdn.shopify.com/s/files/1/0558/4135/7989/files";
const LANEIGE_INT = "https://cdn.shopify.com/s/files/1/0914/4877/0862/files";
const LANEIGE_US = "https://cdn.shopify.com/s/files/1/0255/0189/2660/files";
const KEAUT = "https://cdn.shopify.com/s/files/1/0741/5182/1624/files";

const RULES: { test: RegExp; image: string; brands?: string[] }[] = [
  // LANEIGE and Beauty of Joseon: specific SKUs first, before the broader
  // laneige / relief sun / glow serum rules further down.
  {
    test: /flush pop|lip plumper/i,
    image: `${LANEIGE_INT}/FlushPopLipPlumper_ProductThumbnail.jpg?v=1775096480`,
  },
  {
    test: /cream skin/i,
    image: "https://cdn-image.oliveyoung.com/prdtImg/1434/20db99aa-d65f-4bd8-8074-367b31368ba5.jpg",
  },
  {
    test: /bouncy.*firm lip/i,
    image: `${LANEIGE_US}/B0D84WSNQK.PT06.jpg?v=1722537723`,
  },
  {
    test: /lip sleeping mask/i,
    image: `${LANEIGE_INT}/pdp_mig_2025-01-06-250103_final_INT_lip-sleeping-mask_pdp_thumbnail_01_1.jpg?v=1754037501`,
  },
  {
    test: /neo cushion.*glow/i,
    image: `${LANEIGE_INT}/HQ__Neo_Cushion_neo_cushion_the_glow_product_artwork_Help_02_8700x8700_1017_copy_d3040d6d-8bcb-4943-8c15-e59133d4b923.jpg?v=1773049648`,
  },
  {
    test: /water bank.*intensive.*special/i,
    image: "https://cdn-image.oliveyoung.com/prdtImg/1649/597d98b5-5991-4ee4-b7cc-53f1cea4e210.jpg",
  },
  {
    test: /water bank.*intensive/i,
    image: `${LANEIGE_US}/LN_WBIM_24AD_Packshot_01_V2.jpg?v=1709649079`,
  },
  {
    test: /water bank.*moisture cream/i,
    image: "https://cdn-image.oliveyoung.com/prdtImg/1321/49e34dc8-758f-465f-bbf1-b6a51f167382.jpg",
  },
  {
    test: /water bank.*serum|blueha/i,
    image: `${KEAUT}/eb815cdc47ae0e22be8d730c2cae5743-0.jpg?v=1686133412`,
  },
  {
    test: /blue energy.*duo/i,
    image: `${KEAUT}/0c5db94d-b57a-4b48-8f39-455aa1a85caa.jpg?v=1730693306`,
  },
  {
    test: /blue energy.*toner/i,
    image: `${KEAUT}/a24a0e52dfa2b587630308c70792d991-0.jpg?v=1686038278`,
  },
  {
    test: /active water.*toner|active water skin/i,
    image: `${KEAUT}/A00000013765704ko.jpg?v=1683860049`,
  },
  {
    test: /active water.*moist/i,
    image: `${KEAUT}/a_c8c9bcae-817c-4744-9109-bcaae90eab64.jpg?v=1793848075`,
  },
  {
    test: /relief sun.*(duo|double pack)|relief sun duo/i,
    image: `${BOJ}/03_1013_ReliefSunduo.jpg?v=1794360280`,
  },
  {
    test: /pore firming|red bean pdrn/i,
    image: `${BOJ}/01_0527__-US.jpg?v=1780177063`,
  },
  {
    test: /revive under eye|under eye patch.*ginseng|ginseng.*retinal/i,
    image: `${BOJ}/Revive-Under-Eye-Patch-Ginseng-Retinal_Beauty-of-Joseon_75154760-52559748202868.jpg?v=1768538256`,
  },
  {
    test: /hanbang|discovery kit/i,
    image: `${BOJ}/Hanbang-Serum-Discovery-Kit_Beauty-of-Joseon_185303-52106416816500.jpg?v=1762679795`,
  },
  {
    test: /green plum/i,
    image: `${BOJ}/green-plum-refreshing-toner-aha-bha-1-front.webp?v=1770279162`,
  },
  {
    test: /ground rice and honey/i,
    image: `${BOJ}/ground-rice-honey-glow-mask-1-front.webp?v=1770286001`,
  },
  {
    test: /ginseng moist sun/i,
    image:
      "https://cdn.shopify.com/s/files/1/0095/5600/0830/files/BEAUTY-OF-JOSEON-Ginseng-Moist-Sun-Serum-50ml-Lightweight-Korean-Sunscreen-Anti-ageing-PURESEOUL-UK-KBeauty-Shop_1800x1800.png?v=1705912338",
  },
  {
    test: /niacinamide 10 txa/i,
    image: `${ANUA}/anua-global-ampoule-serum-niacinamide-10-txa-4-serum-for-brightening-and-dark-spots-1239193722.jpg?v=1779177130`,
  },
  {
    test: /gua ?sha|guasha/i,
    image: `${ANUA}/anua-us-moisturizer-collagen-retinol-refining-gua-sha-cream-1239193702.jpg?v=1779174011`,
  },
  {
    test: /sunscreen stick|sunstick|glow finish/i,
    image: `${ANUA}/anua-us-sunscreen-invisible-glow-finish-sunstick-1241027759.jpg?v=1780290130`,
  },
  {
    test: /travel cleansing/i,
    image: `${ANUA}/anua-us-cleanser-heartleaf-pore-control-cleansing-oil-1239193742.jpg?v=1779181871`,
  },
  {
    test: /pore deep cleansing foam|quercetinol/i,
    image: `${ANUA}/anua-us-cleanser-heartleaf-quercetinol-pore-deep-cleansing-foam-1239193718.jpg?v=1779181814`,
  },
  {
    test: /capsule mist/i,
    image: "https://anua.kr/web/product/big/202608/2758dfe2ca3661ef6cb6469f042aebd9.png",
  },
  {
    test: /ufo cover/i,
    image: "https://romand.co.kr/web/product/extra/big/202607/5d4e81043bc7f314f58aeb94108519da.jpg",
  },
  {
    test: /juicy roll cheek/i,
    image: `${ROMAND}/01_RARE_APPLE_1.jpg?v=1770657185`,
  },
  {
    test: /juicy lasting tint/i,
    image: "/campaign/hd/pinterest-juicy-tint-with-product.jpg",
  },
  {
    test: /mellow eye/i,
    image: "https://romand.co.kr/web/product/big/202602/574807f295a2dcec7beda829c8ade104.jpg",
  },
  {
    test: /roll cake/i,
    image: "https://romand.co.kr/web/product/big/202606/104151da232fe2fa2b8973e2e3715902.jpg",
  },
  {
    test: /mellow stick/i,
    image: "https://romand.co.kr/web/product/big/202602/c97f21aa5f4a3987403f50b1c03e3744.jpg",
  },
  {
    test: /loose powder/i,
    image: "https://romand.co.kr/web/product/big/202602/5350e85aacc948776ea6921a9ed54165.jpg",
  },
  {
    test: /sheery/i,
    image: "https://romand.co.kr/web/product/big/202602/621a4025642cdbb451221620b9680a3d.jpg",
  },
  {
    test: /glassy bomb/i,
    image: "https://romand.co.kr/web/product/big/202602/c9b708886737b3f390c9bc2f689cd21e.jpg",
  },
  {
    test: /onion newpair ampoule plus|onion newpair ampoule\+/i,
    image: "https://isntree.com/web/product/big/202606/be9513116f877b15807ed133d85c627e.jpeg",
  },
  {
    test: /onion newpair ampoule/i,
    image: `${ISNTREE}/1788331956857_5627aba72a794f6cbeb5dfe4bbc786f2_8b999ff0-4262-4d38-84d0-42661729fa39.png?v=1789086906`,
  },
  {
    test: /plum peptide/i,
    image: `${ISNTREE}/Thum_Plum_Peptide_Booster_2000s.png?v=1776244564`,
  },
  {
    test: /ultra low molecular|ultra-low molecular/i,
    image: `${ISNTREE}/Thum_Ultra-Low_Molecular_Hyaluronic_Acid_Mask.png?v=1776405392`,
  },
  {
    test: /mugwort calming gauze/i,
    image: "https://isntree.com/web/product/big/202409/39d7644201aa10ba9b6d52a508a5664e.jpg",
  },
  {
    test: /watery sun gel/i,
    image: `${ISNTREE}/Thum_Hyaluronic_Acid_Watery_Sun_Gel.png?v=1776406101`,
  },
  {
    test: /glow serum/i,
    // Beauty of Joseon's photo: another brand's "Glow Serum" (Arencia) must not inherit it.
    brands: ["beauty of joseon"],
    image:
      "https://cdn.shopify.com/s/files/1/0558/4135/7989/files/glow-serum-propolis-niacinamide-1-front.webp?v=1770278801",
  },
  {
    test: /relief sun/i,
    brands: ["beauty of joseon"],
    image: "https://cdn.shopify.com/s/files/1/0558/4135/7989/files/03_0805__-_ROW.jpg?v=1787196277",
  },
  {
    test: /homme blue energy|arnez homme/i,
    image: "https://gdimg.gmarket.co.kr/4528930331/still/600?ver=1784697318",
  },
  {
    test: /neo cushion/i,
    image: "https://gdimg.gmarket.co.kr/4479508745/still/600?ver=1791772753",
  },
  {
    test: /water bank/i,
    image: "https://gdimg.gmarket.co.kr/2961518771/still/600?ver=1794377496",
  },
  {
    test: /ginseng renewing creamy mask/i,
    image: "https://www.cosmostore.org/storage/products/220/2196828.jpg",
  },
  {
    test: /first care activating perfecting serum/i,
    image: "/products/sulwhasoo-first-care-activating-perfecting-serum.jpg",
  },
  {
    test: /first care activating serum/i,
    image: "/products/sulwhasoo-first-care-activating-serum-vi.jpg",
  },
  {
    test: /time response skin reserve/i,
    image: "https://images-kr.amoremall.com/products/111380000498/111380000498_01.png?1783486344701",
  },
  {
    test: /mugwort calming powder wash/i,
    image: "https://isntree.com/web/product/big/202409/9ae852c5dfba4592efdc1c73407741f0.jpg",
  },
  {
    test: /hyaluronic acid water essence/i,
    image: "https://isntree.com/web/product/big/202409/e80375ee27fdd948818ee215ee45abb6.jpg",
  },
  {
    test: /gim pdrn|pdrn hydro firming cream/i,
    image: "https://isntree.com/web/product/big/202602/94af72cb26770771eebe7788aee2ff2b.jpg",
  },
  {
    test: /airy sun stick/i,
    image: "https://isntree.com/web/product/big/202505/9bdaf1c3fa8f49180e0a42ce045c5a3e.jpg",
  },
  {
    test: /hyper niacinamide/i,
    image: "https://isntree.com/web/product/big/202606/ca31ec5d00037355eadd3c2c35d76a5f.jpg",
  },
  {
    test: /fresh sun serum/i,
    image: "https://isntree.com/web/product/big/202507/95263fdb345efbb4920a260b569054d6.jpg",
  },
  {
    test: /onion fresh light sun stick/i,
    image: "https://isntree.com/web/product/big/202606/73435d7a5f4247fada86fa36a141092e.jpg",
  },
  {
    test: /gel cream plus 80/i,
    image: "https://isntree.com/web/product/big/202605/7e26a9bb24ad6f789dc4a269d2a5091c.jpg",
  },
  {
    test: /gel cream plus 50/i,
    image: "https://isntree.com/web/product/big/202606/4b77cc3cc58031807623be22a78efb8f.jpg",
  },
  {
    test: /airy body sun/i,
    image: "https://isntree.com/web/product/big/202605/2b476a5889111675da4aff29105f16a5.jpg",
  },
  {
    test: /bakuchiol|wild yam firming eye patch/i,
    image:
      "https://shopby-images.cdn-nhncommerce.com/Mall-No-51Yj/20241215/183637.791280000/%EB%B0%94%EC%BF%A0%EC%B9%98%EC%98%AC_%EC%95%84%EC%9D%B4%ED%8C%A8%EC%B9%98.jpg",
  },
];

export function resolveListingImage(productName: string, brand: string): string | null {
  const name = productName.trim();
  const house = (brand ?? "").trim().toLowerCase();
  for (const { test, image, brands } of RULES) {
    if (!test.test(name)) continue;
    // A rule tagged with brands only applies to that house's own listing.
    if (brands && !brands.includes(house)) continue;
    return image;
  }
  return null;
}
