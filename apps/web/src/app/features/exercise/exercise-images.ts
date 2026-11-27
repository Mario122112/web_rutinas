// Las claves históricas se conservan para no romper enlaces ni progreso guardado.
const IMAGES: Readonly<Record<string, string>> = {
  'flexiones-pared': 'wall-push-up',
  'flexiones-inclinadas': 'incline-push-up',
  'flexiones-suelo': 'push-up',
  'flexiones-pies-elevados': 'decline-push-up',
  'press-pecho-maquina': 'machine-chest-press',
  'press-mancuernas-banco-plano': 'dumbbell-bench-press',
  'press-inclinado-mancuernas': 'incline-dumbbell-press',
  'aperturas-poleas-pecho': 'cable-fly',
  'press-banca-barra': 'bench-press',
  'elevacion-frontal-botellas': 'front-raise',
  'press-hombros-sentado-casa': 'seated-dumbbell-press',
  'press-hombros-maquina': 'machine-shoulder-press',
  'elevacion-lateral-mancuernas-gym': 'lateral-raise',
  'elevacion-frontal-polea': 'cable-front-raise',
  'elevacion-lateral-polea': 'cable-lateral-raise',
  'press-hombros-barra-soporte': 'overhead-press',
  'curl-biceps-botellas': 'bicep-curl',
  'curl-alterno-mancuernas-casa': 'bicep-curl',
  'curl-martillo-casa': 'hammer-curl',
  'curl-concentrado-silla': 'concentration-curl',
  'curl-supino-descenso-lento': 'bicep-curl',
  'curl-biceps-maquina': 'preacher-curl',
  'curl-polea-baja-barra': 'cable-curl',
  'curl-mancuernas-banco-inclinado': 'incline-dumbbell-curl',
  'curl-barra-ez': 'ez-bar-curl',
  'patada-triceps-botella': 'tricep-kickback',
  'extension-triceps-polea-cuerda': 'rope-tricep-pushdown',
  'extension-triceps-cuerda-cabeza': 'overhead-tricep-extension',
  'curl-inverso-barra-ez': 'reverse-curl',
  'curl-martillo-cuerda-polea': 'rope-hammer-curl',
  'caminata-mancuernas-agarre': 'farmer-carry',
  'crunch-controlado-suelo': 'crunch',
  'dead-bug-alternado': 'dead-bug',
  'plancha-frontal-brazos-extendidos-toque': 'plank-shoulder-tap',
  'crunch-polea-arrodillado': 'cable-crunch',
  'elevacion-rodillas-silla-romana': 'captains-chair-knee-raise',
  'rueda-abdominal-rodillas': 'ab-wheel',
  'giro-ruso-controlado-sin-carga': 'russian-twist',
  'inclinacion-lateral-mancuerna-casa': 'dumbbell-side-bend',
  'plancha-lateral-piernas-extendidas': 'side-plank',
  'pallof-polea': 'pallof-press',
  'lenador-polea-diagonal': 'cable-woodchop',
  'bird-dog-controlado': 'bird-dog',
  'puente-cadera-suelo': 'glute-bridge',
  'extension-banco-romano-controlada': 'back-extension',
  'pull-through-polea-ligero': 'cable-pull-through',
  'peso-muerto-rumano-barra-ligera': 'romanian-deadlift',
  'encogimiento-hombros-botellas': 'dumbbell-shrug',
  'face-pull-polea-frontal': 'face-pull',
  'remo-mochila-bilateral': 'dumbbell-bent-over-row',
  'remo-invertido-mesa-estable': 'one-arm-dumbbell-row',
  'jalon-banda-arrodillado': 'banded-lat-pulldown',
  'remo-banda-de-pie': 'banded-row',
  'jalon-pecho-polea-alta': 'lat-pulldown',
  'remo-polea-baja-sentado': 'seated-row',
  'remo-unilateral-mancuerna-apoyo': 'one-arm-dumbbell-row',
  'pullover-polea-brazos-extendidos': 'straight-arm-pulldown',
  'separacion-banda-frente-pecho': 'band-pull-apart',
  'pajaro-mancuernas-inclinado': 'bent-over-rear-delt-raise',
  'apertura-inversa-maquina': 'reverse-pec-deck',
  'apertura-inversa-poleas-cruzadas': 'cable-rear-delt-fly',
  'patada-gluteo-cuadrupedia': 'donkey-kick',
  'abduccion-cadera-banda-lateral': 'banded-clamshell',
  'puente-cadera-una-pierna': 'single-leg-glute-bridge',
  'zancada-adelante-controlada': 'forward-lunge',
  'abduccion-cadera-maquina': 'hip-abduction-machine',
  'sentadilla-copa-mancuerna': 'goblet-squat',
  'hip-thrust-banco-barra-ligera': 'hip-thrust',
  'patada-gluteo-polea-baja': 'cable-kickback',
  'sentadilla-bulgara-mancuernas': 'bulgarian-split-squat',
  'sillon-pared-controlado': 'wall-sit',
  'prensa-piernas-sentado': 'leg-press',
  'extension-cuadriceps-maquina': 'leg-extension',
  'sentadilla-smith-controlada': 'smith-machine-squat',
  'sentadilla-hack-maquina': 'hack-squat',
  'sentadilla-cinturon-maquina': 'belt-squat',
  'curl-isquiotibiales-toalla': 'towel-hamstring-curl',
  'pasos-talones-puente': 'lying-hamstring-walkout',
  'curl-femoral-maquina-sentado': 'seated-leg-curl',
  'curl-femoral-maquina-tumbado': 'lying-leg-curl',
  'curl-femoral-pelota': 'stability-ball-hamstring-curl',
  'zancada-lateral-peso-corporal': 'lateral-lunge',
  'aduccion-cadera-maquina': 'hip-adduction-machine',
  'aduccion-polea-baja-de-pie': 'cable-standing-hip-adduction',
  'sentadilla-sumo-mancuerna': 'dumbbell-sumo-squat',
  'elevacion-talones-suelo-bilateral': 'calf-raise',
  'elevacion-talon-unilateral-apoyo': 'single-leg-calf-raise',
  'elevacion-gemelos-maquina-pie': 'standing-calf-raise',
  'elevacion-gemelos-maquina-sentado': 'seated-calf-raise',
  'gemelos-prensa-piernas': 'leg-press-calf-raise',
  'aperturas-pectoral-maquina': 'pec-deck',
  'elevacion-lateral-mancuernas-casa': 'lateral-raise',
  'press-arnold-mancuernas': 'arnold-press',
  'curl-spider-mancuernas': 'spider-curl',
  'extension-triceps-mancuerna-cabeza-casa': 'dumbbell-overhead-tricep-extension',
  'extension-triceps-mancuernas-banco': 'dumbbell-skull-crusher',
  'abdominal-bicicleta-controlado': 'bicycle-crunch',
  'crunch-disco-gimnasio': 'weighted-crunch',
  'plancha-lateral-descenso-cadera': 'side-plank-hip-dip',
  'pallof-polea-media-rodilla': 'half-kneeling-pallof-press',
  'peso-muerto-unilateral-mancuerna-casa': 'single-leg-romanian-deadlift',
  'buenos-dias-barra-ligera': 'good-morning',
  'elevacion-y-suelo': 'prone-y-raise',
  'encogimiento-trapecio-barra': 'shrug',
  'remo-polea-unilateral': 'single-arm-cable-row',
  'face-pull-banda-gimnasio': 'banded-face-pull',
  'frog-pump-suelo': 'frog-pump',
  'hip-thrust-mancuerna-banco': 'dumbbell-hip-thrust',
  'sentadilla-peso-corporal-casa': 'bodyweight-squat',
  'zancada-atras-smith': 'smith-machine-reverse-lunge',
  'peso-muerto-rumano-mancuernas-casa': 'dumbbell-romanian-deadlift',
  'peso-muerto-rumano-smith': 'smith-machine-romanian-deadlift',
  'sentadilla-cossack-casa': 'cossack-squat',
  'zancada-lateral-mancuerna-gimnasio': 'dumbbell-lateral-lunge',
  'gemelos-maquina-donkey': 'donkey-calf-raise'
};

const ILLUSTRATIONS: Readonly<Record<string, string>> = {
  'elevacion-puntas-pared': 'wall-tibialis-raise',
  'elevacion-tibial-pared-gimnasio': 'wall-tibialis-raise'
};

const EVERKINETIC_IMAGES: Readonly<Record<string, string>> = {
  'extension-triceps-polea-unilateral': 'single-arm-cable-triceps',
  'extension-triceps-maquina': 'machine-triceps-extension',
  'curl-predicador-mancuerna': 'dumbbell-preacher-curl',
  'curl-inverso-botellas': 'reverse-dumbbell-curl'
};

const GENERATED_IMAGES: Readonly<Record<string, string>> = {
  'curl-biceps-banda-pisada': 'band-biceps-curl',
  'press-pecho-banda': 'band-chest-press',
  'press-pecho-mancuernas-suelo': 'dumbbell-floor-press'
};

export function exerciseImage(slug: string): string | undefined {
  const image = IMAGES[slug];
  if (image) return `/exercise-images/${image}`;
  const illustration = ILLUSTRATIONS[slug];
  if (illustration) return `/exercise-illustrations/${illustration}`;
  const everkinetic = EVERKINETIC_IMAGES[slug];
  if (everkinetic) return `/exercise-everkinetic/${everkinetic}`;
  const generated = GENERATED_IMAGES[slug];
  return generated ? `/exercise-generated/${generated}` : undefined;
}

export function exerciseImageFrame(image: string, position: 1 | 3): string {
  const extension = image.startsWith('/exercise-illustrations/') ? 'webp'
    : image.startsWith('/exercise-generated/') ? 'png' : 'svg';
  return `${image}/frame-${position}.${extension}`;
}
