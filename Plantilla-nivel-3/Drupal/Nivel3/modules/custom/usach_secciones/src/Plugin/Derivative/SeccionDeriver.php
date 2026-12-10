<?php

namespace Drupal\usach_secciones\Plugin\Derivative;

use Drupal\Component\Plugin\Derivative\DeriverBase;
use Drupal\Core\StringTranslation\TranslatableMarkup;
use Drupal\usach_secciones\Plugin\Block\SeccionBlock;

/**
 * Makes each optional section available as its own block.
 */
final class SeccionDeriver extends DeriverBase {

  /**
   * {@inheritdoc}
   */
  public function getDerivativeDefinitions($base_plugin_definition): array {
    foreach (SeccionBlock::sections() as $id => $section) {
      $definition = $base_plugin_definition;
      $definition['admin_label'] = $section['label'];
      $definition['category'] = new TranslatableMarkup('Secciones USACH');
      $this->derivatives[$id] = $definition;
    }
    return $this->derivatives;
  }

}
