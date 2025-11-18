<template>
  <ClientOnly>
    <!-- Panneau de droite (détails) réutilisable -->
    <DefineTemplate>
      <div
        class="md:block md:basis-5/12 md:h-full rounded-3xl p-6 md:p-10 border border-gray-200 h-[1000px] relative bg-neutral-50">
        <Minus v-if="width < 768" class="absolute right-4 top-4 cursor-pointer" @click="detailsPanel = false" />

        <div>
          <Tabs default-value="account" class="w-full">
            <!-- Onglets -->
            <TabsList class="grid w-full grid-cols-2 bg-[#E5E7EB] rounded-4xl h-14 px-2">
              <TabsTrigger value="account" class="rounded-4xl h-11 font-semibold text-xs md:text-md cursor-target">
                informations sur la suite
              </TabsTrigger>
              <TabsTrigger value="password" class="rounded-4xl h-11 font-semibold text-xs md:text-md cursor-target">
                les documents à télécharger
              </TabsTrigger>
            </TabsList>

            <!-- Onglet infos (propriété + listing) -->
            <TabsContent value="account" class="mt-6">
              <div class="rounded-3xl bg-neutral-100 p-6 border border-neutral-200 shadow-sm flex flex-col gap-5">
                <!-- Titre + résumé -->
                <div class="flex flex-col gap-3">
                  <div class="flex items-start justify-between gap-4">
                    <div class="space-y-2">
                      <h1 class="text-xl font-semibold leading-snug">
                        {{ activeProperty.title || 'Informations sur la suite' }}
                      </h1>

                      <p class="text-sm text-neutral-600">
                        {{
                          activeProperty.description ||
                          'Aucune description détaillée n’est disponible pour cette propriété.'
                        }}
                      </p>
                    </div>

                    <!-- Badges listing -->
                    <div v-if="activeProperty.latest_listing" class="hidden md:flex flex-col items-end gap-2 text-xs">
                      <div class="flex flex-wrap justify-end gap-2">
                        <!-- Type de listing -->
                        <span v-if="activeProperty.latest_listing.kind === 'fixed_price'"
                          class="inline-flex items-center rounded-full bg-neutral-900 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-white">
                          Vente directe
                        </span>
                        <span v-else-if="activeProperty.latest_listing.kind === 'auction'"
                          class="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-amber-800">
                          Enchère
                        </span>

                        <!-- Statut -->
                        <span v-if="activeProperty.latest_listing.status === 'published'"
                          class="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-medium text-emerald-800">
                          En ligne
                        </span>
                        <span v-else
                          class="inline-flex items-center rounded-full bg-neutral-200 px-3 py-1 text-[11px] font-medium text-neutral-800">
                          Statut : {{ activeProperty.latest_listing.status }}
                        </span>

                        <!-- Visibilité -->
                        <span v-if="activeProperty.latest_listing.visibility"
                          class="inline-flex items-center rounded-full bg-white px-3 py-1 text-[11px] font-medium text-neutral-700 border border-neutral-200">
                          Visibilité : {{ activeProperty.latest_listing.visibility }}
                        </span>
                      </div>

                      <!-- Ouvert / fermé -->
                      <p v-if="activeProperty.latest_listing.is_open_now"
                        class="flex items-center gap-2 text-[11px] text-emerald-600">
                        <span class="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        Offres actuellement ouvertes
                      </p>
                      <p v-else class="text-[11px] text-neutral-500">
                        Offres actuellement fermées
                      </p>
                    </div>
                  </div>

                  <!-- Badges listing en mobile -->
                  <div v-if="activeProperty.latest_listing" class="md:hidden flex flex-col gap-2 text-xs">
                    <div class="flex flex-wrap gap-2">
                      <span v-if="activeProperty.latest_listing.kind === 'fixed_price'"
                        class="inline-flex items-center rounded-full bg-neutral-900 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-white">
                        Vente directe
                      </span>
                      <span v-else-if="activeProperty.latest_listing.kind === 'auction'"
                        class="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-amber-800">
                        Enchère
                      </span>

                      <span v-if="activeProperty.latest_listing.status === 'published'"
                        class="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-medium text-emerald-800">
                        En ligne
                      </span>
                      <span v-else
                        class="inline-flex items-center rounded-full bg-neutral-200 px-3 py-1 text-[11px] font-medium text-neutral-800">
                        Statut : {{ activeProperty.latest_listing.status }}
                      </span>

                      <span v-if="activeProperty.latest_listing.visibility"
                        class="inline-flex items-center rounded-full bg-white px-3 py-1 text-[11px] font-medium text-neutral-700 border border-neutral-200">
                        Visibilité : {{ activeProperty.latest_listing.visibility }}
                      </span>
                    </div>

                    <p v-if="activeProperty.latest_listing.is_open_now"
                      class="flex items-center gap-2 text-[11px] text-emerald-600">
                      <span class="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      Offres actuellement ouvertes
                    </p>
                    <p v-else class="text-[11px] text-neutral-500">
                      Offres actuellement fermées
                    </p>
                  </div>
                </div>

                <!-- Bloc conditions financières + fenêtre d'investissement -->
                <div v-if="activeProperty.latest_listing"
                  class="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-2xl bg-white p-4 text-sm">
                  <!-- Colonne 1 : conditions financières -->
                  <div class="space-y-3">
                    <p class="text-[11px] font-semibold uppercase text-neutral-500">
                      Conditions financières
                    </p>

                    <!-- Prix demandé / achat immédiat -->
                    <div class="flex items-baseline justify-between gap-2">
                      <span class="text-xs text-neutral-500">
                        Prix demandé
                      </span>
                      <span class="text-base font-semibold text-neutral-900">
                        {{ activeProperty.latest_listing.buy_now_price_formatted || 'À définir' }}
                      </span>
                    </div>

                    <!-- Auction : mise de départ -->
                    <div v-if="activeProperty.latest_listing.kind === 'auction'"
                      class="flex items-baseline justify-between gap-2">
                      <span class="text-xs text-neutral-500">
                        Mise de départ
                      </span>
                      <span class="text-sm font-medium text-neutral-900">
                        {{ activeProperty.latest_listing.starting_bid_formatted || 'Non communiqué' }}
                      </span>
                    </div>

                    <!-- Prix de réserve -->
                    <div v-if="activeProperty.latest_listing.kind === 'auction'"
                      class="flex items-baseline justify-between gap-2">
                      <span class="text-xs text-neutral-500">
                        Prix de réserve
                      </span>
                      <span class="text-sm font-medium text-neutral-900">
                        {{
                          activeProperty.latest_listing.reserve_price_cents > 0
                            ? activeProperty.latest_listing.reserve_price_formatted
                            : 'Pas de réserve indiquée'
                        }}
                      </span>
                    </div>

                    <!-- Incrément minimal -->
                    <div
                      v-if="activeProperty.latest_listing.kind === 'auction' && activeProperty.latest_listing.min_bid_increment_cents"
                      class="flex items-baseline justify-between gap-2">
                      <span class="text-xs text-neutral-500">
                        Pas minimum
                      </span>
                      <span class="text-sm font-medium text-neutral-900">
                        {{
                          (activeProperty.latest_listing.min_bid_increment_cents / 100)
                            .toLocaleString('fr-CH')
                        }}
                        {{ activeProperty.latest_listing.currency || 'CHF' }}
                      </span>
                    </div>

                    <!-- Auto close on reserve -->
                    <div v-if="activeProperty.latest_listing.kind === 'auction'" class="text-xs text-neutral-500">
                      <span v-if="activeProperty.latest_listing.auto_close_on_reserve">
                        L’enchère se clôturera automatiquement dès que le prix de réserve sera atteint.
                      </span>
                      <span v-else>
                        L’enchère continue même si le prix de réserve est atteint.
                      </span>
                    </div>
                  </div>

                  <!-- Colonne 2 : fenêtre d’investissement -->
                  <div class="space-y-3">
                    <p class="text-[11px] font-semibold uppercase text-neutral-500">
                      Fenêtre d’investissement
                    </p>

                    <div v-if="activeProperty.latest_listing.start_at"
                      class="flex items-baseline justify-between gap-2">
                      <span class="text-xs text-neutral-500">
                        Ouverture
                      </span>
                      <span class="text-sm font-medium text-neutral-900">
                        {{
                          new Date(activeProperty.latest_listing.start_at)
                            .toLocaleString('fr-CH')
                        }}
                      </span>
                    </div>

                    <div v-if="activeProperty.latest_listing.end_at" class="flex items-baseline justify-between gap-2">
                      <span class="text-xs text-neutral-500">
                        Clôture prévue
                      </span>
                      <span class="text-sm font-medium text-neutral-900">
                        {{
                          new Date(activeProperty.latest_listing.end_at)
                            .toLocaleString('fr-CH')
                        }}
                      </span>
                    </div>

                    <div class="text-xs text-neutral-500">
                      <span v-if="activeProperty.latest_listing.is_open_now">
                        Cette opportunité est ouverte. Vous pouvez soumettre une offre dès maintenant.
                      </span>
                      <span v-else>
                        Cette opportunité n’est pas actuellement ouverte. Les offres ne seront plus acceptées.
                      </span>
                    </div>
                  </div>
                </div>

                <!-- Caractéristiques principales du bien (visibles d’un coup d’œil) -->
                <div class="space-y-3">
                  <p class="text-[11px] font-semibold uppercase text-neutral-500">
                    Caractéristiques principales
                  </p>

                  <div class="grid grid-cols-2 gap-3 text-xs md:text-sm">
                    <div v-if="activeProperty.city || activeProperty.canton"
                      class="rounded-2xl bg-white px-3 py-2 flex flex-col gap-0.5">
                      <p class="text-[11px] text-neutral-500">
                        Localisation
                      </p>
                      <p class="font-medium text-neutral-900">
                        {{ activeProperty.city }}
                        <span v-if="activeProperty.canton" class="text-neutral-500">
                          · {{ activeProperty.canton }}
                        </span>
                      </p>
                    </div>

                    <div v-if="activeProperty.address_line1"
                      class="rounded-2xl bg-white px-3 py-2 flex flex-col gap-0.5">
                      <p class="text-[11px] text-neutral-500">
                        Adresse
                      </p>
                      <p class="font-medium text-neutral-900 truncate">
                        {{ activeProperty.address_line1 }}
                      </p>
                    </div>

                    <div v-if="activeProperty.rooms" class="rounded-2xl bg-white px-3 py-2 flex flex-col gap-0.5">
                      <p class="text-[11px] text-neutral-500">
                        Pièces
                      </p>
                      <p class="font-medium text-neutral-900">
                        {{ activeProperty.rooms }}
                      </p>
                    </div>

                    <div v-if="activeProperty.bathrooms" class="rounded-2xl bg-white px-3 py-2 flex flex-col gap-0.5">
                      <p class="text-[11px] text-neutral-500">
                        Salles de bain
                      </p>
                      <p class="font-medium text-neutral-900">
                        {{ activeProperty.bathrooms }}
                      </p>
                    </div>

                    <div v-if="activeProperty.surface_sqm" class="rounded-2xl bg-white px-3 py-2 flex flex-col gap-0.5">
                      <p class="text-[11px] text-neutral-500">
                        Surface habitable
                      </p>
                      <p class="font-medium text-neutral-900">
                        {{ activeProperty.surface_sqm }} m²
                      </p>
                    </div>

                    <div v-if="activeProperty.land_sqm" class="rounded-2xl bg-white px-3 py-2 flex flex-col gap-0.5">
                      <p class="text-[11px] text-neutral-500">
                        Surface du terrain
                      </p>
                      <p class="font-medium text-neutral-900">
                        {{ activeProperty.land_sqm }} m²
                      </p>
                    </div>

                    <div v-if="activeProperty.year_built" class="rounded-2xl bg-white px-3 py-2 flex flex-col gap-0.5">
                      <p class="text-[11px] text-neutral-500">
                        Année de construction
                      </p>
                      <p class="font-medium text-neutral-900">
                        {{ activeProperty.year_built }}
                      </p>
                    </div>

                    <div v-if="activeProperty.type" class="rounded-2xl bg-white px-3 py-2 flex flex-col gap-0.5">
                      <p class="text-[11px] text-neutral-500">
                        Type
                      </p>
                      <p class="font-medium text-neutral-900 capitalize">
                        {{ activeProperty.type }}
                      </p>
                    </div>
                  </div>
                </div>

                <!-- Confort & performance énergétique -->
                <div v-if="
                  (activeProperty.amenities && activeProperty.amenities.length) ||
                  (activeProperty.energy_labels && activeProperty.energy_labels.length)
                " class="space-y-3">
                  <p class="text-[11px] font-semibold uppercase text-neutral-500">
                    Confort & performance
                  </p>

                  <div class="flex flex-wrap gap-2 text-[11px]">
                    <template v-if="activeProperty.amenities && activeProperty.amenities.length">
                      <span
                        class="inline-flex items-center rounded-full bg-neutral-900 px-3 py-1 text-[11px] font-medium text-white">
                        Équipements
                      </span>
                      <span v-for="amenity in activeProperty.amenities" :key="amenity"
                        class="inline-flex items-center rounded-full bg-white px-3 py-1 text-[11px] text-neutral-700 border border-neutral-200">
                        {{ amenity }}
                      </span>
                    </template>

                    <template v-if="activeProperty.energy_labels && activeProperty.energy_labels.length">
                      <span
                        class="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-medium text-emerald-800">
                        Étiquette énergie
                      </span>
                      <span v-for="label in activeProperty.energy_labels" :key="label"
                        class="inline-flex items-center rounded-full bg-white px-3 py-1 text-[11px] text-neutral-700 border border-neutral-200">
                        {{ label }}
                      </span>
                    </template>
                  </div>
                </div>

                <!-- Fallback si aucun listing -->
                <div v-if="!activeProperty.latest_listing"
                  class="rounded-2xl bg-white border border-dashed border-neutral-300 px-4 py-3 text-xs text-neutral-500">
                  Aucun listing actif n’est disponible pour cette propriété pour le moment.
                </div>
              </div>
            </TabsContent>

            <!-- Onglet documents -->
            <TabsContent value="password" class="mt-6">
              <div class="rounded-3xl bg-gray-200 p-6">
                <h1 class="text-xl font-semibold mb-4">
                  Documents à télécharger
                </h1>

                <div v-if="activeDocuments.length">
                  <ul class="space-y-3">
                    <li v-for="doc in activeDocuments" :key="doc.id"
                      class="flex items-center justify-between gap-4 bg-white rounded-2xl px-4 py-3">
                      <div class="flex items-center gap-3">
                        <FileText class="w-5 h-5" />
                        <div>
                          <p class="font-medium">
                            {{ docLabel(doc) }}
                          </p>
                          <p class="text-xs text-neutral-500">
                            {{ doc.mime }} · {{ formatSize(doc.size) }}
                          </p>
                        </div>
                      </div>

                      <a v-if="doc.url" :href="doc.url" target="_blank" rel="noopener noreferrer" class="cursor-target"
                        :download="docLabel(doc)">
                        <Button size="sm" class="rounded-full">
                          Télécharger
                        </Button>
                      </a>
                    </li>
                  </ul>
                </div>

                <p v-else class="text-sm text-neutral-600">
                  Aucun document disponible pour cette propriété.
                </p>
              </div>
            </TabsContent>
          </Tabs>

          <!-- CTA principale -->
          <div class="mx-auto mt-6">
            <GsapButton @click="showOfferDialog" variant="outlined"
              class="!rounded-full h-15 px-16 w-full !text-3xl !border border-black bg-gradient-to-b from-black to-[#333] hover:text-black"
              type="submit">
              Faire une offre
            </GsapButton>
          </div>
        </div>
      </div>
    </DefineTemplate>

    <!-- Dialog principal -->
    <Dialog class="dialog-main" v-model:open="showDetails">
      <DialogContent hideClose
        class="flex dialog-content flex-col w-screen max-w-screen sm:max-w-screen bg-white text-black h-full overflow-y-auto">
        <section class="flex overflow-x-hidden relative overflow-y-auto w-full property-slider h-full">
          <div v-for="(property, index) in properties" :key="property.uuid || property.id || index"
            class="min-w-full property-slide h-full flex flex-col">
            <!-- Header desktop -->
            <DialogHeader class="hidden md:flex md:flex-row md:justify-between items-center">
              <DialogTitle class="md:text-3xl font-medium w-full max-w-[450px]">
                {{ activeProperty.title }}
              </DialogTitle>

              <GsapButton @click="showOfferDialog" variant="outlined"
                class="!rounded-full h-15 px-16 !text-3xl !border border-black bg-gradient-to-b from-black to-[#333] hover:text-black"
                type="submit">
                Faire une offre
              </GsapButton>

              <div class="flex gap-2 font-secondary">
                <h6 class="cursor-target" @click="showPrevProperty()">
                  Offre Précédente
                </h6>

                <p v-for="x in properties.length" :key="x"
                  class="font-bold flex items-center justify-center cursor-target" :class="[
                    activePropertyIndex + 1 === x
                      ? 'bg-black text-white px-1 rounded'
                      : '',
                  ]" @click="slideToProperty(x - 1)">
                  {{ x }}
                </p>

                <h6 class="cursor-target" @click="showNextProperty()">
                  Offre Suivante
                </h6>
              </div>

              <DialogDescription class="md:text-3xl">
                <X class="cursor-target" :size="48" @click="closeDialog" />
              </DialogDescription>
            </DialogHeader>

            <!-- Header mobile -->
            <DialogHeader class="md:hidden flex flex-md:justify-between items-center">
              <DialogTitle
                class="md:text-3xl !text-start font-medium w-full max-w-[450px] flex justify-between items-start">
                <h6>{{ activeProperty.title }}</h6>
                <X class="cursor-target" :size="48" @click="closeDialog" />
              </DialogTitle>

              <DialogDescription class="md:text-3xl w-full">
                <div class="flex items-center justify-between w-full">
                  <GsapButton @click="showOfferDialog" variant="outlined"
                    class="!rounded-full h-10 !border border-black bg-gradient-to-b from-black to-[#333] hover:text-black"
                    type="submit">
                    Faire une offre
                  </GsapButton>

                  <div class="flex gap-2 font-secondary">
                    <h6 class="cursor-target" @click="showPrevProperty()">
                      <ArrowLeft />
                    </h6>

                    <p v-for="x in properties.length" :key="x"
                      class="font-bold flex items-center justify-center cursor-target" :class="[
                        activePropertyIndex + 1 === x
                          ? 'bg-black text-white px-1 rounded'
                          : '',
                      ]" @click="slideToProperty(x - 1)">
                      {{ x }}
                    </p>

                    <h6 class="cursor-target" @click="showNextProperty()">
                      <ArrowRight />
                    </h6>
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>

            <!-- Contenu (carousel + panneau détails) -->
            <div
              class="flex flex-col md:flex-row gap-6 mt-6 rounded-3xl overflow-hidden relative h-full overflow-y-auto">
              <ReuseTemplate v-if="width < 768 ? detailsPanel : true" />

              <!-- Carousel images -->
              <PropertyCarousel :images="activeProperty.images" v-if="width < 768 ? !detailsPanel : true" />

              <!-- Bouton pour afficher le panneau de détails sur mobile -->
              <div v-if="!detailsPanel" @click="showDetailsPanel"
                class="bg-white p-4 flex items-center justify-between absolute top-[520px] w-[calc(100%-32px)] left-4 rounded-2xl md:hidden">
                <div class="w-full flex justify-between items-center">
                  <h6>Détails de l’offre</h6>
                  <Plus />
                </div>
              </div>
            </div>
          </div>
        </section>
      </DialogContent>
    </Dialog>

    <!-- Dialog d'offre -->
    <!-- <Dialog v-model:open="offerDialog">
      <DialogContent class="bg-neutral-100 offer-dialog text-black rounded-2xl max-h-[400px] overflow-auto">
        <DialogHeader>
          <DialogTitle>Faites votre meilleure offre</DialogTitle>
          <DialogDescription>
            Faites une offre qui sera comparée aux autres, et vous serez informé
            si votre proposition est retenue.
          </DialogDescription>
        </DialogHeader>

        <div>
          <Label class="mb-2 font-semibold">Votre Prix *</Label>
          <Input class="bg-white !rounded-[10px] !ring-1 !ring-black" placeholder="Ex: 1 000 000 CHF" type="text" />
        </div>

        <div>
          <Label class="mb-2 font-semibold">Une remarque ?</Label>
          <Textarea class="bg-white !rounded-[10px] !ring-1 !ring-black" placeholder="Votre réponse..."></Textarea>
        </div>

        <Button class="w-full rounded-full">
          Faire une offre
          <SendHorizontal />
        </Button>
      </DialogContent>
    </Dialog> -->
    <Dialog v-model:open="offerDialog">
      <DialogContent
        class="bg-neutral-100 offer-dialog text-black rounded-2xl max-h-[460px] overflow-auto w-full sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Faites votre meilleure offre</DialogTitle>
          <DialogDescription>
            Votre offre sera comparée aux autres propositions sur ce bien.
            Vous serez informé si votre offre est retenue.
          </DialogDescription>
        </DialogHeader>

        <div class="mt-4 space-y-4">
          <!-- Prix de référence -->
          <div class="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-xs text-neutral-700">
            <span>Prix de référence</span>
            <span class="font-semibold">
              {{ activeProperty?.latest_listing?.buy_now_price_formatted || '—' }}
            </span>
          </div>

          <!-- Montant de l'offre -->
          <div class="space-y-1">
            <Label class="mb-1 font-semibold">Votre prix *</Label>
            <Input v-model="offerAmount" class="bg-white !rounded-[10px] !ring-1 !ring-black" placeholder="Ex : 950 000"
              type="number" inputmode="decimal" min="1" />
            <p v-if="offerErrors.amount" class="text-xs text-red-600">
              {{ offerErrors.amount }}
            </p>
          </div>

          <!-- Validité de l'offre -->
          <div class="space-y-1">
            <Label class="mb-1 font-semibold text-sm">Validité de l’offre</Label>
            <select v-model.number="offerValidityDays"
              class="w-full bg-white border border-black rounded-[10px] px-3 py-2 text-sm focus:outline-none">
              <option :value="1">24 heures</option>
              <option :value="3">3 jours</option>
              <option :value="7">7 jours</option>
              <option :value="14">14 jours</option>
            </select>
          </div>

          <!-- Message au vendeur -->
          <div class="space-y-1">
            <Label class="mb-1 font-semibold">Une remarque ?</Label>
            <Textarea v-model="offerMessage" class="bg-white !rounded-[10px] !ring-1 !ring-black"
              placeholder="Présentez-vous brièvement, vos conditions, vos délais, etc." rows="3" />
            <p v-if="offerErrors.message" class="text-xs text-red-600">
              {{ offerErrors.message }}
            </p>
          </div>

          <!-- Consentement -->
          <div class="flex items-start gap-2 text-xs text-neutral-700">
            <input id="offer-accept" type="checkbox" v-model="offerAcceptTerms" class="mt-[2px]" />
            <label for="offer-accept">
              Je confirme que les informations fournies sont exactes et j’accepte
              que cette offre soit transmise au vendeur.
            </label>
          </div>
          <p v-if="offerErrors.accept" class="text-xs text-red-600">
            {{ offerErrors.accept }}
          </p>

          <!-- Bouton -->
          <Button class="w-full rounded-full mt-2 flex items-center justify-center gap-2"
            :disabled="offerLoading || !offerAcceptTerms" @click="submitOffer">
            <span v-if="!offerLoading">Faire une offre</span>
            <span v-else>Envoi de votre offre...</span>
            <SendHorizontal v-if="!offerLoading" class="w-4 h-4" />
          </Button>

          <!-- Message de succès -->
          <p v-if="offerSuccessMessage" class="mt-2 text-xs text-green-700 text-center">
            {{ offerSuccessMessage }}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  </ClientOnly>
</template>

<script lang="ts" setup>
import { ref, computed, nextTick } from 'vue'
import gsap from 'gsap'
import GsapButton from '~/components/common/GsapButton.vue'
import { useWindowSize, createReusableTemplate } from '@vueuse/core'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from '~/components/ui/tabs/index.js'

import {
  X,
  ArrowRight,
  ArrowLeft,
  SendHorizontal,
  Plus,
  Minus,
  FileText,
} from 'lucide-vue-next'

import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

import PropertyCarousel from './PropertyCarousel.vue'

// -----------------------------------------------------------------------------
// API helpers (même logique que la page principale)
const getApiBase = () => {
  if (typeof window !== 'undefined') {
    const host = window.location.hostname
    if (host.endsWith('kaliva.ch')) {
      return 'https://app.kaliva.ch/api/v1'
    }
  }
  return 'http://kaliva.test/api/v1'
}

const API_BASE = getApiBase()
const api = (path) => `${API_BASE}${path}`
// -----------------------------------------------------------------------------

const [DefineTemplate, ReuseTemplate] = createReusableTemplate()

const showDetails = ref(false)
const offerDialog = ref(false)
const detailsPanel = ref(false)

const activeProperty = ref({})
const activePropertyIndex = ref(0)

const { width } = useWindowSize()
const properties = ref([])

// Documents de la propriété active
const activeDocuments = computed(() => {
  const value = activeProperty.value
  return Array.isArray(value?.documents) ? value.documents : []
})

const formatSize = (bytes) => {
  if (!bytes || typeof bytes !== 'number') return 'Taille inconnue'
  const kb = bytes / 1024
  if (kb < 1024) return `${kb.toFixed(1)} Ko`
  const mb = kb / 1024
  return `${mb.toFixed(2)} Mo`
}

const docLabel = (doc) => {
  if (!doc) return 'Document'
  if (doc.name) return doc.name
  if (doc.id) return `Document #${doc.id}`
  return 'Document'
}

// Chargement des propriétés avec documents depuis l'API
const loadProperties = async () => {
  try {
    const res = await fetch(api('/properties?per_page=10'), {
      headers: {
        Accept: 'application/json',
      },
      credentials: 'omit',
      mode: 'cors',
    })

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`)
    }

    const json = await res.json()
    properties.value = Array.isArray(json?.data) ? json.data : []
  } catch (error) {
    console.error('Failed to load properties in dialog:', error)
    properties.value = []
  }
}

const slideToProperty = (index) => {
  if (!properties.value.length) return

  const maxIndex = properties.value.length - 1
  const clampedIndex = Math.min(Math.max(index, 0), maxIndex)

  activeProperty.value = properties.value[clampedIndex] || {}

  gsap.to('.property-slide', {
    xPercent: -clampedIndex * 100,
    duration: 0.8,
    ease: 'power2.inOut',
  })

  activePropertyIndex.value = clampedIndex
}

const showPrevProperty = () => {
  if (!properties.value.length) return

  let prevIndex = activePropertyIndex.value - 1
  if (prevIndex < 0) {
    prevIndex = properties.value.length - 1
  }
  slideToProperty(prevIndex)
}

const showNextProperty = () => {
  if (!properties.value.length) return

  let nextIndex = activePropertyIndex.value + 1
  if (nextIndex >= properties.value.length) {
    nextIndex = 0
  }
  slideToProperty(nextIndex)
}

// Appelée depuis la page principale : propertyDetailsDialogRef.value.show(index)
const show = async (index) => {
  if (!properties.value.length) {
    await loadProperties()
  }

  showDetails.value = true
  await nextTick()

  slideToProperty(index)

  gsap
    .timeline()
    .fromTo(
      '.dialog-content',
      { yPercent: 100, top: '100%', opacity: 0 },
      { yPercent: 0, top: 0, left: 0, opacity: 1, ease: 'none' },
    )
}

const showOfferDialog = async () => {
  offerDialog.value = true

  await nextTick()

  gsap
    .timeline()
    .fromTo(
      '.offer-dialog',
      { yPercent: 100, top: '100%', opacity: 0, left: '50%', translateX: '-50%' },
      {
        yPercent: 0,
        top: '50%',
        left: '50%',
        translateX: '-50%',
        translateY: '-50%',
        opacity: 1,
        ease: 'none',
      },
    )
}

const closeDialog = () => {
  gsap.to('.dialog-content', {
    yPercent: 100,
    opacity: 0,
    ease: 'none',
    duration: 0.3,
    onComplete: () => {
      showDetails.value = false
    },
  })
}

const showDetailsPanel = () => {
  detailsPanel.value = true
}

defineExpose({
  show,
})

// const offerDialog = ref(false)

// --- Nouveaux états pour l’offre ---
const offerAmount = ref < string > ('')          // prix en CHF, saisi par l’utilisateur
const offerMessage = ref < string > ('')
const offerValidityDays = ref < number > (3)
const offerAcceptTerms = ref < boolean > (false)
const offerLoading = ref(false)
const offerErrors = ref < { amount: string, message: string, accept: string } > ({})
const offerSuccessMessage = ref < string > ('')

const getActiveListingUuid = () => {
  const p: any = activeProperty.value
  return p?.latest_listing?.uuid || null
}

const resetOfferForm = () => {
  offerAmount.value = ''
  offerMessage.value = ''
  offerValidityDays.value = 3
  offerAcceptTerms.value = false
  offerErrors.value = {}
  offerSuccessMessage.value = ''
}

// const API_BASE = 'http://kaliva.test/api/v1'

const submitOffer = async () => {
  offerErrors.value = {}
  offerSuccessMessage.value = ''

  const listingUuid = getActiveListingUuid()
  if (!listingUuid) {
    offerErrors.value.amount = "Ce bien n'accepte pas d'offres pour le moment."
    return
  }

  if (!offerAmount.value || Number(offerAmount.value) <= 0) {
    offerErrors.value.amount = 'Merci de renseigner un montant d’offre valide.'
  }

  if (!offerAcceptTerms.value) {
    offerErrors.value.accept = 'Vous devez accepter la transmission de votre offre.'
  }

  if (Object.keys(offerErrors.value).length > 0) return

  offerLoading.value = true

  try {
    // 1) Récupérer / rafraîchir le cookie CSRF de Sanctum
    await fetch('https://app.kaliva.ch/sanctum/csrf-cookie', {
      method: 'GET',
      credentials: 'include',
      mode: 'cors',
    })

    // 2) Lire le cookie XSRF-TOKEN posé par Laravel
    const getXsrfTokenFromCookie = () => {
      const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/)
      return match ? decodeURIComponent(match[1]) : ''
    }

    const xsrfToken = getXsrfTokenFromCookie()
    if (!xsrfToken) {
      console.error('XSRF-TOKEN cookie introuvable après /sanctum/csrf-cookie')
    }

    const payload = {
      amount: Number(offerAmount.value),
      message: offerMessage.value || null,
      validity_days: offerValidityDays.value,
    }

    // 3) Appel à l’API protégée, AVEC X-XSRF-TOKEN et les cookies
    const res = await fetch(`${API_BASE}/listings/${listingUuid}/offers`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-XSRF-TOKEN': xsrfToken, // 👈 ESSENTIEL pour passer le CSRF
      },
      credentials: 'include', // 👈 envoie les cookies de session + XSRF
      mode: 'cors',
      body: JSON.stringify(payload),
    })

    const json = await res.json()

    if (!res.ok) {
      if (res.status === 422 && json?.errors) {
        offerErrors.value.amount = json.errors.amount?.[0] ?? offerErrors.value.amount
        offerErrors.value.message = json.errors.message?.[0] ?? offerErrors.value.message
      } else if (json?.message) {
        offerErrors.value.amount = json.message
      } else {
        offerErrors.value.amount = 'Une erreur est survenue lors de l’envoi de votre offre.'
      }
      return
    }

    offerSuccessMessage.value =
      'Votre offre a bien été envoyée. Vous recevrez une notification si elle est retenue.'

    setTimeout(() => {
      offerDialog.value = false
      resetOfferForm()
    }, 2000)
  } catch (e) {
    console.error('submitOffer error', e)
    offerErrors.value.amount = 'Impossible de soumettre votre offre pour le moment.'
  } finally {
    offerLoading.value = false
  }
}

// const submitOffer = async () => {
//   offerErrors.value = {}
//   offerSuccessMessage.value = ''

//   const listingUuid = getActiveListingUuid()
//   if (!listingUuid) {
//     offerErrors.value.amount = "Ce bien n'accepte pas d'offres pour le moment."
//     return
//   }

//   if (!offerAmount.value || Number(offerAmount.value) <= 0) {
//     offerErrors.value.amount = 'Merci de renseigner un montant d’offre valide.'
//   }

//   if (!offerAcceptTerms.value) {
//     offerErrors.value.accept = 'Vous devez accepter la transmission de votre offre.'
//   }

//   if (Object.keys(offerErrors.value).length > 0) {
//     return
//   }

//   offerLoading.value = true

//   try {
//     const payload = {
//       amount: Number(offerAmount.value),
//       message: offerMessage.value || null,
//       validity_days: offerValidityDays.value,
//     }

//     const res = await fetch(api(`/listings/${listingUuid}/offers`), {
//       method: 'POST',
//       headers: {
//         Accept: 'application/json',
//         'Content-Type': 'application/json',
//       },
//       // IMPORTANT : pour Sanctum (kaliva.ch <-> app.kaliva.ch)
//       credentials: 'include',
//       mode: 'cors',
//       body: JSON.stringify(payload),
//     })

//     const json = await res.json()

//     if (!res.ok) {
//       if (res.status === 422 && json?.errors) {
//         // Validation backend
//         offerErrors.value.amount = json.errors.amount?.[0] ?? offerErrors.value.amount
//         offerErrors.value.message = json.errors.message?.[0] ?? offerErrors.value.message
//       } else if (json?.message) {
//         offerErrors.value.amount = json.message
//       } else {
//         offerErrors.value.amount = 'Une erreur est survenue lors de l’envoi de votre offre.'
//       }
//       return
//     }

//     // Succès
//     offerSuccessMessage.value = 'Votre offre a bien été envoyée. Vous recevrez une notification si elle est retenue.'
//     // Tu peux éventuellement fermer le dialog après un petit délai
//     setTimeout(() => {
//       offerDialog.value = false
//       resetOfferForm()
//     }, 2000)
//   } catch (e) {
//     console.error('submitOffer error', e)
//     offerErrors.value.amount = 'Impossible de soumettre votre offre pour le moment.'
//   } finally {
//     offerLoading.value = false
//   }
// }
</script>
