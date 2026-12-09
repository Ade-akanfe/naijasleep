interface CardInterface {
  id?: string;
  user_id?: string;
  payment_method_id?: string;
  card_last4: string;
  name: string;
  exp_month?: number | string;
  exp_year?: number | string;
  funding?: string;
  card_brand?: string;
}

export default CardInterface;
