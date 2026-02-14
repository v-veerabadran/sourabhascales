'use server';

import { z } from 'zod';
import { initializeFirebase, addDocumentNonBlocking } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';

const ContactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters long."),
});

type ContactFormState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
  success?: boolean;
};

export async function submitContactForm(prevState: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const validatedFields = ContactFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      message: "Please correct the errors below.",
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  try {
    const { firestore } = initializeFirebase();
    const submissionsCollection = collection(firestore, 'contactSubmissions');
    
    addDocumentNonBlocking(submissionsCollection, {
      ...validatedFields.data,
      submissionDate: serverTimestamp(),
      isHandled: false,
    });

    return {
      message: "Thank you for your message! We'll get back to you soon.",
      success: true,
    };
  } catch (e) {
    console.error(e);
    // In a real app, you might want to return a more specific error message
    // based on the type of error.
    return {
      message: 'An unexpected error occurred while submitting the form. Please try again later.',
      success: false,
    }
  }
}
