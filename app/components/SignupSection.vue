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

// shortcut: invio simulato, sostituire con la chiamata al backend di registrazione
async function onSubmit() {
  loading.value = true
  await new Promise(r => setTimeout(r, 700))
  loading.value = false
  toast.add({ title: 'Richiesta inviata', description: 'Controlla la tua email per attivare la prova.', color: 'success', icon: 'i-lucide-check' })
  Object.assign(state, { nome: '', email: '', condomini: undefined })
}
</script>

<template>
  <section id="prova" class="scroll-mt-20 bg-petrol-700 py-20 text-white lg:py-28">
    <UContainer class="grid gap-12 lg:grid-cols-2 lg:items-center">
      <div>
        <h2 class="text-4xl font-extrabold sm:text-5xl">Il prossimo riparto, già pronto.</h2>
        <p class="mt-4 max-w-md text-lg text-white/85">Crea l’account e importa un condominio. 14 giorni gratis, senza carta di credito.</p>
      </div>
      <UForm :schema="schema" :state="state" class="space-y-5 rounded-2xl bg-white p-7 text-ink" @submit="onSubmit">
        <UFormField name="nome" label="Nome e cognome" required>
          <UInput v-model="state.nome" autocomplete="name" size="xl" class="w-full" />
        </UFormField>
        <UFormField name="email" label="Email di lavoro" required>
          <UInput v-model="state.email" type="email" autocomplete="email" size="xl" class="w-full" />
        </UFormField>
        <UFormField name="condomini" label="Quanti condomìni amministri?" required>
          <USelect v-model="state.condomini" :items="fasce" placeholder="Scegli una fascia" size="xl" class="w-full" />
        </UFormField>
        <UButton type="submit" label="Inizia la prova gratuita" size="xl" block :loading="loading" />
      </UForm>
    </UContainer>
  </section>
</template>
