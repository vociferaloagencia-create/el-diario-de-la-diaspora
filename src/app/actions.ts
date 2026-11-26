'use server';
import { revalidatePath } from 'next/cache';

export async function revalidateHomepage() {
  revalidatePath('/');
  revalidatePath('/comunidad');
}

export async function revalidateLegalPages() {
  revalidatePath('/');
  revalidatePath('/quienes-somos');
  revalidatePath('/terminos');
  revalidatePath('/privacidad');
  revalidatePath('/contacto');
}
