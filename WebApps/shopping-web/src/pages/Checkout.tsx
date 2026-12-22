import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'

import CartSummary from '@/components/cart/CartSummary'
import { useBasket, useCheckout } from '@/hooks/useBasket'
import { CUSTOMER_ID, USER_NAME } from '@/lib/user'

const schema = z.object({
  firstName: z.string().min(1, 'Required'),
  lastName: z.string().min(1, 'Required'),
  emailAddress: z.string().email('Invalid email'),
  addressLine: z.string().min(1, 'Required'),
  country: z.string().min(1, 'Required'),
  state: z.string().min(1, 'Required'),
  zipCode: z.string().min(1, 'Required').max(5, 'Max 5 chars'),
  cardName: z.string().min(1, 'Required'),
  cardNumber: z.string().regex(/^\d{13,19}$/, 'Invalid card number'),
  expiration: z.string().regex(/^\d{2}\/\d{2}$/, 'Format MM/YY'),
  cvv: z.string().regex(/^\d{3}$/, '3 digits'),
  paymentMethod: z.number().int().min(1).max(3),
})

type FormValues = z.infer<typeof schema>

export default function Checkout() {
  const { data: cart } = useBasket()
  const checkout = useCheckout()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { paymentMethod: 1 },
  })

  if (!cart) return null
  if (cart.items.length === 0) {
    return (
      <div className="py-16 text-center">
        <h1 className="font-serif text-2xl mb-4">Nothing to checkout</h1>
      </div>
    )
  }

  const onSubmit = async (values: FormValues) => {
    await checkout.mutateAsync({
      basketCheckoutDto: {
        ...values,
        userName: USER_NAME,
        customerId: CUSTOMER_ID,
        totalPrice: cart.totalPrice,
      },
    })
    navigate('/orders/confirmation')
  }

  return (
    <div className="grid md:grid-cols-[1fr_320px] gap-10">
      <div>
        <h1 className="font-serif text-2xl md:text-3xl mb-6">Checkout</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <section className="space-y-4">
            <h2 className="font-medium">Shipping address</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="First name" error={errors.firstName?.message}>
                <input className={inputCls} {...register('firstName')} />
              </Field>
              <Field label="Last name" error={errors.lastName?.message}>
                <input className={inputCls} {...register('lastName')} />
              </Field>
            </div>
            <Field label="Email" error={errors.emailAddress?.message}>
              <input
                type="email"
                className={inputCls}
                {...register('emailAddress')}
              />
            </Field>
            <Field label="Address" error={errors.addressLine?.message}>
              <input className={inputCls} {...register('addressLine')} />
            </Field>
            <div className="grid sm:grid-cols-3 gap-4">
              <Field label="Country" error={errors.country?.message}>
                <input className={inputCls} {...register('country')} />
              </Field>
              <Field label="State" error={errors.state?.message}>
                <input className={inputCls} {...register('state')} />
              </Field>
              <Field label="Zip" error={errors.zipCode?.message}>
                <input className={inputCls} {...register('zipCode')} />
              </Field>
            </div>
          </section>

          <section className="space-y-4 pt-6 border-t border-stone-100">
            <h2 className="font-medium">Payment</h2>
            <Field label="Name on card" error={errors.cardName?.message}>
              <input className={inputCls} {...register('cardName')} />
            </Field>
            <Field label="Card number" error={errors.cardNumber?.message}>
              <input
                className={inputCls}
                placeholder="4111111111111111"
                {...register('cardNumber')}
              />
            </Field>
            <div className="grid sm:grid-cols-3 gap-4">
              <Field label="Expiration" error={errors.expiration?.message}>
                <input
                  className={inputCls}
                  placeholder="MM/YY"
                  {...register('expiration')}
                />
              </Field>
              <Field label="CVV" error={errors.cvv?.message}>
                <input className={inputCls} {...register('cvv')} />
              </Field>
              <Field label="Method" error={errors.paymentMethod?.message}>
                <select
                  className={inputCls}
                  {...register('paymentMethod', { valueAsNumber: true })}
                >
                  <option value={1}>Credit card</option>
                  <option value={2}>Debit card</option>
                  <option value={3}>PayPal</option>
                </select>
              </Field>
            </div>
          </section>

          {checkout.isError && (
            <p className="text-sm text-red-600">
              Checkout failed. Please try again.
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-ink text-paper py-3 disabled:opacity-50"
          >
            {isSubmitting ? 'Placing order…' : 'Place order'}
          </button>
        </form>
      </div>

      <CartSummary cart={cart} />
    </div>
  )
}

const inputCls =
  'w-full rounded-md border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:border-ink'

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="block text-xs text-stone-500 mb-1">{label}</span>
      {children}
      {error && <span className="text-xs text-red-600 mt-1 block">{error}</span>}
    </label>
  )
}
