export interface Joint {
  x: number;
  y: number;
}

export interface SkeletonPose {
  head: Joint;       // relative to neck/shoulder
  shoulder: Joint;   // relative to hip
  lElbow: Joint;     // relative to shoulder
  lWrist: Joint;     // relative to lElbow
  rElbow: Joint;     // relative to shoulder
  rWrist: Joint;     // relative to rElbow
  lKnee: Joint;      // relative to hip
  lAnkle: Joint;     // relative to lKnee
  rKnee: Joint;      // relative to hip
  rAnkle: Joint;     // relative to rKnee
}

export interface Keyframe {
  time: number; // 0.0 to 1.0
  rootOffset: Joint; // (x, y) displacement of the hip from the starting base position
  pose: SkeletonPose;
  description: string;
  shortTitle: string;
  detailedTip: string;
}

export interface BallState {
  x: number;
  y: number;
  rotation: number;
  visible: boolean;
  scale: number;
}

export interface SoundType {
  whoosh: () => void;
  kick: () => void;
  net: () => void;
  cheer: () => void;
  landing: () => void;
}
