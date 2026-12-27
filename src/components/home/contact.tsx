'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Phone } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { api, errorMessage } from '@/lib/api';
import { Button } from '../ui/button';
import { InputField, TextareaField } from '../ui/field';

const schema = z.object({
  name: z.string().trim().min(2, 'Write your name'),
  email: z.email('Write a valid email'),
  message: z.string().trim().min(5, 'Write a few words').max(2000, 'That is too long'),
});

export function Contact() {
  const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE || '01301-493903';
  const { register, handleSubmit, reset, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', message: '' },
  });

  const send = handleSubmit(async (values) => {
    try {
      const { message } = await api<{ message: string }>('/contact', { method: 'POST', body: values });
      toast.success(message);
      reset();
    } catch (error) {
      toast.error(errorMessage(error));
    }
  });

  return (
    <section id="contact" className="section">
      <div className="page grid gap-9 md:grid-cols-[.8fr_1fr] lg:gap-22">
        <div>
          <h2 className="heading">Contact us</h2>
          <p className="lead">Stuck with a request, or planning a donation camp? Talk to us.</p>
          <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="mt-8 inline-flex items-center gap-4">
            <span className="grid size-13.5 place-items-center rounded-full bg-fog">
              <Phone size={22} aria-hidden />
            </span>
            <span>
              <span className="block text-sm text-slate">Call us</span>
              <span className="block text-[25px] leading-tight font-semibold tracking-tight">{phone}</span>
            </span>
          </a>
        </div>
        <form onSubmit={send} noValidate className="grid gap-4.5">
          <div className="grid gap-4.5 sm:grid-cols-2">
            <InputField label="Your name" autoComplete="name" error={formState.errors.name?.message} {...register('name')} />
            <InputField label="Email" type="email" autoComplete="email" error={formState.errors.email?.message} {...register('email')} />
          </div>
          <TextareaField label="How can we help?" rows={4} error={formState.errors.message?.message} {...register('message')} />
          <Button type="submit" loading={formState.isSubmitting} className="sm:justify-self-start">
            Send message
          </Button>
        </form>
      </div>
    </section>
  );
}
