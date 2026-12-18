import { getFutureState } from "../state/ApplicationState.js";

import {
    FUTURE_DATASETS,
    FUTURE_UNCERTAINTY_DATASETS,
    getFutureShorelineDataset,
    getFutureUncertaintyDataset,
} from "../config/DatasetConfig.js";

import {
    updateFutureShoreline,
    updateFutureShorelineStyle,
    setFutureShorelineVisibility,
} from "../layers/FutureShorelines.js";

import {
    updateFutureUncertainty,
    updateFutureUncertaintyStyle,
    setFutureUncertaintyVisibility,
} from "../layers/FutureShorelinesUncertainty.js";

export function applyFutureState(map) {

  const futureState = getFutureState();
  const visible = futureState.scenario !== "None";

  // Update future shoreline layers
  FUTURE_DATASETS.forEach(dataset => {

    setFutureShorelineVisibility(map, dataset, visible);

    if (!visible) return;

    const selectedDataset = getFutureShorelineDataset({
      ...futureState,
      site: dataset.site,
    });

    if (selectedDataset) {

      updateFutureShoreline(
        map,
        dataset,
        selectedDataset,
        futureState.year
      );

      updateFutureShorelineStyle(
        map,
        dataset,
        futureState.scenario
      );
    }
  });

  // Update future uncertainty layers
  FUTURE_UNCERTAINTY_DATASETS.forEach(dataset => {

    setFutureUncertaintyVisibility(map, dataset, visible);

    if (!visible) return;

    const selectedDataset = getFutureUncertaintyDataset({
      ...futureState,
      site: dataset.site,
    });

    if (selectedDataset) {

      updateFutureUncertainty(
        map,
        dataset,
        selectedDataset
      );

      updateFutureUncertaintyStyle(
        map,
        dataset,
        futureState.scenario
      );
    }
  });
}