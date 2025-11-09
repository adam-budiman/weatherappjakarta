<template>
  <IonRefresher slot="fixed" @ionRefresh="doRefresh">
    <IonRefresherContent pullingText="Tarik untuk menyegarkan" refreshingSpinner="dots" />
  </IonRefresher>

  <!-- Hero current weather -->
  <IonCard class="hero-card">
    <IonCardContent>
      <div class="hero-top">
        <div class="location">Jakarta</div>
        <IonIcon :icon="currentIcon" class="hero-icon" />
        <div class="condition">{{ currentText }}</div>
        <div class="current-temp">{{ currentTempDisplay }}</div>
      </div>
    </IonCardContent>
  </IonCard>

  <!-- Hourly forecast card -->
  <IonCard class="daily-card">
    <IonCardHeader>
      <IonCardTitle>Prakiraan Per Jam (10 data)</IonCardTitle>
    </IonCardHeader>
    <IonCardContent>
      <IonList inset v-if="!isLoading">
        <IonItem v-for="(row, i) in rows" :key="i" lines="none">
          <IonLabel>
            <div class="row">
              <span class="left">
                <span class="weekday">{{ formatTime(row.time) }}</span>
              </span>
              <span class="right">
                <IonIcon :icon="thermometerOutline" class="daily-icon" />
                <IonNote class="temp-note">{{ Math.round(row.temperature) }}°C</IonNote>
              </span>
            </div>
          </IonLabel>
        </IonItem>
      </IonList>
      <div v-else class="skeletons">
        <IonSkeletonText v-for="i in 10" :key="i" animated style="height: 24px; margin: 14px 0;" />
      </div>
    </IonCardContent>
  </IonCard>

  <!-- Chart dihapus sesuai permintaan -->

  <IonToast :is-open="isError" :message="errorMessage" :duration="2500" color="danger" @didDismiss="isError = false" />
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel, IonIcon, IonSkeletonText, IonToast, IonRefresher, IonRefresherContent, IonNote } from '@ionic/vue'
import { sunnyOutline, partlySunnyOutline, cloudOutline, rainyOutline, thunderstormOutline, snowOutline, thermometerOutline } from 'ionicons/icons'

const rows = ref([])
const isLoading = ref(true)
const isError = ref(false)
const errorMessage = ref('')
const currentTemp = ref(null)
const currentCode = ref(null)
const daily = ref([])

const API_URL = 'https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m&current_weather=true&timezone=auto'

async function fetchData() {
  isLoading.value = true
  isError.value = false
  errorMessage.value = ''
  try {
    const res = await fetch(API_URL)
    const data = await res.json()
    const times = (data?.hourly?.time ?? []).slice(0, 10)
    const temps = (data?.hourly?.temperature_2m ?? []).slice(0, 10)
    rows.value = times.map((t, i) => ({ time: t, temperature: temps[i] }))
    currentTemp.value = data?.current_weather?.temperature ?? null
    currentCode.value = data?.current_weather?.weathercode ?? null
    const dTimes = (data?.daily?.time ?? [])
    const dCodes = (data?.daily?.weathercode ?? [])
    const dMax = (data?.daily?.temperature_2m_max ?? [])
    daily.value = dTimes.map((t, i) => ({ time: t, code: dCodes[i], max: dMax[i] })).slice(0, 10)
  } catch (e) {
    rows.value = []
    isError.value = true
    errorMessage.value = 'Gagal mengambil data cuaca'
    console.error('Gagal mengambil data cuaca:', e)
  } finally {
    isLoading.value = false
  }
}

onMounted(fetchData)

async function doRefresh(event) {
  await fetchData()
  event.detail.complete()
}

function formatTime(iso) {
  try {
    const d = new Date(iso)
    const tanggal = d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })
    const jam = d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    return `${tanggal}, ${jam}`
  } catch {
    return iso
  }
}

function formatWeekday(isoDate) {
  try {
    const d = new Date(isoDate)
    return d.toLocaleString('id-ID', { weekday: 'long' })
  } catch {
    return isoDate
  }
}

function codeToIcon(code) {
  if (code === 0) return sunnyOutline
  if ([1, 2].includes(code)) return partlySunnyOutline
  if ([3, 45, 48].includes(code)) return cloudOutline
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return rainyOutline
  if (code >= 95 && code <= 99) return thunderstormOutline
  if (code >= 71 && code <= 86) return snowOutline
  return partlySunnyOutline
}

function codeToText(code) {
  if (code === 0) return 'Cerah'
  if ([1, 2].includes(code)) return 'Sebagian Berawan'
  if ([3, 45, 48].includes(code)) return 'Berawan'
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'Hujan'
  if (code >= 95 && code <= 99) return 'Badai Petir'
  if (code >= 71 && code <= 86) return 'Salju'
  return 'Berawan'
}

const currentIcon = computed(() => codeToIcon(Number(currentCode.value)))
const currentText = computed(() => codeToText(Number(currentCode.value)))
const currentTempDisplay = computed(() => currentTemp.value != null ? `${Math.round(currentTemp.value)}°` : '--')

// Grafik dihapus – komputasi terkait chart dibersihkan
</script>

<style scoped>
.hero-card {
  background: linear-gradient(180deg, #eaf2ff 0%, #cfe4ff 100%);
  border-radius: 18px;
  color: #0f172a;
  margin-bottom: 14px;
}
.hero-top {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 18px 12px 22px;
}
.location {
  font-weight: 600;
  font-size: 18px;
}
.hero-icon {
  font-size: 48px;
  color: var(--ion-color-primary);
}
.condition {
  font-size: 16px;
  opacity: 0.9;
}
.current-temp {
  font-size: 56px;
  font-weight: 700;
}
.daily-card {
  border-radius: 18px;
  margin-bottom: 14px;
}
.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.left, .right {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.daily-icon { font-size: 22px; color: #fbbf24; }
.temp-note { font-weight: 600; color: var(--ion-color-primary); }
.daily-temp { font-weight: 600; }
.weekday { font-weight: 600; }
.time {
  color: #6b7280;
}
.skeletons {
  padding: 8px 12px;
}
</style>