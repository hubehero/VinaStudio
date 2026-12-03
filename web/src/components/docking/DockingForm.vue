<script setup lang="ts">
import { DataAnalysis, Download, RefreshRight, VideoPause, VideoPlay } from '@element-plus/icons-vue'
import { ElAlert, ElButton, ElInput, ElInputNumber, ElMessage, ElOption, ElProgress, ElRadioButton, ElRadioGroup, ElSelect, ElSlider, ElSwitch } from 'element-plus'
import { computed, onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'

import HelpLink from '@/components/HelpLink.vue'
import MoleculeSelect from '@/components/common/MoleculeSelect.vue'
import { downloadTextFile } from '@/utils/download'
import { useBoxStore } from '@/stores/box'
import { useDockingStore } from '@/stores/docking'
import { useDockingFormStore } from '@/stores/docking-form'
import { useMoleculeStore } from '@/stores/molecules'
import type { ScoringFunction } from '@/types/api'
import {
  DOCKING_PRESETS,
  presetForExhaustiveness,
  type DockingPreset,
} from '@/utils/docking-presets'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const docking = useDockingStore()
const fromExample = computed(() => route.query.fromExample === '1')
const molecules = useMoleculeStore()
const box = useBoxStore()

// AutoDock4 needs externally generated AutoGrid4 maps, so it only works when
// the user supplies the map prefix path via the mapPaths field.
const scoringOptions: { value: ScoringFunction; label: string }[] = [
  { value: 'vina', label: 'Vina' },
  { value: 'vinardo', label: 'Vinardo' },
  { value: 'ad4', label: 'AutoDock4' },
]

const form = useDockingFormStore()
const {
  scoring,
  exhaustiveness,
  nPoses,
  energyRange,
  minRmsd,
  maxEvals,
  cpu,
  seed,
  noRefine,
  verbosity,
  mapPathsRaw,
  weightsRaw,
  ensembleMode,
  ensembleReceptorIds,
} = storeToRefs(form)

const hasReceptor = computed(() => molecules.hasReceptor)
const hasLigand = computed(() => molecules.hasLigand)

/**
 * A visible shortcut for Vina's search effort. It deliberately changes only
 * exhaustiveness; the selected value is still sent with the run and appears
 * in Methods, so a preset cannot hide the actual parameter.
 */
const preset = computed<DockingPreset>({
  get: () => presetForExhaustiveness(exhaustiveness.value),
  set: (value) => {
    if (value !== 'custom') exhaustiveness.value = DOCKING_PRESETS[value]
  },
})

const selectedEnsembleReceptors = computed(() =>
  molecules.usableReceptors.filter((mol) => ensembleReceptorIds.value.includes(mol.id)),
)

function flexPathFor(mol: (typeof molecules.usableReceptors)[number]): string | null {
  return mol.artifacts.find((artifact) => artifact.name.endsWith('_flex.pdbqt'))?.path ?? null
}

function ensureEnsembleSelection(): void {
  if (!ensembleMode.value) return
  const usable = molecules.usableReceptors
  const usableIds = new Set(usable.map((mol) => mol.id))
  const preferred = molecules.pipelineReceptor
  const ids = ensembleReceptorIds.value.filter((id) => usableIds.has(id))
  if (preferred && !ids.includes(preferred.id)) ids.unshift(preferred.id)
  for (const mol of usable) {
    if (ids.length >= 2) break
    if (!ids.includes(mol.id)) ids.push(mol.id)
  }
  ensembleReceptorIds.value = ids
}

function showStartFailure(): void {
  const detail = docking.startError
  if (detail?.includes('contains no receptor atoms')) {
    ElMessage.error(t('docking.boxMismatch'))
    return
  }
  ElMessage.error(detail || t('docking.errorStartFailed'))
}

watch(
  () => molecules.pipelineReceptor?.id,
  (id) => {
    if (!id) return
    const rest = ensembleReceptorIds.value.filter((value) => value !== id)
    ensembleReceptorIds.value = [id, ...rest]
  },
)

onMounted(() => {
  if (molecules.pipelineReceptor) {
    ensembleReceptorIds.value = [molecules.pipelineReceptor.id]
  }
})

const canDock = computed(() => {
  if (!hasReceptor.value || !hasLigand.value || docking.isRunning) return false
  if (ensembleMode.value) {
    return selectedEnsembleReceptors.value.length >= 2 && scoring.value !== 'ad4'
  }
  return scoring.value !== 'ad4' || mapPathsRaw.value.trim().length > 0
})

const statusLabel = computed(() => {
  const s = docking.status
  if (s === 'queued' || s === 'running' || s === 'completed' || s === 'failed' || s === 'cancelled') {
    return t(`docking.status.${s}`)
  }
  return ''
})

function formatMs(ms: number | null): string {
  if (ms === null) return '—'
  if (ms < 1000) return `${ms}ms`
  const s = ms / 1000
  if (s < 60) return `${s.toFixed(1)}s`
  const m = Math.floor(s / 60)
  return `${m}m ${Math.round(s % 60)}s`
}

function preparationSummary(): Record<string, unknown> | null {
  const report = molecules.receptorReport
  if (!report) return null
  return {
    inputResidues: report.inputResidues,
    outputAtoms: report.outputAtoms,
    validResidues: report.validResidues,
    deletedWaters: report.deletedWaters?.length ?? 0,
    deletedHetero: report.deletedHetero?.length ?? 0,
    keptWaters: report.keptWaters?.length ?? 0,
    keptHetero: report.keptHetero?.length ?? 0,
    ignoredResidues: report.ignoredResidues?.length ?? 0,
    histidineStates: report.histidineStates ?? [],
    altlocPolicy: report.altlocPolicy ?? 'blank/default',
    removedAltlocResidues: report.removedAltlocResidues?.length ?? 0,
    assumptions: report.assumptions ?? [],
    warnings: report.warnings ?? [],
    incompleteResidues: report.incompleteResidues ?? 0,
    completenessPolicy: report.completenessPolicy ?? 'report-only',
  }
}

async function startEnsemble(): Promise<void> {
  const ligandPath = molecules.ligandPdbqtPath
  if (!ligandPath) {
    ElMessage.error(t('docking.errorNoPdbqt'))
    return
  }
  const receptors = selectedEnsembleReceptors.value.map((mol, index) => ({
    index,
    label: mol.name,
    path: molecules.rigidPdbqtPath(mol) ?? '',
    flexPath: flexPathFor(mol),
  }))
  if (receptors.length < 2 || receptors.some((item) => !item.path)) {
    ElMessage.error(t('docking.ensemble.needTwo'))
    return
  }
  const jobId = await docking.startEnsemble({
    receptors,
    ligandPath,
    ligandPdbqtString: null,
    center: box.center as [number, number, number],
    size: box.size as [number, number, number],
    scoring: scoring.value,
    exhaustiveness: exhaustiveness.value,
    nPoses: nPoses.value,
    energyRange: energyRange.value,
    minRmsd: minRmsd.value,
    maxEvals: maxEvals.value,
    cpu: cpu.value,
    seed: seed.value,
    noRefine: noRefine.value,
    verbosity: verbosity.value,
    spacing: box.spacing,
    forceEvenVoxels: box.forceEvenVoxels,
    boxSource: box.source,
    weights: weightsRaw.value.trim()
      ? weightsRaw.value.split(',').map((s) => parseFloat(s.trim())).filter((n) => !Number.isNaN(n))
      : null,
    mapPaths: null,
  })
  if (!jobId) showStartFailure()
}

async function startDocking(): Promise<void> {
  if (!canDock.value) return
  if (ensembleMode.value) {
    await startEnsemble()
    return
  }

  const receptorPath = molecules.receptorPdbqtPath
  const ligandPath = molecules.ligandPdbqtPath
  if (!receptorPath || !ligandPath) {
    ElMessage.error(t('docking.errorNoPdbqt'))
    return
  }

  const params = {
    receptorPath,
    flexReceptorPath: molecules.flexReceptorPath,
    ligandPath,
    ligandPdbqtString: null,
    center: box.center as [number, number, number],
    size: box.size as [number, number, number],
    scoring: scoring.value,
    exhaustiveness: exhaustiveness.value,
    nPoses: nPoses.value,
    energyRange: energyRange.value,
    minRmsd: minRmsd.value,
    maxEvals: maxEvals.value,
    cpu: cpu.value,
    seed: seed.value,
    noRefine: noRefine.value,
    verbosity: verbosity.value,
    spacing: box.spacing,
    forceEvenVoxels: box.forceEvenVoxels,
    boxSource: box.source,
    weights: weightsRaw.value.trim()
      ? weightsRaw.value.split(',').map((s) => parseFloat(s.trim())).filter((n) => !Number.isNaN(n))
      : null,
    mapPaths: mapPathsRaw.value.trim()
      ? [mapPathsRaw.value.trim()]
      : null,
    preparation: preparationSummary(),
  }

  const jobId = await docking.startDocking(params)
  if (!jobId) {
    showStartFailure()
  }
}

function downloadPdbqt(): void {
  const pdbqt = docking.jobResult?.posesPdbqt
  if (pdbqt) downloadTextFile(pdbqt, 'docking_poses.pdbqt', 'chemical/x-pdbqt')
}

function downloadSdf(): void {
  const sdf = docking.jobResult?.posesSdf
  if (sdf) downloadTextFile(sdf, 'docking_poses.sdf', 'chemical/x-mdl-sdfile')
}

function openReport(): void {
  // The full report (metrics, ranked poses, validation, IFP) is the report
  // page's material; this view keeps to running and inspecting the run.
  void router.push('/report')
}
</script>

<template>
  <div class="vs-card">
    <div class="vs-card__header">
      <div>
        <div class="vs-card__title">{{ t('docking.title') }}</div>
        <div class="vs-card__subtitle">{{ t('docking.subtitle') }}</div>
      </div>
    </div>
    <div class="vs-card__body">
      <!-- Which molecules this run docks; switchable without leaving the view. -->
      <div class="inputs">
        <div class="inputs__row">
          <span class="inputs__label">{{ t('molecules.typeReceptor') }}</span>
          <MoleculeSelect kind="receptor" :disabled="docking.isRunning" />
        </div>
        <div class="inputs__row">
          <span class="inputs__label">{{ t('molecules.typeLigand') }}</span>
          <MoleculeSelect kind="ligand" :disabled="docking.isRunning" />
        </div>
      </div>

      <!-- Prerequisites -->
      <div v-if="!hasReceptor || !hasLigand" class="prereqs">
        <div v-if="!hasReceptor" class="prereqs__item prereqs__item--missing">
          {{ t('docking.noReceptor') }}
        </div>
        <div v-if="!hasLigand" class="prereqs__item prereqs__item--missing">
          {{ t('docking.noLigand') }}
        </div>
      </div>

      <!-- Form (idle state) -->
      <div v-else-if="!docking.isRunning && !docking.isCompleted" class="form">
        <ElAlert
          v-if="fromExample"
          type="info"
          :closable="false"
          show-icon
          :title="t('docking.exampleBanner.title')"
        >
          <p class="example-banner__body">{{ t('docking.exampleBanner.body') }}</p>
          <p class="example-banner__note">{{ t('docking.exampleBanner.note') }}</p>
        </ElAlert>
        <div class="form__field form__inline">
          <ElSwitch v-model="ensembleMode" @change="ensureEnsembleSelection" />
          <span class="form__option-label">{{ t('docking.ensemble.toggle') }}</span>
        </div>
        <div v-if="ensembleMode" class="form__field">
          <label class="form__label">{{ t('docking.ensemble.receptors') }}</label>
          <ElSelect
            v-model="ensembleReceptorIds"
            multiple
            collapse-tags
            size="small"
            style="width: 100%"
            :placeholder="t('docking.ensemble.select')"
          >
            <ElOption
              v-for="mol in molecules.usableReceptors"
              :key="mol.id"
              :label="mol.name"
              :value="mol.id"
            />
          </ElSelect>
          <div class="form__hint">{{ t('docking.ensemble.hint') }}</div>
        </div>

        <div class="form__field">
          <label class="form__label">{{ t('docking.scoringFunction') }}</label>
          <ElSelect v-model="scoring" size="small" style="width: 100%">
            <ElOption v-for="opt in scoringOptions" :key="opt.value" :label="opt.label" :value="opt.value" />
          </ElSelect>
        </div>

        <div class="form__field">
          <label class="form__label">{{ t('docking.presets.label') }}</label>
          <ElRadioGroup v-model="preset" size="small">
            <ElRadioButton label="quick">{{ t('docking.presets.quick') }}</ElRadioButton>
            <ElRadioButton label="standard">{{ t('docking.presets.standard') }}</ElRadioButton>
            <ElRadioButton label="thorough">{{ t('docking.presets.thorough') }}</ElRadioButton>
          </ElRadioGroup>
          <div class="form__hint">{{ t('docking.presets.hint') }}</div>
        </div>

        <div class="form__field">
          <label class="form__label">{{ t('docking.exhaustiveness') }}</label>
          <ElInputNumber v-model="exhaustiveness" :min="1" :max="512" size="small" style="width: 100%" />
          <div class="form__hint">{{ t('docking.exhaustivenessNote') }}</div>
        </div>

        <div class="form__row">
          <div class="form__field form__field--half">
            <label class="form__label">{{ t('docking.numPoses') }}</label>
            <ElInputNumber v-model="nPoses" :min="1" :max="100" size="small" style="width: 100%" />
          </div>
          <div class="form__field form__field--half">
            <label class="form__label">{{ t('docking.energyRange') }}</label>
            <ElInputNumber v-model="energyRange" :min="0.1" :step="0.5" size="small" style="width: 100%" />
          </div>
        </div>

        <div class="form__row">
          <div class="form__field form__field--half">
            <label class="form__label">{{ t('docking.minRmsd') }}</label>
            <ElInputNumber v-model="minRmsd" :min="0" :step="0.1" size="small" style="width: 100%" />
          </div>
          <div class="form__field form__field--half">
            <label class="form__label">{{ t('docking.maxEvals') }}</label>
            <ElInputNumber v-model="maxEvals" :min="0" :step="1000" size="small" style="width: 100%" />
          </div>
        </div>

        <div class="form__row">
          <div class="form__field form__field--half">
            <label class="form__label">{{ t('docking.cpuCores') }}</label>
            <ElInputNumber v-model="cpu" :min="0" size="small" style="width: 100%" />
          </div>
          <div class="form__field form__field--half">
            <label class="form__label">{{ t('docking.seed') }}</label>
            <ElInputNumber v-model="seed" :min="0" size="small" style="width: 100%" />
          </div>
        </div>

        <div class="form__field form__inline">
          <ElSwitch v-model="noRefine" />
          <span class="form__option-label">{{ t('docking.noRefine') }}</span>
        </div>

        <div class="form__field">
          <label class="form__label">{{ t('docking.verbosity') }}: {{ verbosity }}</label>
          <ElSlider v-model="verbosity" :min="0" :max="2" :step="1" :show-tooltip="false" />
        </div>

        <div v-if="scoring === 'ad4'" class="form__field">
          <label class="form__label">{{ t('docking.mapPaths') }}</label>
          <ElInput v-model="mapPathsRaw" size="small" :placeholder="t('docking.mapPathsNote')" />
          <div class="form__hint">
            <span>{{ t('docking.ad4ExternalMaps') }}</span>
            <HelpLink topic="ad4Maps" />
          </div>
        </div>

        <div class="form__field">
          <label class="form__label">{{ t('docking.weights') }}</label>
          <ElInput v-model="weightsRaw" size="small" :placeholder="t('docking.weightsNote')" />
        </div>

        <ElButton type="primary" :icon="VideoPlay" :disabled="!canDock" style="width: 100%" @click="startDocking">
          {{ t('docking.startButton') }}
        </ElButton>
      </div>

      <!-- Running state -->
      <div v-if="docking.isRunning" class="running">
        <div class="running__header">
          <span class="running__status">{{ statusLabel }}</span>
          <span v-if="docking.stage" class="running__stage">{{ t(`docking.stage.${docking.stage}`) }}</span>
        </div>
        <ElProgress
          :percentage="docking.progress"
          :indeterminate="docking.isRunning"
          :show-text="false"
          :stroke-width="10"
          style="margin-bottom: 6px"
        />
        <p class="running__hint">{{ t('docking.progressHint') }}</p>
        <ElButton type="danger" size="small" :icon="VideoPause" @click="docking.cancel()">
          {{ t('docking.cancelButton') }}
        </ElButton>
      </div>

      <!-- Completed state -->
      <div v-if="docking.isCompleted" class="completed">
        <div class="completed__header">
          <span class="completed__status">{{ t('docking.status.completed') }}</span>
          <span v-if="docking.elapsedMs !== null" class="completed__time">
            {{ t('docking.elapsed') }} {{ formatMs(docking.elapsedMs) }}
          </span>
        </div>
        <div v-if="docking.bestAffinity !== null" class="completed__best">
          {{ t('docking.bestAffinity') }}:
          <strong>{{ Number(docking.bestAffinity).toFixed(2) }}</strong> kcal/mol
        </div>
        <div
          v-if="docking.jobResult?.ensembleRows?.length"
          class="ensemble-results"
        >
          <div class="ensemble-results__best">
            {{ t('docking.ensemble.best', { name: docking.jobResult.bestReceptor ?? '—' }) }}
          </div>
          <table class="ensemble-results__table">
            <thead>
              <tr>
                <th>{{ t('docking.ensemble.colReceptor') }}</th>
                <th>{{ t('docking.ensemble.colStatus') }}</th>
                <th>{{ t('docking.ensemble.colAffinity') }}</th>
                <th>{{ t('docking.ensemble.colPoses') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in docking.jobResult.ensembleRows" :key="row.receptorIndex">
                <td :title="row.receptorPath">{{ row.label }}</td>
                <td :title="row.error">{{ t(`docking.status.${row.status}`) }}</td>
                <td>{{ row.bestAffinity === null ? '—' : row.bestAffinity.toFixed(2) }}</td>
                <td>{{ row.nPoses }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="completed__actions">
          <ElButton size="small" :icon="Download" @click="downloadPdbqt">{{ t('docking.exportPdbqt') }}</ElButton>
          <ElButton size="small" :icon="Download" @click="downloadSdf">{{ t('docking.exportSdf') }}</ElButton>
          <ElButton size="small" :icon="RefreshRight" @click="docking.reset()">{{ t('docking.resetButton') }}</ElButton>
        </div>
        <ElButton class="completed__report" text type="primary" :icon="DataAnalysis" @click="openReport">
          {{ t('docking.openReport') }}
        </ElButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.inputs {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
}

.inputs__row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.inputs__label {
  flex: none;
  width: 48px;
  font-size: 12px;
  color: var(--vs-text-muted);
}

.prereqs {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.prereqs__item {
  padding: 8px 12px;
  border-radius: var(--vs-radius);
  font-size: 13px;
}

.prereqs__item--missing {
  background: var(--vs-bg-sunken);
  color: var(--vs-text-muted);
  border: 1px dashed var(--vs-border);
}

.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.example-banner__body,
.example-banner__note {
  margin: 4px 0;
  font-size: 12px;
  line-height: 1.5;
}

.example-banner__note {
  color: var(--vs-text-muted);
}

.form__field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.form__field--half {
  flex: 1;
  min-width: 0;
}

.form__row {
  display: flex;
  gap: 12px;
}

.form__inline {
  flex-direction: row;
  align-items: center;
}

.form__label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vs-text-muted);
}

.form__hint {
  font-size: 11px;
  color: var(--vs-text-faint);
  line-height: 1.4;
}

.form__option-label {
  font-size: 13px;
  margin-left: 8px;
}

.running {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.running__header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.running__status {
  font-size: 14px;
  font-weight: 600;
  color: var(--vs-accent);
}

.running__stage {
  font-size: 12px;
  color: var(--vs-text-muted);
}

.running__hint {
  margin: -2px 0 2px;
  font-size: 11px;
  line-height: 1.4;
  color: var(--vs-text-faint);
}

.completed {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.completed__header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.completed__status {
  font-size: 14px;
  font-weight: 600;
  color: #67c23a;
}

.completed__time {
  font-size: 12px;
  color: var(--vs-text-muted);
}

.completed__best {
  font-size: 14px;
  color: var(--vs-text);
}

.completed__actions {
  display: flex;
  gap: 8px;
}

.ensemble-results {
  margin: 10px 0;
  border-top: 1px solid var(--vs-border);
  padding-top: 8px;
}

.ensemble-results__best {
  margin-bottom: 6px;
  font-size: 11.5px;
  color: var(--vs-text-muted);
}

.ensemble-results__table {
  width: 100%;
  border-collapse: collapse;
  font-size: 11px;
}

.ensemble-results__table th,
.ensemble-results__table td {
  padding: 3px 5px;
  border-bottom: 1px solid var(--vs-border);
  text-align: left;
}

.ensemble-results__table th {
  color: var(--vs-text-faint);
  font-weight: 500;
}

.completed__report {
  align-self: flex-start;
}
</style>
