export const INITIAL_TRANSACTIONS = [
  {
    id: "tx-1",
    date: "24 Oct, 2023",
    storeName: "Electra Electronics",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXdjHSvRorDOVPj7RQczvscT558FMeZO75KBY0V19KGXE-xNcWDc7QJuSAUlYGPV_JackDqOtnFXk4ysXu4GhaGqDFwPIVtnSS_UXAngx0o-yownK2HA6iO8eDoUS_Go_M69jBGdqNNA6cgVtC9pJN8bCNKsTDr1chqfZXVnEK7ldxSr7p9tWAMWn2Z74S37V4HbCCM084ttuT9H1dIpaUDU3LJSYN7L1idduyel8gMl3M8z961Nle11BBvJ6KztnwKFLoEEs1kLI",
    amount: 45999.00,
    cashback: 1379.97,
    status: "Pending"
  },
  {
    id: "tx-2",
    date: "20 Oct, 2023",
    storeName: "Urban Chic Fashion",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-wO-WmzY5qWVk9OXHzV5Ez1uOhQ31GJk5fh4en6DrMepU_S7uYjEAke8MBLcVT39OEzNfcrhGo-017LIEwtmrkaCeuDIYoddYml8B8IQ9g57jWDz5VT7TgpCWPwCT4k3yb4Li3wEXNXme7S8i0YK0B-693pogyysEok27UnqDZYvA7EW8tRvj6aYFTO9u8BUQNOxYDHp0b3yVq45dQQFcbj0LlkYrDtOx-s6uct32nyvcdrFZHwxl6J0UrmqMngZ6Z5DA6r-FZlE",
    amount: 2450.00,
    cashback: 245.00,
    status: "Confirmed"
  },
  {
    id: "tx-3",
    date: "18 Oct, 2023",
    storeName: "Green Leaf Groceries",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAx6pa-uIMAuQO0yQo1x24OSQ_kqIlltdD-9yrbQoksnqq8GYDCjyUYcJ22r8UW6ZIZ1WiaAzxshY5bbFreMYYDZ-vgu6xZA74WA2bP46VPq1mc0_ihXjLiFp1m1NyngMn169pp0lhsWebOW5M7COKXhjFB7_RRaTHIrjVGXM949cCWMo5AH2j1JR5LBzXnglWM4V8Ow-9DUUQMJ62UvPglTMApVGlytiUd7tUD4FxmRYE6CANhdu_p0IelciM7zCmqvTdZNrIVAl4",
    amount: 1200.00,
    cashback: 36.00,
    status: "Confirmed"
  },
  {
    id: "tx-4",
    date: "15 Oct, 2023",
    storeName: "SkyBound Travel",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7peogt37B2I7jsmoS4E6MXBB-GKUEjNN6efMczKtIXQTcjx-B0vgbh0OX1EjteN8EGZOjukwiLvx3hlFvctMFML0qNJ0FqLaq5IbNKT6x1hjRrS2JkaWhCE_meHysPGj0IExJ7fHyKtyN_F3PynezfpoX3Ie8BCKNPZSQB2VAJRjJ7LOK2R7mW5mS5-iCOfC_7V9raDMm_3YWQNN2hY1U2chbXkxdiEAKpLnHRjtughYzHfEYLglXMZDBM-jwzOoTwetAIuk6vYg",
    amount: 18400.00,
    cashback: 552.00,
    status: "Cancelled"
  }
];

export const STORES = {
  amazon: {
    id: "amazon",
    name: "Amazon India",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0KQ2GF0BeN6IYPSx_dlKZUyaaZubwuOtG7RMADPuer-8LrJVEIuYa7hD1Bf9nJPqP3fZa4JfCQAAZlthy6liIkK661PDrmBmsQeP_TsBJFstyXlDxmperoRqsiuHNe9HgkX3meBlXmTg0V-INd4sZEMJnEMTMeBEPHD-GXDN84VgN5gfy-2kEsyl3SShgJo6I7MurlRT78mwcq78bcvY-LKYlE4nTK76peT0rQMlEQR7uPlcEoPsEtmcBAQouNdVRmfAM8mSk41o",
    description: "Shop for electronics, fashion, home essentials, and more at Amazon India. Get exclusive Nainix rewards and up to 12% cashback on every purchase.",
    verified: true,
    cashbackRate: "Up to 12% Cashback",
    avgTracking: "48 Hours",
    avgConfirmation: "60-90 Days",
    rates: [
      { category: "Electronics", rate: "Up to 8%" },
      { category: "Fashion", rate: "Up to 12%" },
      { category: "Home Decor", rate: "Up to 10%" },
      { category: "Appliances", rate: "Up to 5%" }
    ],
    coupons: [
      {
        id: "amz-c1",
        title: "Flat ₹500 OFF on Mobiles & Tablets",
        description: "Min. Purchase of ₹15,000",
        tag: "Verified",
        tagColor: "bg-tertiary-fixed text-on-tertiary-fixed",
        expiryText: "Ends in 2 days",
        code: "AMZ500MOB",
        type: "code"
      },
      {
        id: "amz-c2",
        title: "Extra 10% Off on Amazon Brands",
        description: "No Minimum Transaction Required",
        tag: "Hot Deal",
        tagColor: "bg-primary-fixed text-on-primary-fixed",
        expiryText: "1.2k Used Today",
        code: "AMZ10BRAND",
        type: "deal"
      },
      {
        id: "amz-c3",
        title: "Up to 60% Off on Fashion Essentials",
        description: "Levi's, Allen Solly & more",
        tag: "Verified",
        tagColor: "bg-tertiary-fixed text-on-tertiary-fixed",
        expiryText: "Active Code",
        code: "AMZFASH60",
        type: "code"
      },
      {
        id: "amz-c4",
        title: "Free Delivery on First Order",
        description: "Eligible on select items only",
        tag: "New",
        tagColor: "bg-secondary-fixed text-on-secondary-fixed",
        expiryText: "New Users Only",
        code: "AMZFREESHIP",
        type: "deal"
      }
    ],
    terms: [
      "Cashback is not applicable on Gift Cards & Gold/Silver coins.",
      "Ensure your Amazon cart is empty before clicking out from Nainix.",
      "Do not use other browser extensions while shopping.",
      "Cashback is tracked within 48-72 hours of purchase."
    ]
  },
  flipkart: {
    id: "flipkart",
    name: "Flipkart",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuD38Bzlv0FvGZUONgXs7WVa-UkebOJK48ls9oaPxKvKGd1Oxf3u6ngD8Iu_fF92JfQmTFARe1Vxa-TUxnjc86BqQer3h-aRM_QC68EC5hpBCZbqMu4Bl1LziTANT5dbShiWy5JssYD5c2gEzXP-WiZs19Fd4WJz4A6mDGYaiwJnBnaQN1FiPgqSBVGfVuxgdXjMr3Zk-lkRxa4c6lEu6iW68_FI3qemVrAdfmn4OicTQGPIGLubNS9aaRbd6UBhSyCRlpn9AZFMIC0",
    description: "Discover a wide range of products including home items, books, and groceries. Earn verified cashback of up to 10% on every order through Nainix.",
    verified: true,
    cashbackRate: "Up to 10% Cashback",
    avgTracking: "24 Hours",
    avgConfirmation: "45-60 Days",
    rates: [
      { category: "Electronics", rate: "Up to 6%" },
      { category: "Fashion", rate: "Up to 10%" },
      { category: "Home & Kitchen", rate: "Up to 8%" },
      { category: "Appliances", rate: "Up to 6%" }
    ],
    coupons: [
      {
        id: "fk-c1",
        title: "Extra ₹250 Off on Electronics",
        description: "Minimum cart value of ₹10,000",
        tag: "Verified",
        tagColor: "bg-tertiary-fixed text-on-tertiary-fixed",
        expiryText: "Ends in 3 days",
        code: "FK250ELEC",
        type: "code"
      },
      {
        id: "fk-c2",
        title: "Flat 10% Off on Home Decor",
        description: "Minimum purchase of ₹1,999",
        tag: "Hot Deal",
        tagColor: "bg-primary-fixed text-on-primary-fixed",
        expiryText: "Active Deal",
        code: "FKHOME10",
        type: "deal"
      }
    ],
    terms: [
      "Cashback is calculated on the order amount excluding taxes and shipping.",
      "Do not open other shopping tabs after redirection.",
      "Cashback tracking usually takes 24 hours."
    ]
  },
  myntra: {
    id: "myntra",
    name: "Myntra",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuBf8ZMotinnrEHaKVFQzkTfjbQpf2pbRZrh2cRScPCO_UbvDiM3Skcgntoq8NCnEGh17YCFi9aVgJcX5UoqaPotZZKiVnbP4VwsiSbbPWdXCGG1jXexToqZU_H9rRnoYBwxS3xkmsC_MrFpFE60dmEuZretg9DWd5XQ2SmpeA9S97YKG4iAHJU7DuIgHPBtS3xyE1K7qiqpWepOpGeMpbySb_9w76L8CnnD5jZZERLw9khpTWXgaF9VAwGzTHdNDAe-pHJM7tW_Zyw",
    description: "Shop for the latest trends in fashion, footwear, beauty products, and accessories. Earn flat ₹500 back or up to 6% cashback on premium fashion brands.",
    verified: true,
    cashbackRate: "Flat ₹500 Back",
    avgTracking: "48 Hours",
    avgConfirmation: "60-75 Days",
    rates: [
      { category: "Fashion & Apparels", rate: "Flat ₹500" },
      { category: "Accessories", rate: "Up to 6%" },
      { category: "Footwear", rate: "Up to 5%" }
    ],
    coupons: [
      {
        id: "my-c1",
        title: "Flat ₹400 Off on Myntra Insider",
        description: "Valid on orders above ₹2,499",
        tag: "Verified",
        tagColor: "bg-tertiary-fixed text-on-tertiary-fixed",
        expiryText: "Ends today",
        code: "MY400INSIDE",
        type: "code"
      }
    ],
    terms: [
      "Applicable only on items purchased through Myntra App/Web via Nainix.",
      "Not valid on Myntra Gift Cards.",
      "Tracking time can take up to 48 hours."
    ]
  },
  tatacliq: {
    id: "tatacliq",
    name: "Tata CLiQ",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhw8NFnI6HQ3zAf4WDk-8dzbWyGLd8joIk8NUSGZF5zvMpcYLX-qhqqDf9MAwntJ1rvck4CA9onuXZHxKcdz2mYGdspTgpHSZeCn9HVjio8kxO9dBL-GncZjuvfBhPARAvRQ6zU7wko59OJ9awlFL2oHhR4OMj3zPmmsEqSgDly8MNPwuBqfXacS9CEkBNnrLaK5k6anabZnCHtFnbDNwsHiwkmwLhmoM_2WvjbrZWEW65XRYPn1xcYQIdOwfbazcSbNzRGOqv_FE",
    description: "Discover luxury fashion, smart gadgets, and high-end home appliances. Earn up to 8% cashback on high-conversion brands at Tata CLiQ.",
    verified: true,
    cashbackRate: "Up to 8% Cashback",
    avgTracking: "72 Hours",
    avgConfirmation: "90 Days",
    rates: [
      { category: "Luxury Fashion", rate: "Up to 8%" },
      { category: "Electronics", rate: "Up to 5%" }
    ],
    coupons: [
      {
        id: "tc-c1",
        title: "Up to 15% Off on Tata CliQ Luxury",
        description: "No minimum spend required",
        tag: "New",
        tagColor: "bg-secondary-fixed text-on-secondary-fixed",
        expiryText: "Limited Time",
        code: "TCLUXE15",
        type: "code"
      }
    ],
    terms: [
      "Cashback takes up to 72 hours to reflect.",
      "Order cancellation voids cashback."
    ]
  },
  bigbasket: {
    id: "bigbasket",
    name: "BigBasket",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAg8DBOjefDfIlhv6Y3infG_73YBO4BCLJ5hTpNp7eQN1sOuZPgl7fZm7szlltQIxYdkKSVhcAbJsBeRoOWV_JHwtz5a2A_d6IIFH2CkiB8ydbfBVPg4zue9wfJFc1UhmtAUDrdwb26HnZQj0O7f1QbF8BDEXb3u_KozjUZEJGMbrWBFNePwbjtF0yy8YCNd8cGaeHLu-7vEsvNxZfJ1JZkww_MqMqbr7Ey3r8_TGT4WF6a5SybcBbaxPABswxz7M1W213WBSpNAU4",
    description: "Get all your groceries and fresh produce delivered to your doorstep. Earn flat ₹200 back or up to 5% cashback on weekly groceries.",
    verified: true,
    cashbackRate: "Up to 5% Cashback",
    avgTracking: "24 Hours",
    avgConfirmation: "30-45 Days",
    rates: [
      { category: "Fresh Produce", rate: "Up to 5%" },
      { category: "Gourmet Foods", rate: "Up to 5%" },
      { category: "Households", rate: "Up to 3%" }
    ],
    coupons: [
      {
        id: "bb-c1",
        title: "Flat ₹150 Off on First Order",
        description: "Valid on orders of ₹1,000 & above",
        tag: "Verified",
        tagColor: "bg-tertiary-fixed text-on-tertiary-fixed",
        expiryText: "First-time Users",
        code: "BBFIRST150",
        type: "code"
      }
    ],
    terms: [
      "Cashback is valid only for orders shipped successfully.",
      "Transactions reflect within 24 hours in the wallet."
    ]
  },
  nykaa: {
    id: "nykaa",
    name: "Nykaa Luxe",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4OM8JYq991EIa2WoCY_UAPPdKz0_yDZ9RGq6lzTfw3XHKYct6L1tc2ygZilstucJUg_qFlFVNLKIrfSemERqNJHktljPuXyeBNNmKpSkh-NO4SmgQxthov1SHs5X8kNh3SpkxoqkiwaxeCBgLPBEjRV9zBJfcOZ-L2j8ILLVRRu3imR4LgAb_SnoDc_etDeMbByyw9btEpzQHIwO0VWzzl8H-0mZiKLUZe855QEnVYF2zwZeNCsnShaBFbiK4WS9IigIIrNYhULc",
    description: "Indulge in luxury skincare, premium cosmetics, and wellness products. Earn flat 15% cashback and exclusive rewards on Nykaa Luxe purchases.",
    verified: true,
    cashbackRate: "Flat 15% Rewards",
    avgTracking: "48 Hours",
    avgConfirmation: "60 Days",
    rates: [
      { category: "Cosmetics & Makeup", rate: "Flat 15%" },
      { category: "Luxury Skincare", rate: "Flat 12%" },
      { category: "Fragrances", rate: "Flat 10%" }
    ],
    coupons: [
      {
        id: "ny-c1",
        title: "Free Skincare Mini Kit on orders above ₹3,000",
        description: "No coupon code required",
        tag: "Verified",
        tagColor: "bg-tertiary-fixed text-on-tertiary-fixed",
        expiryText: "While stock lasts",
        code: "NYMINIKIT",
        type: "deal"
      }
    ],
    terms: [
      "Cashback tracks within 48 hours of purchase.",
      "Applicable on Nykaa Luxe catalogue items."
    ]
  }
};

export const HOT_DEALS = [
  {
    id: "deal-1",
    storeName: "Amazon India",
    storeId: "amazon",
    storeLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBwSbToHtUPLUjBNl2KqYTU8D2bHkx-Sb5mrVMXMjWxWSn36nhlxdlebqVdel7IFqj1VisISokauOMrrT055xK3ov_pZM2VcFZMh0F10uyiaCIlyiAIWtXd4eit7fMQ9joTITRNB0b_4VgixnwfO4gG_e8yJc3-5UVBCY1TOXGASGOpq_5sbh9ZFRAdNEwBQLd8MgdLDFr_CPQzgpjooD2z5XF-9KKk7-nw5TA-m8hAQWomoPHm7iS2HgAXdQO5A6wL2nlu9HOh1M",
    title: "Logitech G733 Lightspeed Wireless Headset",
    price: 11499,
    originalPrice: 15495,
    discount: "25% OFF",
    cashbackAmount: "₹1,149 Real Cash Back",
    cashbackNumeric: 1149,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_kW0y1SNUFbAlNGrW7NUr-V23xj4g8bqp5XhDQW56FXtchhe02bSAGrQzJ0kwDibfbClNiNokhd4HS1v2HFLu3ddf_D7EpdCcEe41iwW_BeqXdIkJAVy1vcdenqOMXF5JrzEfOl-UzHcOKCRKmsy2tLRjhkAnzA1gZwh6-mAJEj4T7cok96j6ldQ56Teqcd9qUCbNPp-iCpbnlfnlEkiCCl9j7jXH7FKxIOZ-dq_i7GDe0X_DcwsM3OjZ2d8TXniaIUBExzUaCaw",
    tag: "FLASH DEAL",
    endsIn: "04:22:15"
  },
  {
    id: "deal-2",
    storeName: "Myntra",
    storeId: "myntra",
    storeLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQQhkVPm9mAHFz3WeGMI4g0vvqlYFBagprkbtqqTUL3kpA-rCHVJfmzSco-zRlcRvo1e_k_PCqXg5LoZDi5ONw1xaajl3TzJ7qaxcFGo6hnxsYWe9YORLdnSRWCbmeRQdzd8fqzPIgeLJYDRW-R3UuMybI07JiAJX2UnJ4qKJo5YZm9oZ1W_nxo4qYkSfcihz-xexbFJRkO0jLLvsDJhcsgKquGDRqvTRHujjTc5eS9JTgzY-Biw12wIhDGesbuyL_GVCFOQwnb7U",
    title: "Classic White Leather Sneakers",
    price: 2499,
    originalPrice: 4999,
    discount: "50% OFF",
    cashbackAmount: "₹250 Cashback",
    cashbackNumeric: 250,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAI91j7r94r8XjZlZCPTH7CQjtJn8NswdAn59Ak18Kk-I36EW4KLTYLJmuAGeO-gBUxCW0QCBSgfjXKK13YpsCW6oxUQPUHZJu0aL2_dDYbwMcDVL0Hco3kcIsHHRLsB-ld1mqEQVfjd_KSpqCgszf1ZZ3dwlfAYaHXJH1cXTKuCR2ZJzN2pLViW6wfImvxTn6ooX6fhXr4YsgVNtHXS-0Qd4OQ1JATO5AWjoOn8dYmVrHxWVcPBaJKE7U9RDMSavM3DahAhTiSp4",
    tag: "HOT",
    endsIn: ""
  },
  {
    id: "deal-3",
    storeName: "Nykaa Luxe",
    storeId: "nykaa",
    storeLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4OM8JYq991EIa2WoCY_UAPPdKz0_yDZ9RGq6lzTfw3XHKYct6L1tc2ygZilstucJUg_qFlFVNLKIrfSemERqNJHktljPuXyeBNNmKpSkh-NO4SmgQxthov1SHs5X8kNh3SpkxoqkiwaxeCBgLPBEjRV9zBJfcOZ-L2j8ILLVRRu3imR4LgAb_SnoDc_etDeMbByyw9btEpzQHIwO0VWzzl8H-0mZiKLUZe855QEnVYF2zwZeNCsnShaBFbiK4WS9IigIIrNYhULc",
    title: "Luxury Hydra-Repair Serum 50ml",
    price: 4150,
    originalPrice: 5200,
    discount: "20% OFF",
    cashbackAmount: "₹415 Cashback",
    cashbackNumeric: 415,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCww8icwd8Si-KHjPJ1HqJOg1UDEVlel9-yPiWHzr9lC2bPK8_3lABkEQLW9MioeMZwZ9i_PgNbc1XPE6fCvyFAI1Vak_K8MYutAhrl-Lk3VGvtTjL2Xs66autikjh0IIprNlKhVHSrKEeoIFu4gH2pj2vWhgpC4hkef1N2wJRmkjYnsZs1iHdlUPm-TiyVR1ZFEoJjXD3cuX81s_zl3--GAsVus5gN3NXpaQKVYWXV6K6VmLp1qoiqA1y75GssWKIrnOf1SazB-2c",
    tag: "",
    endsIn: ""
  },
  {
    id: "deal-4",
    storeName: "Flipkart",
    storeId: "flipkart",
    storeLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAWFe6Ba8AYVVkWVHUXz5_oi-DVkwTMNd-eY1u-Jvsob8bl2qzCleJtuubpvrjpQ3Td4-npXnuDsMabNYeJ3xC490mFOwJNn45vLb50hp9F2qJhl2kYdU0eDpmjhdacS5s5FK8UO3lzHZHZ0q6umuvWuNdLsR70CHEN1oLleNI5w_RV_cKIYt68fvpho4vEt0T33LoOHkTthWz0WH0XUJ_DRU-LGybMJMBEZwBuxrIKZUWQtYAIE-_WF-487h7tEVMID8UkELla1c",
    title: "Next-Gen Smart Control Hub",
    price: 7999,
    originalPrice: 9999,
    discount: "20% OFF",
    cashbackAmount: "8% Cashback",
    cashbackNumeric: 640,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBm0T_Sy9LuN1lgtTmjqb9iMwhC7vTAn5-8YcljbwsLUc3V44aTKOJQlsXqcaf-av2zKHBxb6w8I2eRDINl3hgo2rpkrzccPhAipmHzOhfvOXuufRzxuLmegljkLd-KVdJPEGIUbwLu1hpchuyCzmruVu2wQJg1oJGHE-zC2YPKuwoVw17QQQ_cxGarHe2BCKVj3Mo8lC9oa9mKApBZrQd7yz4wXfKwSPWxfrYrwnxOw9vT9cEDXLNhCav9IjinajOdEFrAq3LjGRc",
    tag: "",
    endsIn: ""
  },
  {
    id: "deal-5",
    storeName: "BigBasket",
    storeId: "bigbasket",
    storeLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAg8DBOjefDfIlhv6Y3infG_73YBO4BCLJ5hTpNp7eQN1sOuZPgl7fZm7szlltQIxYdkKSVhcAbJsBeRoOWV_JHwtz5a2A_d6IIFH2CkiB8ydbfBVPg4zue9wfJFc1UhmtAUDrdwb26HnZQj0O7f1QbF8BDEXb3u_KozjUZEJGMbrWBFNePwbjtF0yy8YCNd8cGaeHLu-7vEsvNxZfJ1JZkww_MqMqbr7Ey3r8_TGT4WF6a5SybcBbaxPABswxz7M1W213WBSpNAU4",
    title: "Organic Trail Mix & Superfoods Bundle",
    price: 1120,
    originalPrice: 1500,
    discount: "25% OFF",
    cashbackAmount: "10% Cashback",
    cashbackNumeric: 112,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0AyJeRuoFlXbpiBDe_XIJZPbnbz28ryfR8SEjYeIvrv2j9UyfKMLNafC8QZFHRhV_IbGZxGqBWLRpp-Rf-YbH0yY3L5POFdEtEKRSFT_edsqyy9rbeM-WAAHAtY6wj_JruS1md-opi42O6E6re07qVg8on8aUCqWJT1TcGLvECFt4QPGpRU8sPUaKFo7bIXAzkT6vziyL7BCTCcT5UpKIPCkAx7p72mx7DpYqOQk06AU06hZU6M4UQJy__lyQ-yWkA-tz0WFWe-s",
    tag: "",
    endsIn: ""
  }
];
