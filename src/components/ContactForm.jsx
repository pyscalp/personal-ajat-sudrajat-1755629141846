import React from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import FormInput from './FormInput';
import Button from './Button';

/**
 * ContactForm component using React Hook Form for validation.
 * @param {object} props - No props.
 */
function ContactForm() {
  const methods = useForm();
  const { handleSubmit, reset } = methods;

  const onSubmit = (data) => {
    console.log('Form data submitted:', data);
    alert('Pesan Anda telah terkirim! (Simulasi)');
    reset(); // Reset form after submission
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-lg shadow-lg max-w-lg mx-auto">
        <h3 className="text-3xl font-bold text-dark mb-6 text-center">Kirim Pesan</h3>
        <FormInput
          name="name"
          label="Nama Lengkap"
          placeholder="Nama Anda"
          validation={{ required: 'Nama lengkap wajib diisi' }}
        />
        <FormInput
          name="email"
          label="Email"
          type="email"
          placeholder="email@example.com"
          validation={{
            required: 'Email wajib diisi',
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
              message: 'Format email tidak valid',
            },
          }}
        />
        <FormInput
          name="subject"
          label="Subjek"
          placeholder="Subjek pesan Anda"
          validation={{ required: 'Subjek wajib diisi' }}
        />
        <FormInput
          name="message"
          label="Pesan Anda"
          placeholder="Tulis pesan Anda di sini..."
          isTextArea
          validation={{ required: 'Pesan wajib diisi', minLength: { value: 10, message: 'Pesan terlalu pendek' } }}
        />
        <Button type="submit" variant="primary" className="w-full mt-4">
          Kirim Pesan
        </Button>
      </form>
    </FormProvider>
  );
}

export default ContactForm;