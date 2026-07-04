import { Keyframe } from '../types';

export const BICYCLE_KICK_KEYFRAMES: Keyframe[] = [
  {
    time: 0.0,
    rootOffset: { x: 0, y: 0 },
    pose: {
      head: { x: 3, y: -95 },
      shoulder: { x: 0, y: -60 },
      lElbow: { x: -15, y: -45 },
      lWrist: { x: -25, y: -25 },
      rElbow: { x: 12, y: -45 },
      rWrist: { x: 22, y: -25 },
      lKnee: { x: -12, y: 40 },
      lAnkle: { x: -12, y: 80 },
      rKnee: { x: 12, y: 40 },
      rAnkle: { x: 12, y: 80 },
    },
    shortTitle: "Ready",
    description: "Prepare the stance with your back to the goal.",
    detailedTip: "Keep your eyes locked on the incoming ball. Stand balanced on your toes to prepare for an explosive leap."
  },
  {
    time: 0.15,
    rootOffset: { x: 5, y: 15 },
    pose: {
      head: { x: 12, y: -65 },
      shoulder: { x: 5, y: -35 },
      lElbow: { x: -22, y: -20 },
      lWrist: { x: -35, y: -5 },
      rElbow: { x: -10, y: -20 },
      rWrist: { x: -20, y: -8 },
      lKnee: { x: -20, y: 40 },
      lAnkle: { x: -12, y: 65 },
      rKnee: { x: 16, y: 40 },
      rAnkle: { x: 10, y: 65 },
    },
    shortTitle: "Squat",
    description: "Lower your center of gravity to build power.",
    detailedTip: "Bend your knees and swing your arms backwards. This loads your muscles like a spring for maximum upward vertical thrust."
  },
  {
    time: 0.32,
    rootOffset: { x: -35, y: -80 },
    pose: {
      head: { x: -55, y: -100 },
      shoulder: { x: -38, y: -80 },
      lElbow: { x: -40, y: -125 },
      lWrist: { x: -25, y: -145 },
      rElbow: { x: -12, y: -110 },
      rWrist: { x: 8, y: -128 },
      lKnee: { x: 22, y: -50 },
      lAnkle: { x: 42, y: -30 },
      rKnee: { x: -12, y: 10 },
      rAnkle: { x: -22, y: 45 },
    },
    shortTitle: "Take-off",
    description: "Leap off your non-kicking leg and rotate backwards.",
    detailedTip: "Drive your non-kicking leg (left leg) high into the air. This generates rapid upward momentum and initiates the backward rotation of your torso."
  },
  {
    time: 0.45,
    rootOffset: { x: -75, y: -120 },
    pose: {
      head: { x: -95, y: -55 },
      shoulder: { x: -68, y: -65 },
      lElbow: { x: -80, y: -105 },
      lWrist: { x: -70, y: -125 },
      rElbow: { x: -50, y: -95 },
      rWrist: { x: -40, y: -115 },
      lKnee: { x: 10, y: -100 },
      lAnkle: { x: 15, y: -120 },
      rKnee: { x: 18, y: -45 },
      rAnkle: { x: 35, y: -30 },
    },
    shortTitle: "Inversion",
    description: "Get horizontal and wind up the kicking leg.",
    detailedTip: "Throw your head and shoulders backwards in mid-air. Pull your kicking leg (right leg) back to wind up, while bringing your left leg down."
  },
  {
    time: 0.52,
    rootOffset: { x: -95, y: -130 },
    pose: {
      head: { x: -85, y: -35 },
      shoulder: { x: -60, y: -55 },
      lElbow: { x: -80, y: -75 },
      lWrist: { x: -90, y: -90 },
      rElbow: { x: -40, y: -65 },
      rWrist: { x: -35, y: -80 },
      lKnee: { x: -28, y: -125 },
      lAnkle: { x: -42, y: -150 },
      rKnee: { x: 20, y: -120 },
      rAnkle: { x: 48, y: -148 },
    },
    shortTitle: "The Strike",
    description: "Scissor your legs and strike the ball overhead!",
    detailedTip: "Perform a rapid scissor motion in mid-air. Snap your right leg upwards with explosive speed while drawing your left leg down. Strike the ball at its highest point."
  },
  {
    time: 0.65,
    rootOffset: { x: -115, y: -80 },
    pose: {
      head: { x: -70, y: -12 },
      shoulder: { x: -50, y: -30 },
      lElbow: { x: -70, y: -50 },
      lWrist: { x: -80, y: -70 },
      rElbow: { x: -30, y: -40 },
      rWrist: { x: -25, y: -55 },
      lKnee: { x: -40, y: -90 },
      lAnkle: { x: -55, y: -110 },
      rKnee: { x: 12, y: -100 },
      rAnkle: { x: 25, y: -130 },
    },
    shortTitle: "Follow-through",
    description: "Complete the kick and prepare for landing.",
    detailedTip: "Let your leg complete its arc. Keep your core tight to control your rotation and extend your arms to prepare to cushion your landing."
  },
  {
    time: 0.78,
    rootOffset: { x: -135, y: 15 },
    pose: {
      head: { x: -80, y: 30 },
      shoulder: { x: -58, y: 40 },
      lElbow: { x: -75, y: 60 },
      lWrist: { x: -80, y: 75 },
      rElbow: { x: -45, y: 60 },
      rWrist: { x: -40, y: 75 },
      lKnee: { x: -8, y: 10 },
      lAnkle: { x: 12, y: -10 },
      rKnee: { x: 12, y: 10 },
      rAnkle: { x: 30, y: -10 },
    },
    shortTitle: "Landing",
    description: "Absorb the landing on your arms and back.",
    detailedTip: "Land on your hands/arms and the broad part of your upper back. Keep your chin tucked to your chest to prevent your head from whipping backward."
  },
  {
    time: 0.88,
    rootOffset: { x: -135, y: 10 },
    pose: {
      head: { x: -50, y: 25 },
      shoulder: { x: -35, y: 45 },
      lElbow: { x: -45, y: 65 },
      lWrist: { x: -50, y: 75 },
      rElbow: { x: -20, y: 65 },
      rWrist: { x: -15, y: 75 },
      lKnee: { x: 12, y: 45 },
      lAnkle: { x: 32, y: 55 },
      rKnee: { x: 18, y: 35 },
      rAnkle: { x: 38, y: 45 },
    },
    shortTitle: "Recover",
    description: "Watch the ball fly into the net.",
    detailedTip: "Prop yourself up on your elbows. Turn your head to check your shot and prepare to spring back up to your feet."
  },
  {
    time: 1.0,
    rootOffset: { x: -140, y: 0 },
    pose: {
      head: { x: 0, y: -95 },
      shoulder: { x: 0, y: -60 },
      lElbow: { x: -18, y: -85 },
      lWrist: { x: -18, y: -110 },
      rElbow: { x: 18, y: -85 },
      rWrist: { x: 18, y: -110 },
      lKnee: { x: -10, y: 40 },
      lAnkle: { x: -10, y: 80 },
      rKnee: { x: 10, y: 40 },
      rAnkle: { x: 10, y: 80 },
    },
    shortTitle: "Goal! 🎉",
    description: "Celebrate the stunning bicycle kick goal!",
    detailedTip: "Stand up proud and pump your fists in victory! A perfect bicycle kick combines speed, flexibility, perfect timing, and courage."
  }
];

export const CHIP_KICK_KEYFRAMES: Keyframe[] = [
  {
    time: 0.0,
    rootOffset: { x: 100, y: 0 },
    pose: {
      head: { x: 3, y: -95 },
      shoulder: { x: 0, y: -60 },
      lElbow: { x: -15, y: -45 },
      lWrist: { x: -25, y: -25 },
      rElbow: { x: 12, y: -45 },
      rWrist: { x: 22, y: -25 },
      lKnee: { x: -12, y: 40 },
      lAnkle: { x: -12, y: 80 },
      rKnee: { x: 12, y: 40 },
      rAnkle: { x: 12, y: 80 },
    },
    shortTitle: "Ready",
    description: "Set up the approach for a clever lofted chip.",
    detailedTip: "Stand with your eyes fixed on the keeper's position. Build momentum to surprise the goalie with a quick scoop."
  },
  {
    time: 0.15,
    rootOffset: { x: 60, y: -5 },
    pose: {
      head: { x: -12, y: -92 },
      shoulder: { x: -8, y: -58 },
      lElbow: { x: 10, y: -40 },
      lWrist: { x: 25, y: -30 },
      rElbow: { x: -25, y: -45 },
      rWrist: { x: -35, y: -30 },
      lKnee: { x: -25, y: 40 },
      lAnkle: { x: -35, y: 75 },
      rKnee: { x: 15, y: 35 },
      rAnkle: { x: 20, y: 65 },
    },
    shortTitle: "Approach",
    description: "Take quick accelerating strides toward the ball.",
    detailedTip: "Angle your run-up slightly. Keep your upper body relaxed to hide your intentions from the rushing goalkeeper."
  },
  {
    time: 0.32,
    rootOffset: { x: 20, y: 5 },
    pose: {
      head: { x: 8, y: -92 },
      shoulder: { x: 5, y: -58 },
      lElbow: { x: -25, y: -35 },
      lWrist: { x: -45, y: -25 },
      rElbow: { x: 25, y: -35 },
      rWrist: { x: 45, y: -25 },
      lKnee: { x: -15, y: 40 },
      lAnkle: { x: -15, y: 75 }, // planted firmly on the turf (absolute x = 555)
      rKnee: { x: 25, y: 25 },
      rAnkle: { x: 40, y: 45 },
    },
    shortTitle: "Plant Foot",
    description: "Secure your support leg beside the ball.",
    detailedTip: "Plant your support foot firmly to provide a solid pivot base. Draw your right leg back in a compact backswing."
  },
  {
    time: 0.45,
    rootOffset: { x: -15, y: 5 },
    pose: {
      head: { x: 22, y: -88 },
      shoulder: { x: 15, y: -56 },
      lElbow: { x: -28, y: -30 },
      lWrist: { x: -48, y: -15 },
      rElbow: { x: 22, y: -35 },
      rWrist: { x: 42, y: -20 },
      lKnee: { x: 10, y: 40 },
      lAnkle: { x: 20, y: 75 }, // locked in place at absolute x = 555
      rKnee: { x: -5, y: 35 },
      rAnkle: { x: -5, y: 70 },
    },
    shortTitle: "Wind-up",
    description: "Swing your kicking foot under the bottom of the ball.",
    detailedTip: "Keep your ankle locked and prepare to jab your toes under the ball. Lean back slightly to maximize loft."
  },
  {
    time: 0.52,
    rootOffset: { x: -50, y: 10 },
    pose: {
      head: { x: 35, y: -82 }, // Leaning back beautifully
      shoulder: { x: 25, y: -52 },
      lElbow: { x: -35, y: -25 },
      lWrist: { x: -55, y: -10 },
      rElbow: { x: 30, y: -30 },
      rWrist: { x: 50, y: -15 },
      lKnee: { x: 30, y: 35 },
      lAnkle: { x: 55, y: 70 }, // locked in place at absolute x = 555
      rKnee: { x: -15, y: 25 },
      rAnkle: { x: -10, y: 10 }, // exact ball contact scoop!
    },
    shortTitle: "The Scoop",
    description: "Delicately chip the ball over the diving keeper!",
    detailedTip: "Slice sharply under the ball without a full follow-through. This generates backspin, lifting the ball high and fast."
  },
  {
    time: 0.65,
    rootOffset: { x: -65, y: 5 },
    pose: {
      head: { x: 28, y: -88 },
      shoulder: { x: 20, y: -56 },
      lElbow: { x: -25, y: -30 },
      lWrist: { x: -40, y: -15 },
      rElbow: { x: 20, y: -35 },
      rWrist: { x: 35, y: -20 },
      lKnee: { x: 35, y: 40 },
      lAnkle: { x: 70, y: 75 }, // locked in place at absolute x = 555
      rKnee: { x: -25, y: 15 },
      rAnkle: { x: -35, y: 10 }, // held low and cheekily frozen
    },
    shortTitle: "Follow-through",
    description: "Hold your posture and watch the chip sail.",
    detailedTip: "Keep your weight back. A short, controlled follow-through ensures the ball climbs immediately to clear the goalie."
  },
  {
    time: 0.78,
    rootOffset: { x: -80, y: 0 },
    pose: {
      head: { x: 2, y: -94 },
      shoulder: { x: 0, y: -60 },
      lElbow: { x: -25, y: -42 },
      lWrist: { x: -35, y: -25 },
      rElbow: { x: 20, y: -45 },
      rWrist: { x: 30, y: -28 },
      lKnee: { x: 20, y: 40 },
      lAnkle: { x: 30, y: 75 },
      rKnee: { x: -10, y: 40 },
      rAnkle: { x: -10, y: 80 }, // stepped down to regain stance
    },
    shortTitle: "Balance",
    description: "Recover your footing on the grass smoothly.",
    detailedTip: "Absorb the momentum with your standing leg and step forward to regain full running posture."
  },
  {
    time: 0.88,
    rootOffset: { x: -95, y: 0 },
    pose: {
      head: { x: 10, y: -92 }, // looking up high at the looping ball!
      shoulder: { x: -2, y: -58 },
      lElbow: { x: -20, y: -65 },
      lWrist: { x: -30, y: -85 },
      rElbow: { x: 20, y: -65 },
      rWrist: { x: 30, y: -85 },
      lKnee: { x: 12, y: 40 },
      lAnkle: { x: 12, y: 80 },
      rKnee: { x: -12, y: 40 },
      rAnkle: { x: -12, y: 80 },
    },
    shortTitle: "Watch the Arc",
    description: "Behold as the ball drops behind the goalkeeper.",
    detailedTip: "Savor the elegant trajectory as the ball dips perfectly under the crossbar, leaving the keeper stranded."
  },
  {
    time: 1.0,
    rootOffset: { x: -110, y: 0 },
    pose: {
      head: { x: 0, y: -95 },
      shoulder: { x: 0, y: -60 },
      lElbow: { x: -20, y: -90 },
      lWrist: { x: -25, y: -120 }, // proud fists raised!
      rElbow: { x: 20, y: -90 },
      rWrist: { x: 25, y: -120 }, // proud fists raised!
      lKnee: { x: -10, y: 40 },
      lAnkle: { x: -10, y: 80 },
      rKnee: { x: 10, y: 40 },
      rAnkle: { x: 10, y: 80 },
    },
    shortTitle: "Pure Class! 🌟",
    description: "An incredibly cheeky chip goal over the keeper!",
    detailedTip: "Pump your arms and celebrate the sheer confidence! A perfect chip showcases world-class precision and vision."
  }
];

export const HEADER_KEYFRAMES: Keyframe[] = [
  {
    time: 0.0,
    rootOffset: { x: 80, y: 0 },
    pose: {
      head: { x: 5, y: -95 },
      shoulder: { x: 0, y: -60 },
      lElbow: { x: -15, y: -45 },
      lWrist: { x: -25, y: -25 },
      rElbow: { x: 15, y: -45 },
      rWrist: { x: 25, y: -25 },
      lKnee: { x: -12, y: 40 },
      lAnkle: { x: -12, y: 80 },
      rKnee: { x: 12, y: 40 },
      rAnkle: { x: 12, y: 80 },
    },
    shortTitle: "Ready",
    description: "Track the looping cross as it floats in.",
    detailedTip: "Keep your head up and prepare to launch your entire body horizontally to meet the ball head-first."
  },
  {
    time: 0.15,
    rootOffset: { x: 50, y: 15 },
    pose: {
      head: { x: -10, y: -75 },
      shoulder: { x: -15, y: -45 },
      lElbow: { x: 5, y: -35 },
      lWrist: { x: 20, y: -20 },
      rElbow: { x: 15, y: -35 },
      rWrist: { x: 30, y: -20 },
      lKnee: { x: 0, y: 35 },
      lAnkle: { x: 18, y: 65 }, // grounded
      rKnee: { x: 20, y: 35 },
      rAnkle: { x: 42, y: 65 }, // grounded
    },
    shortTitle: "Crouch",
    description: "Compress your posture to load up for the leap.",
    detailedTip: "Bend your legs deeply and throw your torso forward. You need an explosive horizontal launch to meet this cross."
  },
  {
    time: 0.32,
    rootOffset: { x: -10, y: -20 },
    pose: {
      head: { x: -75, y: -35 },
      shoulder: { x: -45, y: -25 }, // full athletic torso length
      lElbow: { x: -65, y: -45 },
      lWrist: { x: -85, y: -55 },
      rElbow: { x: -55, y: -15 },
      rWrist: { x: -75, y: -10 },
      lKnee: { x: 25, y: 15 },
      lAnkle: { x: 45, y: 30 },
      rKnee: { x: 15, y: 20 },
      rAnkle: { x: 30, y: 40 },
    },
    shortTitle: "Take-off",
    description: "Spring forward horizontally into the air.",
    detailedTip: "Push off powerfully with your trailing leg. Drive your arms forward to propel your torso into a flying, flat dive."
  },
  {
    time: 0.45,
    rootOffset: { x: -60, y: -50 },
    pose: {
      head: { x: -80, y: -15 },
      shoulder: { x: -50, y: -5 }, // full aerodynamic torso
      lElbow: { x: -65, y: 15 },
      lWrist: { x: -80, y: 30 },
      rElbow: { x: -40, y: -30 },
      rWrist: { x: -55, y: -45 },
      lKnee: { x: 35, y: 10 },
      lAnkle: { x: 70, y: 15 },
      rKnee: { x: 30, y: -5 },
      rAnkle: { x: 65, y: -10 },
    },
    shortTitle: "The Fly",
    description: "Fly completely horizontal, tracking the target.",
    detailedTip: "Keep your neck muscles tensed and eyes locked on the ball. Arch your back to prepare for a whip-like head snap."
  },
  {
    time: 0.52,
    rootOffset: { x: -100, y: -60 },
    pose: {
      head: { x: -80, y: -5 }, // Forehead strikes the ball, avoiding any backward neck snap
      shoulder: { x: -50, y: -10 }, // Torso aligned, leaning down naturally
      lElbow: { x: -40, y: 15 },
      lWrist: { x: -55, y: 30 },
      rElbow: { x: -35, y: -25 },
      rWrist: { x: -50, y: -40 },
      lKnee: { x: 35, y: 10 },
      lAnkle: { x: 70, y: 15 },
      rKnee: { x: 30, y: -5 },
      rAnkle: { x: 65, y: -10 },
    },
    shortTitle: "The Header",
    description: "Whip your head and strike the ball into the corner!",
    detailedTip: "Snap your head forward with force! Use your core to drive the ball down and away from the keeper's reach."
  },
  {
    time: 0.65,
    rootOffset: { x: -125, y: -15 },
    pose: {
      head: { x: -65, y: 40 },
      shoulder: { x: -40, y: 25 }, // solid torso length angling down to land
      lElbow: { x: -60, y: 55 },
      lWrist: { x: -75, y: 80 }, // hands reaching ground first to protect body
      rElbow: { x: -45, y: 50 },
      rWrist: { x: -55, y: 75 },
      lKnee: { x: 35, y: -15 },
      lAnkle: { x: 65, y: -30 },
      rKnee: { x: 30, y: -5 },
      rAnkle: { x: 60, y: -15 },
    },
    shortTitle: "The Descent",
    description: "Extend your hands to absorb the landing.",
    detailedTip: "Prepare to land. Extend your arms forward and down to safely distribute the impact across your upper body."
  },
  {
    time: 0.78,
    rootOffset: { x: -135, y: 65 },
    pose: {
      head: { x: -70, y: -5 }, // head raised up on turf
      shoulder: { x: -45, y: 5 }, // STABLE non-collapsed torso length on ground (45px length)
      lElbow: { x: -70, y: 15 },
      lWrist: { x: -90, y: 15 }, // sliding hands flat on turf
      rElbow: { x: -55, y: 15 },
      rWrist: { x: -75, y: 15 }, // sliding hands flat on turf
      lKnee: { x: 35, y: 10 },
      lAnkle: { x: 70, y: 15 }, // trailing flat
      rKnee: { x: 30, y: 12 },
      rAnkle: { x: 65, y: 15 }, // trailing flat
    },
    shortTitle: "Turf Slide",
    description: "Slide elegantly on your belly across the wet turf.",
    detailedTip: "Keep your chest close to the floor and let your momentum slide you safely across the grass like a superhero."
  },
  {
    time: 0.88,
    rootOffset: { x: -135, y: 55 },
    pose: {
      head: { x: -50, y: -40 }, // lifted head looking at the goal
      shoulder: { x: -35, y: -15 }, // solid propped torso length
      lElbow: { x: -45, y: 15 },
      lWrist: { x: -60, y: 25 }, // elbows on ground
      rElbow: { x: -25, y: 15 },
      rWrist: { x: -40, y: 25 }, // elbows on ground
      lKnee: { x: 35, y: 15 },
      lAnkle: { x: 65, y: 25 },
      rKnee: { x: 25, y: 20 },
      rAnkle: { x: 55, y: 25 },
    },
    shortTitle: "Look up",
    description: "Lift your head and watch the net bulge.",
    detailedTip: "Prop yourself up on your chest. Turn your gaze toward the goal to witness the spectacular impact in the net!"
  },
  {
    time: 1.0,
    rootOffset: { x: -140, y: 50 },
    pose: {
      head: { x: -35, y: -55 },
      shoulder: { x: -25, y: -25 }, // robust torso length in celebration pose
      lElbow: { x: -40, y: -60 },
      lWrist: { x: -50, y: -85 }, // raised celebration fist
      rElbow: { x: -10, y: -60 },
      rWrist: { x: -20, y: -85 }, // raised celebration fist
      lKnee: { x: 30, y: 20 },
      lAnkle: { x: 55, y: 30 },
      rKnee: { x: 20, y: 25 },
      rAnkle: { x: 45, y: 30 },
    },
    shortTitle: "Sensational! 🦅",
    description: "A brave diving header flying straight into the corner!",
    detailedTip: "Pump both fists from the turf! Horizontally diving head strikes show incredible athletic courage and elite focus."
  }
];

export const NORMAL_KICK_KEYFRAMES: Keyframe[] = [
  {
    time: 0.0,
    rootOffset: { x: 90, y: 0 },
    pose: {
      head: { x: 5, y: -95 },
      shoulder: { x: 0, y: -60 },
      lElbow: { x: -15, y: -45 },
      lWrist: { x: -25, y: -25 },
      rElbow: { x: 15, y: -45 },
      rWrist: { x: 25, y: -25 },
      lKnee: { x: -12, y: 40 },
      lAnkle: { x: -12, y: 80 },
      rKnee: { x: 12, y: 40 },
      rAnkle: { x: 12, y: 80 },
    },
    shortTitle: "Ready",
    description: "Align your posture for a blistering power volley.",
    detailedTip: "Focus your energy on your shooting foot. Measure the ball's incoming speed to time a perfect laces strike."
  },
  {
    time: 0.15,
    rootOffset: { x: 50, y: -10 },
    pose: {
      head: { x: -12, y: -92 },
      shoulder: { x: -8, y: -58 },
      lElbow: { x: 10, y: -40 },
      lWrist: { x: 25, y: -30 },
      rElbow: { x: -25, y: -45 },
      rWrist: { x: -35, y: -30 },
      lKnee: { x: -25, y: 40 },
      lAnkle: { x: -35, y: 75 },
      rKnee: { x: 15, y: 35 },
      rAnkle: { x: 20, y: 65 },
    },
    shortTitle: "Approach",
    description: "Stride rapidly to get in front of the cross.",
    detailedTip: "Keep your eye fixed on the ball's flight path. Tilt your torso slightly to accommodate a powerful leg swing."
  },
  {
    time: 0.32,
    rootOffset: { x: 10, y: 0 },
    pose: {
      head: { x: 5, y: -90 }, // starts leaning back smoothly to load power
      shoulder: { x: 0, y: -58 },
      lElbow: { x: -35, y: -40 },
      lWrist: { x: -55, y: -30 },
      rElbow: { x: 15, y: -35 },
      rWrist: { x: 30, y: -20 },
      lKnee: { x: -10, y: 40 },
      lAnkle: { x: -10, y: 80 }, // support foot planted firmly on turf
      rKnee: { x: 25, y: 15 },
      rAnkle: { x: 45, y: -10 }, // right kicking leg wound high back
    },
    shortTitle: "Backswing",
    description: "Raise your right kicking leg high behind you.",
    detailedTip: "Draw your right thigh far back while bending the knee. Extend your left arm forward to stabilize your core balance."
  },
  {
    time: 0.45,
    rootOffset: { x: -25, y: -25 },
    pose: {
      head: { x: 18, y: -84 }, // natural lean back continuation
      shoulder: { x: 12, y: -54 },
      lElbow: { x: -25, y: -35 },
      lWrist: { x: -45, y: -25 },
      rElbow: { x: 25, y: -35 },
      rWrist: { x: 45, y: -25 },
      lKnee: { x: 0, y: 40 },
      lAnkle: { x: 5, y: 75 }, // support foot leaped off ground
      rKnee: { x: -15, y: 15 },
      rAnkle: { x: -10, y: 40 }, // right knee snapping forward
    },
    shortTitle: "Snap",
    description: "Unleash your kicking leg toward the contact zone.",
    detailedTip: "Snap your knee forward aggressively. Keep your hips facing the target to direct all force straight ahead."
  },
  {
    time: 0.52,
    rootOffset: { x: -60, y: -35 }, // leaped off ground for jumping volley
    pose: {
      head: { x: 30, y: -76 }, // beautiful backward athletic lean
      shoulder: { x: 20, y: -48 },
      lElbow: { x: -35, y: -30 },
      lWrist: { x: -55, y: -15 },
      rElbow: { x: 30, y: -35 },
      rWrist: { x: 50, y: -20 },
      lKnee: { x: 10, y: 35 },
      lAnkle: { x: 15, y: 65 }, // floating left leg
      rKnee: { x: -15, y: -10 },
      rAnkle: { x: 0, y: -25 }, // EXACT ballistic strike at (490, 240)
    },
    shortTitle: "The Volley",
    description: "Smash a screaming half-volley past the keeper!",
    detailedTip: "Strike the ball with your laces. Keep your knee over the ball to prevent the shot from sailing too high."
  },
  {
    time: 0.65,
    rootOffset: { x: -75, y: -25 },
    pose: {
      head: { x: 30, y: -80 },
      shoulder: { x: 20, y: -52 },
      lElbow: { x: -30, y: -35 },
      lWrist: { x: -50, y: -20 },
      rElbow: { x: 25, y: -35 },
      rWrist: { x: 40, y: -20 },
      lKnee: { x: 15, y: 35 },
      lAnkle: { x: 20, y: 65 },
      rKnee: { x: -20, y: -35 },
      rAnkle: { x: -10, y: -70 }, // high beautiful follow-through in mid-air
    },
    shortTitle: "Follow-through",
    description: "Let your kicking foot carry high into the air.",
    detailedTip: "Allow your leg to complete its full natural swing arc. Keep your core tight to absorb the high rotational power."
  },
  {
    time: 0.78,
    rootOffset: { x: -85, y: 5 },
    pose: {
      head: { x: 4, y: -92 },
      shoulder: { x: 0, y: -58 },
      lElbow: { x: -25, y: -38 },
      lWrist: { x: -32, y: -20 },
      rElbow: { x: 18, y: -45 },
      rWrist: { x: 25, y: -28 },
      lKnee: { x: -10, y: 40 },
      lAnkle: { x: -10, y: 75 }, // landed safely on turf
      rKnee: { x: 10, y: 35 },
      rAnkle: { x: 15, y: 70 },
    },
    shortTitle: "Recover",
    description: "Step down and track the ball's supersonic flight.",
    detailedTip: "Step back down firmly onto your kicking leg and watch the ball rocket into the top corner."
  },
  {
    time: 0.88,
    rootOffset: { x: -95, y: 0 },
    pose: {
      head: { x: -5, y: -95 },
      shoulder: { x: -2, y: -60 },
      lElbow: { x: -20, y: -65 },
      lWrist: { x: -30, y: -90 },
      rElbow: { x: 20, y: -65 },
      rWrist: { x: 30, y: -90 },
      lKnee: { x: -10, y: 40 },
      lAnkle: { x: -10, y: 80 },
      rKnee: { x: 10, y: 40 },
      rAnkle: { x: 10, y: 80 },
    },
    shortTitle: "Rocket!",
    description: "Behold the net bulging from raw projectile force.",
    detailedTip: "A perfectly timed volley flies like a cannonball, giving the diving goalkeeper absolute zero chance of a save."
  },
  {
    time: 1.0,
    rootOffset: { x: -110, y: 0 },
    pose: {
      head: { x: 0, y: -95 },
      shoulder: { x: 0, y: -60 },
      lElbow: { x: -20, y: -90 },
      lWrist: { x: -25, y: -120 }, // ecstatic hands in the air!
      rElbow: { x: 20, y: -90 },
      rWrist: { x: 25, y: -120 }, // ecstatic hands in the air!
      lKnee: { x: -10, y: 40 },
      lAnkle: { x: -10, y: 80 },
      rKnee: { x: 10, y: 40 },
      rAnkle: { x: 10, y: 80 },
    },
    shortTitle: "Absolute Screamer! 🚀",
    description: "A gorgeous, lightning-fast volley blasted into the top shelf!",
    detailedTip: "Raise your hands and let the crowd roar! Volley goals combine perfect timing and supreme mechanical excellence."
  }
];

export const SCORPION_KEYFRAMES: Keyframe[] = [
  {
    time: 0.0,
    rootOffset: { x: 80, y: 0 },
    pose: {
      head: { x: -5, y: -95 },
      shoulder: { x: 0, y: -60 },
      lElbow: { x: -15, y: -45 },
      lWrist: { x: -25, y: -25 },
      rElbow: { x: 15, y: -45 },
      rWrist: { x: 25, y: -25 },
      lKnee: { x: -12, y: 40 },
      lAnkle: { x: -12, y: 80 },
      rKnee: { x: 12, y: 40 },
      rAnkle: { x: 12, y: 80 },
    },
    shortTitle: "Ready",
    description: "Prepare to attack the over-hit cross.",
    detailedTip: "Track the ball's flight. When it floats behind you, prepare to throw your entire body forward in a spectacular diving arc."
  },
  {
    time: 0.15,
    rootOffset: { x: 50, y: 15 },
    pose: {
      head: { x: -10, y: -75 },
      shoulder: { x: -15, y: -45 },
      lElbow: { x: 5, y: -35 },
      lWrist: { x: 20, y: -20 },
      rElbow: { x: 15, y: -35 },
      rWrist: { x: 30, y: -20 },
      lKnee: { x: 0, y: 35 },
      lAnkle: { x: 18, y: 65 },
      rKnee: { x: 20, y: 35 },
      rAnkle: { x: 42, y: 65 },
    },
    shortTitle: "Crouch",
    description: "Lower yourself to spring forward flat.",
    detailedTip: "Compress your stance. You will launch yourself forward, parallel to the ground, head-first."
  },
  {
    time: 0.32,
    rootOffset: { x: -10, y: -20 },
    pose: {
      head: { x: -75, y: -35 },
      shoulder: { x: -45, y: -25 },
      lElbow: { x: -65, y: -45 },
      lWrist: { x: -85, y: -55 },
      rElbow: { x: -55, y: -15 },
      rWrist: { x: -75, y: -10 },
      lKnee: { x: 25, y: -15 },
      lAnkle: { x: 45, y: -30 },
      rKnee: { x: 15, y: -20 },
      rAnkle: { x: 30, y: -40 },
    },
    shortTitle: "The Leap",
    description: "Launch horizontally into a flying dive.",
    detailedTip: "Leap forward flat. Your chest faces the turf while your heels load up by bending backwards."
  },
  {
    time: 0.45,
    rootOffset: { x: -55, y: -35 },
    pose: {
      head: { x: -80, y: -15 },
      shoulder: { x: -50, y: -5 },
      lElbow: { x: -65, y: 15 },
      lWrist: { x: -80, y: 30 },
      rElbow: { x: -40, y: -30 },
      rWrist: { x: -55, y: -45 },
      lKnee: { x: 25, y: -45 },
      lAnkle: { x: 10, y: -70 },
      rKnee: { x: 20, y: -50 },
      rAnkle: { x: 5, y: -75 },
    },
    shortTitle: "The Arch",
    description: "Arch your back deeply in mid-air.",
    detailedTip: "Flex your spine and bend your knees sharply behind you, bringing your heels up over your hips."
  },
  {
    time: 0.52,
    rootOffset: { x: -90, y: -40 },
    pose: {
      head: { x: -75, y: -10 },
      shoulder: { x: -45, y: 0 },
      lElbow: { x: -55, y: 20 },
      lWrist: { x: -70, y: 35 },
      rElbow: { x: -35, y: -20 },
      rWrist: { x: -45, y: -35 },
      lKnee: { x: 15, y: -55 },
      lAnkle: { x: -10, y: -75 },
      rKnee: { x: -5, y: -50 },
      rAnkle: { x: -40, y: -80 }, // right heel strikes the ball perfectly!
    },
    shortTitle: "The Sting! 🦂",
    description: "Flick your right heel overhead to strike the ball!",
    detailedTip: "Flick your heel forward with lightning speed, snapping the ball over your head and into the net."
  },
  {
    time: 0.65,
    rootOffset: { x: -120, y: -10 },
    pose: {
      head: { x: -65, y: 35 },
      shoulder: { x: -40, y: 20 },
      lElbow: { x: -60, y: 50 },
      lWrist: { x: -75, y: 75 },
      rElbow: { x: -45, y: 45 },
      rWrist: { x: -55, y: 70 },
      lKnee: { x: 25, y: -15 },
      lAnkle: { x: 45, y: -30 },
      rKnee: { x: 20, y: -5 },
      rAnkle: { x: 35, y: -15 },
    },
    shortTitle: "Descent",
    description: "Deploy hands to cushion your landing.",
    detailedTip: "Reach down with both hands to safely land on the grass, absorbing the impact smoothly."
  },
  {
    time: 0.78,
    rootOffset: { x: -130, y: 60 },
    pose: {
      head: { x: -65, y: -10 },
      shoulder: { x: -38, y: 15 },
      lElbow: { x: -50, y: 30 },
      lWrist: { x: -60, y: 40 },
      rElbow: { x: -42, y: 30 },
      rWrist: { x: -52, y: 40 },
      lKnee: { x: 25, y: 15 },
      lAnkle: { x: 45, y: 30 },
      rKnee: { x: 20, y: 20 },
      rAnkle: { x: 35, y: 35 },
    },
    shortTitle: "Landed",
    description: "Slide safely along the turf.",
    detailedTip: "Slide on your chest, letting your momentum carry you forward. Lift your head to celebrate."
  },
  {
    time: 0.88,
    rootOffset: { x: -135, y: 45 },
    pose: {
      head: { x: -45, y: -45 },
      shoulder: { x: -30, y: -15 },
      lElbow: { x: -45, y: 10 },
      lWrist: { x: -50, y: 35 },
      rElbow: { x: -15, y: 10 },
      rWrist: { x: -10, y: 35 },
      lKnee: { x: 25, y: 25 },
      lAnkle: { x: 30, y: 50 },
      rKnee: { x: 10, y: 25 },
      rAnkle: { x: -5, y: 50 },
    },
    shortTitle: "Celebrate",
    description: "Pose on your knees in sheer ecstasy.",
    detailedTip: "Look up at the roaring fans. You have just scored one of the most spectacular goals in football history!"
  },
  {
    time: 1.0,
    rootOffset: { x: -135, y: 45 },
    pose: {
      head: { x: -45, y: -50 },
      shoulder: { x: -30, y: -20 },
      lElbow: { x: -50, y: -50 },
      lWrist: { x: -65, y: -75 }, // arms raised high
      rElbow: { x: -10, y: -50 },
      rWrist: { x: 5, y: -75 }, // arms raised high
      lKnee: { x: 25, y: 25 },
      lAnkle: { x: 30, y: 50 },
      rKnee: { x: 10, y: 25 },
      rAnkle: { x: -5, y: 50 },
    },
    shortTitle: "Legendary! 👑",
    description: "A legendary scorpion kick that will go down in folklore!",
    detailedTip: "Raise both arms and soak in the applause of the entire stadium. Absolute genius!"
  }
];

export const RABONA_KEYFRAMES: Keyframe[] = [
  {
    time: 0.0,
    rootOffset: { x: 50, y: 0 },
    pose: {
      head: { x: 5, y: -95 },
      shoulder: { x: 0, y: -60 },
      lElbow: { x: -15, y: -45 },
      lWrist: { x: -25, y: -25 },
      rElbow: { x: 15, y: -45 },
      rWrist: { x: 25, y: -25 },
      lKnee: { x: -12, y: 40 },
      lAnkle: { x: -12, y: 80 },
      rKnee: { x: 12, y: 40 },
      rAnkle: { x: 12, y: 80 },
    },
    shortTitle: "Ready",
    description: "Align your stance for a show-stopping Rabona.",
    detailedTip: "Track the waist-high cross. Prepare to lock your support foot and swing your kicking foot behind your body."
  },
  {
    time: 0.15,
    rootOffset: { x: 30, y: 10 },
    pose: {
      head: { x: 10, y: -90 },
      shoulder: { x: 5, y: -55 },
      lElbow: { x: -20, y: -30 },
      lWrist: { x: -35, y: -20 },
      rElbow: { x: 20, y: -35 },
      rWrist: { x: 35, y: -25 },
      lKnee: { x: -15, y: 35 },
      lAnkle: { x: -20, y: 70 },
      rKnee: { x: 15, y: 35 },
      rAnkle: { x: 25, y: 70 },
    },
    shortTitle: "Approach",
    description: "Step dynamically toward the ball's path.",
    detailedTip: "Make a deliberate step with your left foot. Tilt your upper body back slightly to establish your shooting balance."
  },
  {
    time: 0.32,
    rootOffset: { x: 5, y: 15 },
    pose: {
      head: { x: 18, y: -88 },
      shoulder: { x: 12, y: -54 },
      lElbow: { x: -28, y: -25 },
      lWrist: { x: -48, y: -10 },
      rElbow: { x: 25, y: -35 },
      rWrist: { x: 45, y: -20 },
      lKnee: { x: 15, y: 35 },
      lAnkle: { x: 25, y: 65 }, // plant foot
      rKnee: { x: -10, y: 25 },
      rAnkle: { x: -5, y: 45 },
    },
    shortTitle: "Plant Support",
    description: "Plant your support foot firmly ahead of the ball.",
    detailedTip: "Lock your left ankle beside the ball's expected line. Prepare to swing your right leg completely behind the left."
  },
  {
    time: 0.45,
    rootOffset: { x: -10, y: 20 },
    pose: {
      head: { x: 25, y: -84 },
      shoulder: { x: 15, y: -52 },
      lElbow: { x: -32, y: -20 },
      lWrist: { x: -52, y: -5 },
      rElbow: { x: 28, y: -30 },
      rWrist: { x: 48, y: -12 },
      lKnee: { x: 20, y: 35 },
      lAnkle: { x: 30, y: 60 }, // plant foot grounded
      rKnee: { x: -5, y: 15 },
      rAnkle: { x: -12, y: 10 }, // right ankle crossed behind left thigh
    },
    shortTitle: "Cross Leg",
    description: "Wrap your kicking leg behind your standing leg.",
    detailedTip: "Bring your right leg around the back of your left knee. Keep your torso balanced with your arms flared out wide."
  },
  {
    time: 0.52,
    rootOffset: { x: -20, y: 20 },
    pose: {
      head: { x: 28, y: -80 },
      shoulder: { x: 18, y: -48 },
      lElbow: { x: -35, y: -15 },
      lWrist: { x: -55, y: 0 },
      rElbow: { x: 30, y: -25 },
      rWrist: { x: 50, y: -5 },
      lKnee: { x: 25, y: 35 },
      lAnkle: { x: 35, y: 60 }, // support foot planted
      rKnee: { x: -15, y: 15 },
      rAnkle: { x: 0, y: 0 }, // Right ankle strikes ball on the cross-through!
    },
    shortTitle: "Rabona Strike! 🌟",
    description: "Strike the ball with your crossed-over foot!",
    detailedTip: "With your legs crossed, execute a crisp snapping strike with your right instep. Instantly transfer all force to the ball."
  },
  {
    time: 0.65,
    rootOffset: { x: -35, y: 15 },
    pose: {
      head: { x: 20, y: -84 },
      shoulder: { x: 12, y: -52 },
      lElbow: { x: -30, y: -20 },
      lWrist: { x: -50, y: -5 },
      rElbow: { x: 25, y: -30 },
      rWrist: { x: 42, y: -12 },
      lKnee: { x: 15, y: 35 },
      lAnkle: { x: 20, y: 65 },
      rKnee: { x: -25, y: 5 },
      rAnkle: { x: -35, y: -15 }, // high crossed follow-through!
    },
    shortTitle: "Follow-through",
    description: "Complete the crossed-leg wrap swing.",
    detailedTip: "Let your right foot continue its forward swing wrap. Hold your posture for maximum aesthetic points."
  },
  {
    time: 0.78,
    rootOffset: { x: -45, y: 5 },
    pose: {
      head: { x: 10, y: -90 },
      shoulder: { x: 5, y: -58 },
      lElbow: { x: -25, y: -35 },
      lWrist: { x: -38, y: -20 },
      rElbow: { x: 18, y: -40 },
      rWrist: { x: 28, y: -22 },
      lKnee: { x: -5, y: 40 },
      lAnkle: { x: -10, y: 75 },
      rKnee: { x: 12, y: 35 },
      rAnkle: { x: 18, y: 70 },
    },
    shortTitle: "Uncross",
    description: "Cleanly unwrap your legs to recover.",
    detailedTip: "Bring your right leg back to the right side of your body. Step down naturally to regain your footing."
  },
  {
    time: 0.88,
    rootOffset: { x: -55, y: 0 },
    pose: {
      head: { x: 0, y: -95 },
      shoulder: { x: 0, y: -60 },
      lElbow: { x: -20, y: -60 },
      lWrist: { x: -28, y: -85 },
      rElbow: { x: 20, y: -60 },
      rWrist: { x: 28, y: -85 },
      lKnee: { x: -10, y: 40 },
      lAnkle: { x: -10, y: 80 },
      rKnee: { x: 10, y: 40 },
      rAnkle: { x: 10, y: 80 },
    },
    shortTitle: "The Curler",
    description: "Watch the curl of the Rabona strike.",
    detailedTip: "Enjoy the curve as the ball leaves the keeper completely frozen, spinning elegantly into the side-netting."
  },
  {
    time: 1.0,
    rootOffset: { x: -70, y: 0 },
    pose: {
      head: { x: -5, y: -95 },
      shoulder: { x: -2, y: -60 },
      lElbow: { x: -22, y: -90 },
      lWrist: { x: -15, y: -120 }, // proud pointing celebration!
      rElbow: { x: 22, y: -90 },
      rWrist: { x: 30, y: -120 },
      lKnee: { x: -10, y: 40 },
      lAnkle: { x: -10, y: 80 },
      rKnee: { x: 10, y: 40 },
      rAnkle: { x: 10, y: 80 },
    },
    shortTitle: "Pure Flaunt! ✨",
    description: "An incredibly stylish Rabona curled into the top bin!",
    detailedTip: "Raise your finger and salute the fans! Rabona goals are the ultimate demonstration of skill and swagger."
  }
];

export const MOVE_KEYFRAMES: Record<string, Keyframe[]> = {
  bicycle: BICYCLE_KICK_KEYFRAMES,
  chip: CHIP_KICK_KEYFRAMES,
  header: HEADER_KEYFRAMES,
  volley: NORMAL_KICK_KEYFRAMES,
  scorpion: SCORPION_KEYFRAMES,
  rabona: RABONA_KEYFRAMES
};

export const KEYFRAMES = BICYCLE_KICK_KEYFRAMES; // Keep for legacy imports compatibility
