<script setup lang="ts">
import { z } from 'zod'

const schema = z.object({
  nome: z.string().min(2, 'Inserisci nome e cognome'),
  email: z.email('Inserisci un indirizzo email valido'),
  condomini: z.string().min(1, 'Scegli una fascia')
})
type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({ nome: '', email: '', condomini: undefined })
const fasce = ['1–5 condomìni', '6–20 condomìni', '21–50 condomìni', 'Più di 50 condomìni']
const loading = ref(false)
const toast = useToast()

const botField = ref('')

// Netlify Forms: il form statico di rilevamento è in public/forms.html
async function onSubmit() {
  loading.value = true
  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ 'form-name': 'registrazione', 'bot-field': botField.value, nome: state.nome ?? '', email: state.email ?? '', condomini: state.condomini ?? '' }).toString()
    })
    if (!res.ok) throw new Error(String(res.status))
    toast.add({ title: 'Richiesta inviata', description: 'Ti contatteremo presto via email per attivare la prova.', color: 'success', icon: 'i-lucide-check' })
    Object.assign(state, { nome: '', email: '', condomini: undefined })
  } catch {
    toast.add({ title: 'Invio non riuscito', description: 'Qualcosa è andato storto. Riprova tra poco.', color: 'error', icon: 'i-lucide-circle-alert' })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section id="prova" class="scroll-mt-20 bg-petrol-700 py-20 text-white lg:py-28">
    <UContainer class="grid gap-12 lg:grid-cols-2 lg:items-center">
      <div>
        <h2 class="text-4xl font-extrabold sm:text-5xl">Il prossimo riparto, già pronto.</h2>
        <p class="mt-4 max-w-md text-lg text-white/85">Crea l’account e importa un condominio. 14 giorni gratis, senza carta di credito.</p>
      </div>
      <UForm :schema="schema" :state="state" class="space-y-5 rounded-lg bg-white p-7 text-ink" @submit="onSubmit">
        <UFormField name="nome" label="Nome e cognome" required>
          <UInput v-model="state.nome" autocomplete="name" size="xl" class="w-full" />
        </UFormField>
        <UFormField name="email" label="Email di lavoro" required>
          <UInput v-model="state.email" type="email" autocomplete="email" size="xl" class="w-full" />
        </UFormField>
        <UFormField name="condomini" label="Quanti condomìni amministri?" required>
          <USelect v-model="state.condomini" :items="fasce" placeholder="Scegli una fascia" size="xl" class="w-full" />
        </UFormField>
        <p class="hidden" aria-hidden="true"><label>Non compilare: <input v-model="botField" name="bot-field" tabindex="-1" autocomplete="off"></label></p>
        <UButton type="submit" label="Inizia la prova gratuita" size="xl" block :loading="loading" :disabled="loading" />
      </UForm>
    </UContainer>
  </section>
</template>
