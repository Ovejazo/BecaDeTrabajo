<?php

namespace Drupal\usach_secciones\Plugin\Block;

use Drupal\Core\Block\Attribute\Block;
use Drupal\Core\Block\BlockBase;
use Drupal\Core\Form\FormStateInterface;
use Drupal\Core\StringTranslation\TranslatableMarkup;
use Drupal\Core\Url;
use Drupal\usach_secciones\Plugin\Derivative\SeccionDeriver;

/**
 * Displays one optional institutional section.
 */
#[Block(
  id: 'usach_seccion',
  admin_label: new TranslatableMarkup('Sección USACH'),
  deriver: SeccionDeriver::class,
)]
final class SeccionBlock extends BlockBase {

  /**
   * Returns the label and editable fields for each section.
   */
  public static function sections(): array {
    $titulo = ['titulo' => new TranslatableMarkup('Título')];
    $fecha = ['fecha' => new TranslatableMarkup('Fecha')];
    $imagen = ['imagen' => new TranslatableMarkup('URL de imagen')];
    $enlace = ['enlace' => new TranslatableMarkup('Enlace')];
    $descripcion = ['detalle' => new TranslatableMarkup('Descripción')];
    return [
      'actividades' => [
        'label' => new TranslatableMarkup('Actividades'),
        'fields' => $titulo + $fecha + $descripcion + $imagen + $enlace,
      ],
      'alianzas' => [
        'label' => new TranslatableMarkup('Alianzas'),
        'fields' => $titulo + $imagen + $enlace,
      ],
      'biblioteca' => [
        'label' => new TranslatableMarkup('Biblioteca digital'),
        'fields' => $titulo + $descripcion + $enlace,
      ],
      'faq' => [
        'label' => new TranslatableMarkup('Preguntas frecuentes'),
        'fields' => [
          'titulo' => new TranslatableMarkup('Pregunta'),
          'detalle' => new TranslatableMarkup('Respuesta'),
        ],
      ],
      'indicadores' => [
        'label' => new TranslatableMarkup('Indicadores'),
        'fields' => $titulo + ['valor' => new TranslatableMarkup('Cifra')],
      ],
    ];
  }

  /**
   * {@inheritdoc}
   */
  public function defaultConfiguration(): array {
    $items = match ($this->getDerivativeId()) {
      'actividades' => $this->defaultActivities(),
      'alianzas' => [
        ['titulo' => 'Latindex', 'imagen' => 'asset:alianza-latindex.svg'],
        ['titulo' => 'Emerging Sources Citation Index', 'imagen' => 'asset:alianza-emerging.svg'],
        ['titulo' => 'Dialnet', 'imagen' => 'asset:alianza-dialnet.svg'],
        ['titulo' => 'ERIH PLUS', 'imagen' => 'asset:alianza-erihplus.svg'],
      ],
      default => [],
    };
    return ['items' => $items] + parent::defaultConfiguration();
  }

  /**
   * {@inheritdoc}
   */
  public function setConfiguration(array $configuration): void {
    parent::setConfiguration($configuration);
    // BlockBase appends numeric lists when merging default configuration.
    if (array_key_exists('items', $configuration)) {
      $this->configuration['items'] = $configuration['items'];
    }
  }

  /**
   * Reads the activity examples shipped with the original design.
   */
  private function defaultActivities(): array {
    $file = \Drupal::root() . '/' . $this->modulePath() . '/data/actividades.json';
    $json = file_get_contents($file);
    $activities = json_decode($json, TRUE, flags: JSON_THROW_ON_ERROR);
    return array_map(static fn (array $item): array => [
      'titulo' => $item['titulo'],
      'fecha' => $item['fecha_texto'],
      'detalle' => $item['descripcion'],
      'imagen' => 'asset:' . basename($item['afiche']),
      'enlace' => $item['enlace'] === '#' ? '' : $item['enlace'],
    ], $activities);
  }

  /**
   * {@inheritdoc}
   */
  public function blockForm($form, FormStateInterface $form_state): array {
    $fields = self::sections()[$this->getDerivativeId()]['fields'];
    $form['instructions'] = [
      '#markup' => $this->t('Rellena una fila por elemento. Las filas vacías se omiten. Para agregar más filas, guarda el bloque y vuelve a editarlo.'),
    ];
    $form['items'] = [
      '#type' => 'table',
      '#header' => array_values($fields),
      '#caption' => $this->t('Elementos de esta sección'),
    ];
    $items = $this->configuration['items'];
    $rows = $items + array_fill(0, max(3, count($items) + 1), []);
    foreach ($rows as $index => $item) {
      foreach ($fields as $key => $label) {
        $form['items'][$index][$key] = [
          '#type' => $key === 'detalle' ? 'textarea' : 'textfield',
          '#title' => $label,
          '#title_display' => 'invisible',
          '#default_value' => $item[$key] ?? '',
        ];
        if ($key === 'detalle') {
          $form['items'][$index][$key]['#rows'] = 2;
        }
      }
    }
    $form['url_help'] = [
      '#markup' => $this->t('Los enlaces e imágenes admiten direcciones https:// o rutas del sitio que empiezan con /. Puedes conservar los afiches y logos incluidos que empiezan con asset:.'),
      '#access' => isset($fields['enlace']) || isset($fields['imagen']),
    ];
    return $form;
  }

  /**
   * {@inheritdoc}
   */
  public function blockValidate($form, FormStateInterface $form_state): void {
    foreach ($this->submittedItems($form_state) as $index => $item) {
      if ($item['titulo'] === '') {
        $form_state->setError($form['items'][$index]['titulo'], $this->t('Completa el título o deja la fila vacía.'));
      }
      foreach (['enlace', 'imagen'] as $field) {
        $value = $item[$field] ?? '';
        if ($value !== '' && $this->resolveUrl($value, $field === 'imagen') === NULL) {
          $form_state->setError($form['items'][$index][$field], $this->t('Ingresa una URL http(s), una ruta del sitio o una imagen incluida válida.'));
        }
      }
    }
  }

  /**
   * {@inheritdoc}
   */
  public function blockSubmit($form, FormStateInterface $form_state): void {
    $this->configuration['items'] = array_values($this->submittedItems($form_state));
  }

  /**
   * Returns the non-empty rows of the configuration form.
   */
  private function submittedItems(FormStateInterface $form_state): array {
    $items = $form_state->getValue('items') ?? [];
    foreach ($items as $index => $item) {
      $items[$index] = array_map('trim', $item);
      if (!array_filter($items[$index], static fn (string $value): bool => $value !== '')) {
        unset($items[$index]);
      }
    }
    return $items;
  }

  /**
   * {@inheritdoc}
   */
  public function build(): array {
    $type = $this->getDerivativeId();
    $items = $this->configuration['items'];
    foreach ($items as &$item) {
      $item['imagen_url'] = $this->resolveUrl($item['imagen'] ?? '', TRUE);
      $item['enlace_url'] = $this->resolveUrl($item['enlace'] ?? '');
    }
    unset($item);
    return [
      '#theme' => 'usach_seccion',
      '#tipo' => $type,
      '#titulo' => self::sections()[$type]['label'],
      '#elementos' => $items,
      '#attached' => ['library' => ['usach_secciones/secciones']],
    ];
  }

  /**
   * Converts saved asset names and site-relative paths to browser URLs.
   */
  private function resolveUrl(string $value, bool $allowAsset = FALSE): ?string {
    if ($allowAsset && preg_match('/^asset:([a-z0-9-]+\.svg)$/D', $value, $parts)) {
      $path = $this->modulePath() . '/images/' . $parts[1];
      return is_file(\Drupal::root() . '/' . $path) ? base_path() . $path : NULL;
    }
    if (str_starts_with($value, '/') && !str_starts_with($value, '//') && !preg_match('/[\x00-\x20\\\\]/', $value)) {
      return Url::fromUserInput($value)->toString();
    }
    if (filter_var($value, FILTER_VALIDATE_URL) && in_array(parse_url($value, PHP_URL_SCHEME), ['http', 'https'], TRUE)) {
      return $value;
    }
    return NULL;
  }

  /**
   * Returns the module path relative to the Drupal root.
   */
  private function modulePath(): string {
    return \Drupal::service('extension.list.module')->getPath('usach_secciones');
  }

}
