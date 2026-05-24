/** Order status */
export enum OrderStatus {
  Pending = 0,
  Paid = 1,
  Shipping = 2,
  Delivered = 3,
  Completed = 4,
  Cancelled = -1,
  Refunding = -2,
}

/** User role */
export enum UserRole {
  Guest = 0,
  Normal = 1,
  VIP = 2,
  Admin = 99,
}

/** Content type */
export enum ContentType {
  Article = 'article',
  Video = 'video',
  Image = 'image',
  Audio = 'audio',
}

/** Payment method */
export enum PaymentMethod {
  WeChat = 'wxpay',
  Alipay = 'alipay',
}

/** Theme mode */
export enum ThemeMode {
  Light = 'light',
  Dark = 'dark',
  System = 'system',
}

/** Gender */
export enum Gender {
  Unknown = 0,
  Male = 1,
  Female = 2,
}
