/** STICKMAN RISING — THE SHADOW SET (generated; do not hand-edit).
 *
 * A 1:1 transcription of the three uploaded Shadow Ronin animator workbenches
 * (upload/animation hand.txt · animation leg.txt · movement.txt) into this
 * engine's clip format — matched with scripts/match-shadow.ts. Every authored
 * frame/keyframe is solved by the reference's own solvePose3D rig and
 * retargeted through the house's two-bone laws; see the converter header for
 * the channel map and documented adaptations.
 *
 * Coverage: 28 punches · 13 kicks · 22 locomotion moves.
 * The locomotion swap set (idle/run/backpedal/jump/jumpLeap/airJump/land/brake)
 * carries the HOUSE clip names so the player, gait planner, equipment
 * variants and crossfades pick them up transparently.
 *
 * Conversion report (auto-generated):
 *  punch_01_combo_jab → shJab: 3 frames, 0.16s, window 0.02–0.13
 *   punch_02_combo_cross → shCross: 3 frames, 0.175s, window 0.02–0.135
 *   punch_03_combo_fg_hook → shHook: 4 frames, 0.24s, window 0.06–0.19
 *   punch_04_combo_liver_blow → shLiver: 4 frames, 0.26s, window 0.07–0.2
 *   punch_05_combo_deathfist → shDeathfist: 5 frames, 0.37s, window 0.08–0.21
 *   punch_06_skill_low_hammer → shLowHammer: 4 frames, 0.255s, window 0.02–0.145
 *   punch_07_skill_ewgf_upper → shEwgf: 4 frames, 0.265s, window 0.06–0.19
 *   punch_08_skill_chain_rush → shChainRush: 6 frames, 0.345s, window 0.02–0.285
 *   punch_09_skill_slip_dual → shSlipDual: 5 frames, 0.315s, window 0.07–0.2
 *   punch_10_skill_spin_backfist → shSpinBackfist: 5 frames, 0.355s, window 0.08–0.27
 *   punch_11_arrow_fwd_spear → shFwdSpear: 4 frames, 0.25s, window 0.02–0.14
 *   punch_12_arrow_back_evade → shBackEvade: 4 frames, 0.235s, window 0.02–0.135
 *   punch_13_arrow_down_chin → shDownChin: 4 frames, 0.25s, window 0.02–0.14
 *   punch_14_arrow_up_shoryu → shShoryu: 5 frames, 0.34s, window 0.065–0.195
 *   punch_15_arrow_df_shoulder → shDfShoulder: 4 frames, 0.27s, window 0.07–0.2
 *   punch_16_arrow_run_superman → shSuperman: 5 frames, 0.34s, window 0.075–0.205
 *   punch_17_dash_gale_jab → shGaleJab: 4 frames, 0.24s, window 0.02–0.135
 *   punch_18_dash_hold_lv1 → shDashHold: 5 frames, 0.355s, window 0.09–0.22
 *   punch_19_power_dash_max → shPowerDashMax: 6 frames, 0.46s, window 0.17–0.3
 *   punch_20_dash_low_slide → shLowSlide: 4 frames, 0.25s, window 0.02–0.135
 *   punch_21_air_snap_jab → shAirSnapJab: 3 frames, 0.16s, window 0.02–0.13
 *   punch_22_air_fg_hook → shAirFgHook: 4 frames, 0.24s, window 0.06–0.19
 *   punch_23_air_double_hammer → shAirHammer: 4 frames, 0.265s, window 0.065–0.195
 *   punch_24_djump_sky_upper → shSkyUpper: 5 frames, 0.32s, window 0.065–0.195
 *   punch_25_air_dive_drill → shDiveDrill: 5 frames, 0.315s, window 0.11–0.24
 *   punch_26_air_back_backfist → shAirBackfist: 4 frames, 0.235s, window 0.02–0.135
 *   punch_27_djump_air_rush → shAirRush: 6 frames, 0.35s, window 0.02–0.285
 *   punch_28_djump_air_dash → shAirDash: 6 frames, 0.39s, window 0.125–0.255
 *   kick_01_light_front_thrust → shFrontThrust: 3 frames, 0.225s, window 0.025–0.155
 *   kick_02_light_stature_sweep → shStatureSweep: 4 frames, 0.275s, window 0.02–0.225
 *   kick_03_light_flamingo_roundhouse → shFlamingo: 4 frames, 0.29s, window 0.025–0.215
 *   kick_04_heavy_air_black_wing → shBlackWing: 4 frames, 0.375s, window 0.045–0.25
 *   kick_05_heavy_backlash_360 → shBacklash: 5 frames, 0.415s, window 0.115–0.315
 *   kick_06_heavy_axe_crescent → shAxeCrescent: 5 frames, 0.42s, window 0.035–0.3
 *   kick_07_pos_up_flash_kick → shUpFlashKick: 5 frames, 0.36s, window 0.075–0.205
 *   kick_08_pos_back_counter_thrust → shBackCounterThrust: 4 frames, 0.275s, window 0.02–0.145
 *   kick_09_air_neutral_meteor_heel → shMeteorHeel: 4 frames, 0.305s, window 0.085–0.215
 *   kick_10_double_jump_tornado_540 → shTornado540: 6 frames, 0.415s, window 0.075–0.265
 *   kick_11_double_jump_up_scissor → shUpScissor: 5 frames, 0.34s, window 0.02–0.265
 *   kick_12_air_dive_drill_kick → shDiveDrillKick: 5 frames, 0.35s, window 0.075–0.26
 *   kick_13_special_dash_slash_kick → shDashSlashKick: 6 frames, 0.465s, window 0.16–0.29
 *   move_01_idle_combat → smIdleCombat: 5 keys, 1s, loop true
 *   move_02_run_forward → smRunForward: 9 keys, 0.8s, loop true
 *   move_03_walk_retreat → smWalkRetreat: 6 keys, 0.8s, loop true
 *   move_04_crouch_drop → smCrouchDrop: 5 keys, 0.7s, loop false
 *   move_05_crouch_walk → smCrouchWalk: 5 keys, 0.8s, loop true
 *   move_06_jump_vertical → smJumpVertical: 6 keys, 0.8s, loop false
 *   move_07_jump_forward → smJumpForward: 5 keys, 0.75s, loop false
 *   move_08_double_jump_flip → smDoubleJumpFlip: 5 keys, 0.733s, loop false
 *   move_09_landing_impact → smLandingImpact: 6 keys, 0.75s, loop false
 *   move_10_dash_thunderclap → smDashThunderclap: 6 keys, 0.667s, loop false
 *   move_11_dash_backslip → smDashBackslip: 5 keys, 0.633s, loop false
 *   move_12_dash_air_corkscrew → smDashAirCorkscrew: 5 keys, 0.667s, loop false
 *   move_13_dash_z_shunpo → smDashZShunpo: 5 keys, 0.733s, loop false
 *   move_14_combat_roll → smCombatRoll: 6 keys, 0.7s, loop false
 *   move_15_brake_skid → smBrakeSkid: 6 keys, 0.75s, loop false
 *   move_16_turn_180 → smTurn_180: 5 keys, 0.733s, loop false
 *   move_17_crouch_slide → smCrouchSlide: 5 keys, 0.7s, loop false
 *   move_18_wall_kick → smWallKick: 5 keys, 0.733s, loop false
 *   move_19_wavedash → smWavedash: 5 keys, 0.6s, loop false
 *   move_20_feint_cancel → smFeintCancel: 5 keys, 0.667s, loop false
 *   move_21_fast_fall_cancel → smFastFallCancel: 5 keys, 0.6s, loop false
 *   move_22_z_weave_blitz → smZWeaveBlitz: 5 keys, 0.75s, loop false
 */

import { keyframe, makeClip, type Clip } from './animator'

const shJab = makeClip('shJab', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.419, chestYaw: -0.133, rootZ: 0, wrL: 0, wrR: 0, shL: 2.04, elL: -1.78, armLz: 0.382, foreLz: 0.056, shR: 2.15, elR: -1.99, armRz: 0.403, foreRz: 0.056, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.148, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.081 }, 'linear'),
  keyframe(0.04, { rootX: 1.885, rootY: 0, rootRot: 0.136, spine: 0.103, head: -0.205, pelvisYaw: -0.628, chestYaw: -0.723, rootZ: 0, wrL: 0, wrR: 0, shL: 1.936, elL: -0.62, armLz: 0.507, foreLz: 0.124, shR: 2.228, elR: -2.132, armRz: 0.578, foreRz: 0.124, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.075, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.007 }, 'linear'),
  keyframe(0.105, { rootX: 1.077, rootY: 0, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.384, chestYaw: -0.319, rootZ: 0, wrL: 0, wrR: 0, shL: 2.096, elL: -1.606, armLz: 0.409, foreLz: 0.091, shR: 2.185, elR: -1.993, armRz: 0.474, foreRz: 0.091, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.161, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.093 }, 'linear'),
])

const shCross = makeClip('shCross', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.099, spine: 0.075, head: -0.14, pelvisYaw: 0.628, chestYaw: 0.723, rootZ: 0, wrL: 0, wrR: 0, shL: 2.046, elL: -1.397, armLz: -0.002, foreLz: -0.124, shR: 1.627, elR: -2.534, armRz: -0.785, foreRz: -0.124, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.515, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.447 }, 'linear'),
  keyframe(0.045, { rootX: 2.423, rootY: 3.613, rootRot: 0.194, spine: 0.146, head: -0.305, pelvisYaw: -0.663, chestYaw: -0.85, rootZ: 0, wrL: 0, wrR: 0, shL: 1.666, elL: -2.269, armLz: 0.169, foreLz: 0.124, shR: 1.936, elR: -0.62, armRz: 0.384, foreRz: 0.124, hipL: 0.75, kneeL: -0.863, footL: 0.06, hipLz: 0.061, hipR: -0.538, kneeR: -0.181, footR: 0.06, hipRz: 0.012 }, 'linear'),
  keyframe(0.12, { rootX: 1.346, rootY: 0, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.349, chestYaw: -0.332, rootZ: 0, wrL: 0, wrR: 0, shL: 2.173, elL: -1.917, armLz: 0.173, foreLz: 0.091, shR: 2.119, elR: -1.712, armRz: 0.457, foreRz: 0.091, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.173, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.105 }, 'linear'),
])

const shHook = makeClip('shHook', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.136, spine: 0.103, head: -0.205, pelvisYaw: -0.768, chestYaw: -0.883, rootZ: 0, wrL: 0, wrR: 0, shL: 1.885, elL: -1.309, armLz: -0.418, foreLz: 0.124, shR: 2.161, elR: -1.922, armRz: 0.608, foreRz: 0.124, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.026, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: -0.042 }, 'linear'),
  keyframe(0.045, { rootX: 1.615, rootY: 0, rootRot: 0.152, spine: 0.114, head: -0.232, pelvisYaw: -0.105, chestYaw: 0.176, rootZ: 0, wrL: 0, wrR: 0, shL: 2.041, elL: -0.62, armLz: 0.951, foreLz: -0.028, shR: 2.214, elR: -2.122, armRz: -0.056, foreRz: -0.028, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.258, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.191 }, 'linear'),
  keyframe(0.1, { rootX: 2.154, rootY: 0, rootRot: 0.175, spine: 0.132, head: -0.273, pelvisYaw: 0.663, chestYaw: 0.85, rootZ: 0, wrL: 0, wrR: 0, shL: 2.1, elL: -0.724, armLz: -0.309, foreLz: -0.124, shR: 1.703, elR: -2.293, armRz: -0.431, foreRz: -0.124, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.527, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.459 }, 'linear'),
  keyframe(0.18, { rootX: 1.077, rootY: 0, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: 0.209, chestYaw: 0.136, rootZ: 0, wrL: 0, wrR: 0, shL: 2.115, elL: -1.746, armLz: 0.108, foreLz: -0.042, shR: 2.131, elR: -1.887, armRz: 0.164, foreRz: -0.042, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.368, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.301 }, 'linear'),
])

const shLiver = makeClip('shLiver', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.348, spine: 0.262, head: -0.575, pelvisYaw: -0.628, chestYaw: -0.723, rootZ: 0, wrL: 0, wrR: 0, shL: 1.28, elL: -0.918, armLz: -0.311, foreLz: 0.124, shR: 2.2, elR: -2.096, armRz: 0.566, foreRz: 0.124, hipL: 0.825, kneeL: -0.998, footL: 0.06, hipLz: 0.116, hipR: -0.589, kneeR: -0.181, footR: 0.06, hipRz: 0.024 }, 'linear'),
  keyframe(0.055, { rootX: 2.423, rootY: 0, rootRot: 0.416, spine: 0.314, head: -0.696, pelvisYaw: -0.14, chestYaw: 0.223, rootZ: 0, wrL: 0, wrR: 0, shL: 1.864, elL: -0.809, armLz: 0.625, foreLz: -0.035, shR: 2.177, elR: -2.117, armRz: -0.047, foreRz: -0.035, hipL: 0.825, kneeL: -0.998, footL: 0.06, hipLz: 0.288, hipR: -0.589, kneeR: -0.181, footR: 0.06, hipRz: 0.195 }, 'linear'),
  keyframe(0.11, { rootX: 3.231, rootY: 0, rootRot: 0.367, spine: 0.277, head: -0.61, pelvisYaw: 0.559, chestYaw: 0.747, rootZ: 0, wrL: 0, wrR: 0, shL: 2.042, elL: -0.62, armLz: -0.042, foreLz: -0.124, shR: 1.704, elR: -2.262, armRz: -0.388, foreRz: -0.124, hipL: 0.825, kneeL: -0.998, footL: 0.06, hipLz: 0.532, hipR: -0.589, kneeR: -0.181, footR: 0.06, hipRz: 0.439 }, 'linear'),
  keyframe(0.195, { rootX: 1.885, rootY: -5.147, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.244, chestYaw: -0.159, rootZ: 0, wrL: 0, wrR: 0, shL: 2.14, elL: -1.869, armLz: 0.12, foreLz: 0.049, shR: 2.076, elR: -1.781, armRz: 0.427, foreRz: 0.049, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.209, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.142 }, 'linear'),
])

const shDeathfist = makeClip('shDeathfist', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.133, spine: 0.1, head: -0.198, pelvisYaw: 0.8, chestYaw: 1.046, rootZ: 0, wrL: 0, wrR: 0, shL: 2.04, elL: -1.468, armLz: 0.012, foreLz: -0.124, shR: 1.812, elR: -2.57, armRz: -1.5, foreRz: -0.124, hipL: 0.683, kneeL: -0.859, footL: 0.06, hipLz: 0.646, hipR: -0.503, kneeR: -0.181, footR: 0.06, hipRz: 0.524 }, 'linear'),
  keyframe(0.065, { rootX: 2.692, rootY: 4.3, rootRot: 0.252, spine: 0.19, head: -0.407, pelvisYaw: 0.209, chestYaw: 0.276, rootZ: 0, wrL: 0, wrR: 0, shL: 2.11, elL: -1.78, armLz: 0.044, foreLz: -0.07, shR: 1.925, elR: -2.286, armRz: -1.241, foreRz: -0.07, hipL: 0.93, kneeL: -1.069, footL: 0.06, hipLz: 0.373, hipR: -0.626, kneeR: -0.181, footR: 0.06, hipRz: 0.301 }, 'linear'),
  keyframe(0.12, { rootX: 5.115, rootY: 4.3, rootRot: 0.345, spine: 0.26, head: -0.57, pelvisYaw: -0.8, chestYaw: -1.012, rootZ: 0, wrL: 0, wrR: 0, shL: 1.652, elL: -2.281, armLz: 0.223, foreLz: 0.124, shR: 1.901, elR: -0.62, armRz: 0.384, foreRz: 0.124, hipL: 0.93, kneeL: -1.069, footL: 0.06, hipLz: 0.02, hipR: -0.626, kneeR: -0.181, footR: 0.06, hipRz: -0.052 }, 'linear'),
  keyframe(0.22, { rootX: 5.385, rootY: 2.413, rootRot: 0.273, spine: 0.206, head: -0.445, pelvisYaw: -0.628, chestYaw: -0.688, rootZ: 0, wrL: 0, wrR: 0, shL: 1.711, elL: -2.285, armLz: 0.07, foreLz: 0.124, shR: 1.743, elR: -0.62, armRz: 0.454, foreRz: 0.124, hipL: 0.825, kneeL: -0.998, footL: 0.06, hipLz: 0.116, hipR: -0.573, kneeR: -0.181, footR: 0.06, hipRz: 0.007 }, 'linear'),
  keyframe(0.29, { rootX: 4.038, rootY: -2.734, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.314, chestYaw: -0.204, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.166, foreLz: 0.063, shR: 2.076, elR: -1.781, armRz: 0.458, foreRz: 0.063, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.185, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.117 }, 'linear'),
])

const shLowHammer = makeClip('shLowHammer', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.318, spine: 0.24, head: -0.524, pelvisYaw: 0.559, chestYaw: 0.607, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: -0.254, foreLz: -0.124, shR: 2.782, elR: -0.874, armRz: 0.116, foreRz: -0.124, hipL: 0.825, kneeL: -0.998, footL: 0.06, hipLz: 0.532, hipR: -0.589, kneeR: -0.181, footR: 0.06, hipRz: 0.439 }, 'linear'),
  keyframe(0.055, { rootX: 2.692, rootY: 1.888, rootRot: 0.524, spine: 0.395, head: -0.884, pelvisYaw: -0.663, chestYaw: -0.815, rootZ: 0, wrL: 0, wrR: 0, shL: 1.699, elL: -2.327, armLz: 0.058, foreLz: 0.124, shR: 1.166, elR: -0.62, armRz: 0.576, foreRz: 0.124, hipL: 0.93, kneeL: -1.069, footL: 0.06, hipLz: 0.068, hipR: -0.626, kneeR: -0.181, footR: 0.06, hipRz: -0.005 }, 'linear'),
  keyframe(0.13, { rootX: 2.962, rootY: 1.888, rootRot: 0.478, spine: 0.36, head: -0.803, pelvisYaw: -0.593, chestYaw: -0.63, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.304, foreLz: 0.124, shR: 1.061, elR: -0.62, armRz: 0.506, foreRz: 0.124, hipL: 0.93, kneeL: -1.069, footL: 0.06, hipLz: 0.092, hipR: -0.626, kneeR: -0.181, footR: 0.06, hipRz: 0.02 }, 'linear'),
  keyframe(0.19, { rootX: 1.615, rootY: -5.147, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.314, chestYaw: -0.204, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.166, foreLz: 0.063, shR: 2.076, elR: -1.781, armRz: 0.458, foreRz: 0.063, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.185, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.117 }, 'linear'),
])

const shEwgf = makeClip('shEwgf', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.37, spine: 0.279, head: -0.614, pelvisYaw: 0.628, chestYaw: 0.688, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: -0.254, foreLz: -0.124, shR: 1.632, elR: -2.382, armRz: -0.66, foreRz: -0.124, hipL: 0.825, kneeL: -0.998, footL: 0.06, hipLz: 0.556, hipR: -0.589, kneeR: -0.181, footR: 0.06, hipRz: 0.464 }, 'linear'),
  keyframe(0.05, { rootX: 2.423, rootY: -2.956, rootRot: 0.157, spine: 0.118, head: -0.241, pelvisYaw: -0.244, chestYaw: -0.298, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.198, foreLz: 0.077, shR: 2.244, elR: -1.163, armRz: 0.588, foreRz: 0.077, hipL: 0.647, kneeL: -0.827, footL: 0.06, hipLz: 0.242, hipR: -0.468, kneeR: -0.181, footR: 0.06, hipRz: 0.141 }, 'linear'),
  keyframe(0.1, { rootX: 3.5, rootY: -3.627, rootRot: 0.079, spine: 0.06, head: 0.069, pelvisYaw: -0.768, chestYaw: -0.953, rootZ: 0, wrL: 0, wrR: 0, shL: 1.704, elL: -2.262, armLz: 0.17, foreLz: 0.124, shR: 2.857, elR: -0.768, armRz: 0.516, foreRz: 0.124, hipL: 0.61, kneeL: -0.757, footL: 0.06, hipLz: 0.08, hipR: -0.433, kneeR: -0.181, footR: 0.06, hipRz: -0.025 }, 'linear'),
  keyframe(0.19, { rootX: 2.154, rootY: -5.147, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.314, chestYaw: -0.204, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.166, foreLz: 0.063, shR: 2.076, elR: -1.781, armRz: 0.458, foreRz: 0.063, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.185, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.117 }, 'linear'),
])

const shChainRush = makeClip('shChainRush', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.175, spine: 0.132, head: -0.273, pelvisYaw: -0.384, chestYaw: -0.25, rootZ: 0, wrL: 0, wrR: 0, shL: 2.085, elL: -1.714, armLz: 0.507, foreLz: 0.077, shR: 2.033, elR: -1.8, armRz: 0.167, foreRz: 0.077, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.161, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.093 }, 'linear'),
  keyframe(0.045, { rootX: 1.346, rootY: 0, rootRot: 0.194, spine: 0.146, head: -0.305, pelvisYaw: -0.593, chestYaw: -0.7, rootZ: 0, wrL: 0, wrR: 0, shL: 1.936, elL: -0.62, armLz: 0.612, foreLz: 0.124, shR: 1.704, elR: -2.323, armRz: 0.08, foreRz: 0.124, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.087, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.02 }, 'linear'),
  keyframe(0.095, { rootX: 2.154, rootY: 0, rootRot: 0.213, spine: 0.161, head: -0.339, pelvisYaw: 0.454, chestYaw: 0.609, rootZ: 0, wrL: 0, wrR: 0, shL: 1.703, elL: -2.293, armLz: -0.431, foreLz: -0.124, shR: 2.005, elR: -0.62, armRz: -0.472, foreRz: -0.124, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.454, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.386 }, 'linear'),
  keyframe(0.145, { rootX: 2.692, rootY: 0, rootRot: 0.231, spine: 0.174, head: -0.37, pelvisYaw: -0.559, chestYaw: -0.712, rootZ: 0, wrL: 0, wrR: 0, shL: 1.743, elL: -0.62, armLz: 0.804, foreLz: 0.124, shR: 1.695, elR: -2.331, armRz: 0.14, foreRz: 0.124, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.1, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.032 }, 'linear'),
  keyframe(0.195, { rootX: 3.5, rootY: 2.037, rootRot: 0.269, spine: 0.203, head: -0.438, pelvisYaw: -0.733, chestYaw: -0.93, rootZ: 0, wrL: 0, wrR: 0, shL: 1.699, elL: -2.296, armLz: 0.103, foreLz: 0.124, shR: 1.901, elR: -0.62, armRz: 0.384, foreRz: 0.124, hipL: 0.646, kneeL: -0.791, footL: 0.06, hipLz: 0.084, hipR: -0.468, kneeR: -0.181, footR: 0.06, hipRz: -0.012 }, 'linear'),
  keyframe(0.28, { rootX: 2.423, rootY: 0, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.314, chestYaw: -0.204, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.166, foreLz: 0.063, shR: 2.076, elR: -1.781, armRz: 0.458, foreRz: 0.063, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.185, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.117 }, 'linear'),
])

const shSlipDual = makeClip('shSlipDual', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.261, spine: 0.197, head: -0.424, pelvisYaw: 0.419, chestYaw: 0.517, rootZ: 0, wrL: 0, wrR: 0, shL: 2.493, elL: -2.025, armLz: 0.096, foreLz: -0.124, shR: 2.507, elR: -2.129, armRz: 0.005, foreRz: -0.124, hipL: 0.825, kneeL: -0.998, footL: 0.06, hipLz: 0.483, hipR: -0.589, kneeR: -0.181, footR: 0.06, hipRz: 0.391 }, 'linear'),
  keyframe(0.055, { rootX: 1.346, rootY: 0, rootRot: 0.232, spine: 0.175, head: -0.372, pelvisYaw: -0.314, chestYaw: -0.483, rootZ: 0, wrL: 0, wrR: 0, shL: 2.429, elL: -2.162, armLz: 0.13, foreLz: 0.119, shR: 2.012, elR: -0.659, armRz: 0.722, foreRz: 0.119, hipL: 0.825, kneeL: -0.998, footL: 0.06, hipLz: 0.226, hipR: -0.589, kneeR: -0.181, footR: 0.06, hipRz: 0.134 }, 'linear'),
  keyframe(0.11, { rootX: 2.154, rootY: 0, rootRot: 0.226, spine: 0.17, head: -0.362, pelvisYaw: 0.593, chestYaw: 0.805, rootZ: 0, wrL: 0, wrR: 0, shL: 2.086, elL: -0.62, armLz: -0.332, foreLz: -0.124, shR: 1.707, elR: -2.289, armRz: -0.408, foreRz: -0.124, hipL: 0.825, kneeL: -0.998, footL: 0.06, hipLz: 0.544, hipR: -0.589, kneeR: -0.181, footR: 0.06, hipRz: 0.452 }, 'linear'),
  keyframe(0.195, { rootX: 1.346, rootY: -5.147, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: 0.279, chestYaw: 0.321, rootZ: 0, wrL: 0, wrR: 0, shL: 2.301, elL: -1.64, armLz: 0.005, foreLz: -0.084, shR: 2.076, elR: -1.781, armRz: 0.128, foreRz: -0.084, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.393, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.325 }, 'linear'),
  keyframe(0.25, { rootX: 0.808, rootY: -5.147, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.314, chestYaw: -0.204, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.166, foreLz: 0.063, shR: 2.076, elR: -1.781, armRz: 0.458, foreRz: 0.063, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.185, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.117 }, 'linear'),
])

const shSpinBackfist = makeClip('shSpinBackfist', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.119, spine: 0.09, head: -0.174, pelvisYaw: 0.8, chestYaw: 0.907, rootZ: 0, wrL: 0, wrR: 0, shL: 1.735, elL: -2.328, armLz: -0.55, foreLz: -0.124, shR: 2.05, elR: -1.497, armRz: -0.871, foreRz: -0.124, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.575, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.507 }, 'linear'),
  keyframe(0.06, { rootX: 1.077, rootY: -2.123, rootRot: -0.129, spine: -0.097, head: 0.201, pelvisYaw: 0.8, chestYaw: 1.2, rootZ: 0, wrL: 0, wrR: 0, shL: 2.084, elL: -2.235, armLz: -1.5, foreLz: -0.124, shR: -1.296, elR: -0.62, armRz: 0.629, foreRz: -0.124, hipL: 0.09, kneeL: -0.383, footL: 0.06, hipLz: 0.7, hipR: 0.452, kneeR: -0.181, footR: 0.06, hipRz: 0.7 }, 'linear'),
  keyframe(0.12, { rootX: 2.154, rootY: -1.298, rootRot: -0.188, spine: -0.142, head: 0.362, pelvisYaw: 0.8, chestYaw: 1.2, rootZ: 0, wrL: 0, wrR: 0, shL: 2.068, elL: -1.632, armLz: 0.18, foreLz: -0.124, shR: 1.969, elR: -0.62, armRz: 1.049, foreRz: -0.124, hipL: 0.198, kneeL: -0.549, footL: 0.06, hipLz: -0.241, hipR: 0.487, kneeR: -0.181, footR: 0.06, hipRz: -0.7 }, 'linear'),
  keyframe(0.18, { rootX: 2.962, rootY: 0, rootRot: -0.234, spine: -0.177, head: 0.445, pelvisYaw: 0.8, chestYaw: 1.2, rootZ: 0, wrL: 0, wrR: 0, shL: 2.097, elL: -1.612, armLz: 0.006, foreLz: -0.124, shR: 1.97, elR: -0.62, armRz: -0.156, foreRz: -0.124, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.575, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.507 }, 'linear'),
  keyframe(0.275, { rootX: 1.615, rootY: 0, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: 0.8, chestYaw: 1.2, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: -0.254, foreLz: -0.124, shR: 2.076, elR: -1.781, armRz: 0.038, foreRz: -0.124, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.575, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.507 }, 'linear'),
])

const shFwdSpear = makeClip('shFwdSpear', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: 0.559, chestYaw: 0.642, rootZ: 0, wrL: 0, wrR: 0, shL: 2.034, elL: -1.54, armLz: 0.024, foreLz: -0.124, shR: 1.668, elR: -2.47, armRz: -0.856, foreRz: -0.124, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.49, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.423 }, 'linear'),
  keyframe(0.05, { rootX: 3.231, rootY: 4.509, rootRot: 0.232, spine: 0.175, head: -0.373, pelvisYaw: -0.663, chestYaw: -0.85, rootZ: 0, wrL: 0, wrR: 0, shL: 1.692, elL: -2.303, armLz: 0.163, foreLz: 0.124, shR: 1.936, elR: -0.62, armRz: 0.419, foreRz: 0.124, hipL: 0.79, kneeL: -0.963, footL: 0.06, hipLz: 0.11, hipR: -0.572, kneeR: -0.181, footR: 0.06, hipRz: 0.013 }, 'linear'),
  keyframe(0.13, { rootX: 3.5, rootY: 0, rootRot: 0.199, spine: 0.15, head: -0.314, pelvisYaw: -0.593, chestYaw: -0.665, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.304, foreLz: 0.124, shR: 1.831, elR: -0.62, armRz: 0.454, foreRz: 0.124, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.087, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.02 }, 'linear'),
  keyframe(0.185, { rootX: 2.154, rootY: 0, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.314, chestYaw: -0.204, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.166, foreLz: 0.063, shR: 2.076, elR: -1.781, armRz: 0.458, foreRz: 0.063, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.185, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.117 }, 'linear'),
])

const shBackEvade = makeClip('shBackEvade', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: -0.175, spine: -0.132, head: 0.342, pelvisYaw: 0.663, chestYaw: 0.675, rootZ: 0, wrL: 0, wrR: 0, shL: 2.405, elL: -2.137, armLz: -0.78, foreLz: -0.124, shR: 2.076, elR: -1.781, armRz: 0.038, foreRz: -0.124, hipL: 0.431, kneeL: -0.551, footL: 0.06, hipLz: 0.553, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.459 }, 'linear'),
  keyframe(0.045, { rootX: 0.538, rootY: 0.791, rootRot: -0.217, spine: -0.164, head: 0.415, pelvisYaw: 0.8, chestYaw: 0.313, rootZ: 0, wrL: 0, wrR: 0, shL: 1.936, elL: -0.62, armLz: -0.127, foreLz: -0.119, shR: 1.963, elR: -2.334, armRz: 0.526, foreRz: -0.119, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.575, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.507 }, 'linear'),
  keyframe(0.12, { rootX: 1.615, rootY: 0.791, rootRot: 0.119, spine: 0.09, head: -0.175, pelvisYaw: 0.384, chestYaw: 0.25, rootZ: 0, wrL: 0, wrR: 0, shL: 2.132, elL: -1.188, armLz: 0.039, foreLz: -0.077, shR: 2.076, elR: -1.781, armRz: 0.144, foreRz: -0.077, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.429, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.362 }, 'linear'),
  keyframe(0.175, { rootX: 2.962, rootY: 0.791, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.314, chestYaw: -0.204, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.166, foreLz: 0.063, shR: 2.076, elR: -1.781, armRz: 0.458, foreRz: 0.063, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.185, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.117 }, 'linear'),
])

const shDownChin = makeClip('shDownChin', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.418, spine: 0.315, head: -0.698, pelvisYaw: 0.733, chestYaw: 0.791, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: -0.254, foreLz: -0.124, shR: 1.653, elR: -2.441, armRz: -0.788, foreRz: -0.124, hipL: 0.825, kneeL: -0.998, footL: 0.06, hipLz: 0.593, hipR: -0.589, kneeR: -0.181, footR: 0.06, hipRz: 0.501 }, 'linear'),
  keyframe(0.05, { rootX: 1.615, rootY: 0, rootRot: 0.352, spine: 0.266, head: -0.583, pelvisYaw: -0.454, chestYaw: -0.609, rootZ: 0, wrL: 0, wrR: 0, shL: 1.703, elL: -2.293, armLz: 0.127, foreLz: 0.124, shR: 2.47, elR: -0.62, armRz: 0.508, foreRz: 0.124, hipL: 0.825, kneeL: -0.998, footL: 0.06, hipLz: 0.178, hipR: -0.589, kneeR: -0.181, footR: 0.06, hipRz: 0.085 }, 'linear'),
  keyframe(0.13, { rootX: 1.615, rootY: -0.456, rootRot: 0.279, spine: 0.21, head: -0.454, pelvisYaw: -0.419, chestYaw: -0.272, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.213, foreLz: 0.084, shR: 2.476, elR: -0.62, armRz: 0.382, foreRz: 0.084, hipL: 0.792, kneeL: -0.996, footL: 0.06, hipLz: 0.226, hipR: -0.572, kneeR: -0.181, footR: 0.06, hipRz: 0.098 }, 'linear'),
  keyframe(0.185, { rootX: 0.808, rootY: -5.147, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.314, chestYaw: -0.204, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.166, foreLz: 0.063, shR: 2.076, elR: -1.781, armRz: 0.458, foreRz: 0.063, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.185, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.117 }, 'linear'),
])

const shShoryu = makeClip('shShoryu', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.378, spine: 0.285, head: -0.629, pelvisYaw: 0.663, chestYaw: 0.745, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: -0.254, foreLz: -0.124, shR: 1.639, elR: -2.438, armRz: -0.843, foreRz: -0.124, hipL: 0.825, kneeL: -0.998, footL: 0.06, hipLz: 0.569, hipR: -0.589, kneeR: -0.181, footR: 0.06, hipRz: 0.476 }, 'linear'),
  keyframe(0.05, { rootX: 1.615, rootY: -1.071, rootRot: 0.179, spine: 0.135, head: -0.28, pelvisYaw: -0.314, chestYaw: -0.449, rootZ: 0, wrL: 0, wrR: 0, shL: 1.69, elL: -2.334, armLz: 0.091, foreLz: 0.112, shR: 2.682, elR: -0.768, armRz: 0.521, foreRz: 0.112, hipL: 2.064, kneeL: -2.297, footL: -0.302, hipLz: -0.419, hipR: 0.761, kneeR: -0.95, footR: -0.245, hipRz: 0.426 }, 'linear'),
  keyframe(0.105, { rootX: 2.962, rootY: 2.762, rootRot: 0.238, spine: 0.179, head: -0.209, pelvisYaw: -0.768, chestYaw: -0.953, rootZ: 0, wrL: 0, wrR: 0, shL: 1.685, elL: -2.31, armLz: 0.154, foreLz: 0.124, shR: 2.961, elR: -0.768, armRz: 0.454, foreRz: 0.124, hipL: 2.211, kneeL: -2.367, footL: -0.202, hipLz: -0.572, hipR: 0.97, kneeR: -1.125, footR: -0.202, hipRz: 0.188 }, 'linear'),
  keyframe(0.2, { rootX: 2.423, rootY: -1.017, rootRot: 0.099, spine: 0.075, head: -0.14, pelvisYaw: -0.314, chestYaw: -0.204, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.166, foreLz: 0.063, shR: 2.24, elR: -1.153, armRz: 0.426, foreRz: 0.063, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.4, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.288 }, 'linear'),
  keyframe(0.265, { rootX: 1.346, rootY: -5.147, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.279, chestYaw: -0.182, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.151, foreLz: 0.056, shR: 2.076, elR: -1.781, armRz: 0.442, foreRz: 0.056, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.197, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.129 }, 'linear'),
])

const shDfShoulder = makeClip('shDfShoulder', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.358, spine: 0.27, head: -0.594, pelvisYaw: 0.8, chestYaw: 0.767, rootZ: 0, wrL: 0, wrR: 0, shL: 1.65, elL: -2.57, armLz: -1.182, foreLz: -0.124, shR: 1.793, elR: -2.57, armRz: -1.286, foreRz: -0.124, hipL: 0.825, kneeL: -0.998, footL: 0.06, hipLz: 0.616, hipR: -0.589, kneeR: -0.181, footR: 0.06, hipRz: 0.524 }, 'linear'),
  keyframe(0.055, { rootX: 3.5, rootY: 1.888, rootRot: 0.372, spine: 0.281, head: -0.618, pelvisYaw: 0.314, chestYaw: 0.065, rootZ: 0, wrL: 0, wrR: 0, shL: 1.983, elL: -1.508, armLz: -0.042, foreLz: -0.035, shR: 1.972, elR: -1.431, armRz: 0.151, foreRz: -0.035, hipL: 0.93, kneeL: -1.069, footL: 0.06, hipLz: 0.41, hipR: -0.626, kneeR: -0.181, footR: 0.06, hipRz: 0.337 }, 'linear'),
  keyframe(0.11, { rootX: 4.846, rootY: 1.888, rootRot: 0.409, spine: 0.309, head: -0.684, pelvisYaw: -0.384, chestYaw: -0.459, rootZ: 0, wrL: 0, wrR: 0, shL: 1.778, elL: -0.62, armLz: 0.093, foreLz: 0.119, shR: 1.812, elR: -0.62, armRz: 0.442, foreRz: 0.119, hipL: 0.93, kneeL: -1.069, footL: 0.06, hipLz: 0.165, hipR: -0.626, kneeR: -0.181, footR: 0.06, hipRz: 0.093 }, 'linear'),
  keyframe(0.2, { rootX: 4.038, rootY: -5.147, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.279, chestYaw: -0.182, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.151, foreLz: 0.056, shR: 2.076, elR: -1.781, armRz: 0.442, foreRz: 0.056, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.197, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.129 }, 'linear'),
])

const shSuperman = makeClip('shSuperman', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.338, spine: 0.255, head: -0.559, pelvisYaw: 0.663, chestYaw: 0.745, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: -0.254, foreLz: -0.124, shR: 3.486, elR: -1.446, armRz: 0.224, foreRz: -0.124, hipL: 0.825, kneeL: -0.998, footL: 0.06, hipLz: 0.569, hipR: -0.589, kneeR: -0.181, footR: 0.06, hipRz: 0.476 }, 'linear'),
  keyframe(0.055, { rootX: 3.5, rootY: 1.663, rootRot: 0.478, spine: 0.36, head: -0.803, pelvisYaw: 0.419, chestYaw: 0.517, rootZ: 0, wrL: 0, wrR: 0, shL: 2.037, elL: -1.503, armLz: -0.024, foreLz: -0.124, shR: 3.613, elR: -1.395, armRz: 0.229, foreRz: -0.124, hipL: 0.926, kneeL: -1.011, footL: -0.11, hipLz: -0.142, hipR: -0.607, kneeR: -0.181, footR: -1.025, hipRz: 0.426 }, 'linear'),
  keyframe(0.115, { rootX: 6.462, rootY: -1.534, rootRot: 0.529, spine: 0.399, head: -0.894, pelvisYaw: -0.593, chestYaw: -0.805, rootZ: 0, wrL: 0, wrR: 0, shL: 1.721, elL: -2.416, armLz: 0.163, foreLz: 0.124, shR: 2.075, elR: -0.62, armRz: 0.49, foreRz: 0.124, hipL: 0.749, kneeL: -0.871, footL: -0.159, hipLz: -0.503, hipR: -0.607, kneeR: -0.181, footR: -1.024, hipRz: 0.055 }, 'linear'),
  keyframe(0.205, { rootX: 7.269, rootY: 0, rootRot: 0.318, spine: 0.24, head: -0.524, pelvisYaw: -0.419, chestYaw: -0.272, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.213, foreLz: 0.084, shR: 1.371, elR: -0.62, armRz: 0.38, foreRz: 0.084, hipL: 0.825, kneeL: -0.998, footL: 0.06, hipLz: 0.19, hipR: -0.589, kneeR: -0.181, footR: 0.06, hipRz: 0.097 }, 'linear'),
  keyframe(0.27, { rootX: 5.923, rootY: -5.147, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.279, chestYaw: -0.182, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.151, foreLz: 0.056, shR: 2.076, elR: -1.781, armRz: 0.442, foreRz: 0.056, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.197, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.129 }, 'linear'),
])

const shGaleJab = makeClip('shGaleJab', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.478, spine: 0.36, head: -0.803, pelvisYaw: -0.489, chestYaw: -0.318, rootZ: 0, wrL: 0, wrR: 0, shL: 1.867, elL: -2.57, armLz: -0.784, foreLz: 0.098, shR: 2.076, elR: -1.781, armRz: 0.537, foreRz: 0.098, hipL: 0.93, kneeL: -1.069, footL: 0.06, hipLz: 0.129, hipR: -0.626, kneeR: -0.181, footR: 0.06, hipRz: 0.056 }, 'linear'),
  keyframe(0.045, { rootX: 4.308, rootY: 0.598, rootRot: 0.429, spine: 0.324, head: -0.718, pelvisYaw: -0.628, chestYaw: -0.723, rootZ: 0, wrL: 0, wrR: 0, shL: 1.97, elL: -0.62, armLz: 0.437, foreLz: 0.124, shR: 1.704, elR: -2.323, armRz: 0.08, foreRz: 0.124, hipL: 1.106, kneeL: -1.254, footL: -0.192, hipLz: -0.514, hipR: -0.589, kneeR: -0.181, footR: -1, hipRz: 0.041 }, 'linear'),
  keyframe(0.12, { rootX: 7, rootY: -2.959, rootRot: 0.259, spine: 0.195, head: -0.419, pelvisYaw: -0.454, chestYaw: -0.295, rootZ: 0, wrL: 0, wrR: 0, shL: 1.671, elL: -0.62, armLz: 0.397, foreLz: 0.091, shR: 2.076, elR: -1.781, armRz: 0.521, foreRz: 0.091, hipL: 0.757, kneeL: -0.962, footL: 0.06, hipLz: 0.222, hipR: -0.538, kneeR: -0.181, footR: 0.06, hipRz: 0.086 }, 'linear'),
  keyframe(0.175, { rootX: 5.923, rootY: -7.035, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.279, chestYaw: -0.182, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.151, foreLz: 0.056, shR: 2.076, elR: -1.781, armRz: 0.442, foreRz: 0.056, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.197, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.129 }, 'linear'),
])

const shDashHold = makeClip('shDashHold', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.458, spine: 0.345, head: -0.768, pelvisYaw: 0.8, chestYaw: 0.942, rootZ: 0, wrL: 0, wrR: 0, shL: 2.037, elL: -1.505, armLz: 0.026, foreLz: -0.124, shR: 1.775, elR: -2.57, armRz: -1.495, foreRz: -0.124, hipL: 0.93, kneeL: -1.069, footL: 0.06, hipLz: 0.58, hipR: -0.626, kneeR: -0.181, footR: 0.06, hipRz: 0.508 }, 'linear'),
  keyframe(0.08, { rootX: 3.5, rootY: 1.141, rootRot: 0.378, spine: 0.285, head: -0.629, pelvisYaw: 0.314, chestYaw: 0.379, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: -0.195, foreLz: -0.098, shR: 1.889, elR: -2.55, armRz: -1.211, foreRz: -0.098, hipL: 1, kneeL: -1.185, footL: -0.24, hipLz: -0.189, hipR: -0.607, kneeR: -0.181, footR: -1.024, hipRz: 0.372 }, 'linear'),
  keyframe(0.13, { rootX: 6.731, rootY: 0, rootRot: 0.328, spine: 0.247, head: -0.541, pelvisYaw: -0.768, chestYaw: -0.953, rootZ: 0, wrL: 0, wrR: 0, shL: 1.692, elL: -2.303, armLz: 0.163, foreLz: 0.124, shR: 1.936, elR: -0.62, armRz: 0.419, foreRz: 0.124, hipL: 0.93, kneeL: -1.069, footL: 0.06, hipLz: 0.031, hipR: -0.626, kneeR: -0.181, footR: 0.06, hipRz: -0.041 }, 'linear'),
  keyframe(0.225, { rootX: 7.269, rootY: -1.888, rootRot: 0.259, spine: 0.195, head: -0.419, pelvisYaw: -0.593, chestYaw: -0.386, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.292, foreLz: 0.119, shR: 1.743, elR: -0.62, armRz: 0.46, foreRz: 0.119, hipL: 0.825, kneeL: -0.998, footL: 0.06, hipLz: 0.129, hipR: -0.589, kneeR: -0.181, footR: 0.06, hipRz: 0.036 }, 'linear'),
  keyframe(0.285, { rootX: 5.923, rootY: -7.035, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.279, chestYaw: -0.182, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.151, foreLz: 0.056, shR: 2.076, elR: -1.781, armRz: 0.442, foreRz: 0.056, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.197, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.129 }, 'linear'),
])

const shPowerDashMax = makeClip('shPowerDashMax', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.509, spine: 0.384, head: -0.858, pelvisYaw: 0.8, chestYaw: 1.151, rootZ: 0, wrL: 0, wrR: 0, shL: 2.111, elL: -1.471, armLz: 0.067, foreLz: -0.124, shR: 1.938, elR: -2.57, armRz: -1.5, foreRz: -0.124, hipL: 0.93, kneeL: -1.069, footL: 0.06, hipLz: 0.58, hipR: -0.626, kneeR: -0.181, footR: 0.06, hipRz: 0.508 }, 'linear'),
  keyframe(0.075, { rootX: -0.538, rootY: 0, rootRot: 0.557, spine: 0.42, head: -0.943, pelvisYaw: 0.8, chestYaw: 1.2, rootZ: 0, wrL: 0, wrR: 0, shL: 2.15, elL: -1.439, armLz: 0.123, foreLz: -0.124, shR: -0.246, elR: -2.57, armRz: 0.801, foreRz: -0.124, hipL: 0.93, kneeL: -1.069, footL: 0.06, hipLz: 0.58, hipR: -0.626, kneeR: -0.181, footR: 0.06, hipRz: 0.508 }, 'linear'),
  keyframe(0.16, { rootX: 3.5, rootY: 1.141, rootRot: 0.418, spine: 0.315, head: -0.698, pelvisYaw: 0.314, chestYaw: 0.414, rootZ: 0, wrL: 0, wrR: 0, shL: 2.061, elL: -1.608, armLz: 0.017, foreLz: -0.105, shR: 2.202, elR: -2.57, armRz: -1.392, foreRz: -0.105, hipL: 1.179, kneeL: -1.359, footL: -0.234, hipLz: -0.187, hipR: -0.607, kneeR: -0.181, footR: -1.024, hipRz: 0.372 }, 'linear'),
  keyframe(0.21, { rootX: 6.731, rootY: 1.141, rootRot: 0.423, spine: 0.319, head: -0.708, pelvisYaw: -0.8, chestYaw: -1.046, rootZ: 0, wrL: 0, wrR: 0, shL: 1.641, elL: -2.29, armLz: 0.317, foreLz: 0.124, shR: 1.936, elR: -0.62, armRz: 0.384, foreRz: 0.124, hipL: 0.966, kneeL: -1.219, footL: -0.329, hipLz: -0.59, hipR: -0.607, kneeR: -0.181, footR: -1.024, hipRz: -0.018 }, 'linear'),
  keyframe(0.31, { rootX: 7.808, rootY: -1.706, rootRot: 0.318, spine: 0.24, head: -0.524, pelvisYaw: -0.628, chestYaw: -0.688, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.304, foreLz: 0.124, shR: 1.708, elR: -0.62, armRz: 0.488, foreRz: 0.124, hipL: 0.828, kneeL: -1.031, footL: 0.06, hipLz: 0.145, hipR: -0.572, kneeR: -0.181, footR: 0.06, hipRz: 0.025 }, 'linear'),
  keyframe(0.38, { rootX: 6.731, rootY: -7.035, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.279, chestYaw: -0.182, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.151, foreLz: 0.056, shR: 2.076, elR: -1.781, armRz: 0.442, foreRz: 0.056, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.197, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.129 }, 'linear'),
])

const shLowSlide = makeClip('shLowSlide', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.438, spine: 0.33, head: -0.733, pelvisYaw: 0.593, chestYaw: 0.386, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: -0.242, foreLz: -0.119, shR: 2.076, elR: -1.781, armRz: 0.05, foreRz: -0.119, hipL: 0.93, kneeL: -1.069, footL: 0.06, hipLz: 0.507, hipR: -0.626, kneeR: -0.181, footR: 0.06, hipRz: 0.435 }, 'linear'),
  keyframe(0.045, { rootX: 4.846, rootY: 2.552, rootRot: -0.471, spine: -0.355, head: 0.861, pelvisYaw: -0.384, chestYaw: -0.529, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.304, foreLz: 0.124, shR: 1.934, elR: -1.052, armRz: 0.645, foreRz: 0.124, hipL: 1.041, kneeL: -1.239, footL: 0.06, hipLz: 0.2, hipR: -0.694, kneeR: -0.181, footR: 0.06, hipRz: 0.11 }, 'linear'),
  keyframe(0.12, { rootX: 7, rootY: 0.336, rootRot: -0.313, spine: -0.236, head: 0.583, pelvisYaw: -0.663, chestYaw: -0.815, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.304, foreLz: 0.124, shR: 2.507, elR: -0.62, armRz: 0.508, foreRz: 0.124, hipL: 0.934, kneeL: -1.135, footL: 0.06, hipLz: 0.115, hipR: -0.624, kneeR: -0.181, footR: 0.06, hipRz: 0.012 }, 'linear'),
  keyframe(0.18, { rootX: 6.192, rootY: -7.035, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.314, chestYaw: -0.204, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.166, foreLz: 0.063, shR: 2.076, elR: -1.781, armRz: 0.458, foreRz: 0.063, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.185, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.117 }, 'linear'),
])

const shAirSnapJab = makeClip('shAirSnapJab', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.139, spine: 0.105, head: -0.21, pelvisYaw: -0.419, chestYaw: -0.272, rootZ: 0, wrL: 0, wrR: 0, shL: 2.106, elL: -1.815, armLz: 0.423, foreLz: 0.084, shR: 2.076, elR: -1.781, armRz: 0.505, foreRz: 0.084, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.437, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.252 }, 'linear'),
  keyframe(0.04, { rootX: 1.077, rootY: 0, rootRot: 0.175, spine: 0.132, head: -0.273, pelvisYaw: -0.663, chestYaw: -0.745, rootZ: 0, wrL: 0, wrR: 0, shL: 1.936, elL: -0.62, armLz: 0.472, foreLz: 0.124, shR: 2.185, elR: -1.993, armRz: 0.584, foreRz: 0.124, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.522, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.166 }, 'linear'),
  keyframe(0.105, { rootX: 0.538, rootY: 0, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.349, chestYaw: -0.227, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.182, foreLz: 0.07, shR: 2.076, elR: -1.781, armRz: 0.474, foreRz: 0.07, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.412, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.276 }, 'linear'),
])

const shAirFgHook = makeClip('shAirFgHook', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.159, spine: 0.12, head: -0.245, pelvisYaw: 0.733, chestYaw: 0.791, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: -0.254, foreLz: -0.124, shR: 1.961, elR: -2.57, armRz: -1.368, foreRz: -0.124, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.034, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.655 }, 'linear'),
  keyframe(0.045, { rootX: 1.077, rootY: 0, rootRot: 0.192, spine: 0.145, head: -0.302, pelvisYaw: -0.209, chestYaw: -0.38, rootZ: 0, wrL: 0, wrR: 0, shL: 2.19, elL: -1.93, armLz: 0.14, foreLz: 0.091, shR: 2.04, elR: -0.62, armRz: 1.234, foreRz: 0.091, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.363, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.325 }, 'linear'),
  keyframe(0.1, { rootX: 1.615, rootY: 0, rootRot: 0.215, spine: 0.162, head: -0.342, pelvisYaw: -0.768, chestYaw: -0.918, rootZ: 0, wrL: 0, wrR: 0, shL: 1.715, elL: -2.281, armLz: 0.094, foreLz: 0.124, shR: 2.047, elR: -0.655, armRz: 0.246, foreRz: 0.124, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.559, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.129 }, 'linear'),
  keyframe(0.18, { rootX: 0.808, rootY: 0, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.314, chestYaw: -0.204, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.166, foreLz: 0.063, shR: 2.076, elR: -1.781, armRz: 0.458, foreRz: 0.063, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.4, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.288 }, 'linear'),
])

const shAirHammer = makeClip('shAirHammer', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.219, spine: 0.165, head: -0.349, pelvisYaw: -0.314, chestYaw: -0.204, rootZ: 0, wrL: 0, wrR: 0, shL: 2.812, elL: -0.62, armLz: -0.118, foreLz: 0.063, shR: 2.847, elR: -0.62, armRz: 0.402, foreRz: 0.063, hipL: 1.284, kneeL: -1.359, footL: -0.098, hipLz: -0.397, hipR: 1.358, kneeR: -1.446, footR: -0.113, hipRz: 0.276 }, 'linear'),
  keyframe(0.055, { rootX: 1.346, rootY: -2.526, rootRot: 0.311, spine: 0.234, head: -0.51, pelvisYaw: -0.384, chestYaw: -0.25, rootZ: 0, wrL: 0, wrR: 0, shL: 1.533, elL: -0.62, armLz: -0.037, foreLz: 0.077, shR: 1.568, elR: -0.62, armRz: 0.382, foreRz: 0.077, hipL: 1.176, kneeL: -1.255, footL: -0.102, hipLz: -0.422, hipR: 1.287, kneeR: -1.376, footR: -0.116, hipRz: 0.254 }, 'linear'),
  keyframe(0.105, { rootX: 2.154, rootY: -10.605, rootRot: 0.446, spine: 0.337, head: -0.749, pelvisYaw: -0.419, chestYaw: -0.272, rootZ: 0, wrL: 0, wrR: 0, shL: 1.01, elL: -0.62, armLz: 0.014, foreLz: 0.084, shR: 1.045, elR: -0.62, armRz: 0.363, foreRz: 0.084, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.437, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.252 }, 'linear'),
  keyframe(0.2, { rootX: 1.077, rootY: -10.605, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.244, chestYaw: -0.159, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.135, foreLz: 0.049, shR: 2.076, elR: -1.781, armRz: 0.427, foreRz: 0.049, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.376, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.313 }, 'linear'),
])

const shSkyUpper = makeClip('shSkyUpper', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.279, spine: 0.21, head: -0.454, pelvisYaw: 0.663, chestYaw: 0.745, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: -0.254, foreLz: -0.124, shR: 1.761, elR: -2.506, armRz: -0.969, foreRz: -0.124, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.058, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.63 }, 'linear'),
  keyframe(0.05, { rootX: 1.077, rootY: 6.557, rootRot: 0.159, spine: 0.12, head: -0.245, pelvisYaw: -0.244, chestYaw: -0.368, rootZ: 0, wrL: 0, wrR: 0, shL: 1.704, elL: -2.323, armLz: 0.005, foreLz: 0.091, shR: 2.565, elR: -0.62, armRz: 0.437, foreRz: 0.091, hipL: 1.284, kneeL: -1.359, footL: -0.098, hipLz: -0.372, hipR: 1.108, kneeR: -1.202, footR: -0.123, hipRz: 0.309 }, 'linear'),
  keyframe(0.105, { rootX: 1.885, rootY: 8.459, rootRot: 0.238, spine: 0.179, head: -0.175, pelvisYaw: -0.733, chestYaw: -0.93, rootZ: 0, wrL: 0, wrR: 0, shL: 1.692, elL: -2.303, armLz: 0.128, foreLz: 0.124, shR: 2.894, elR: -0.733, armRz: 0.454, foreRz: 0.124, hipL: 2.02, kneeL: -2.193, footL: -0.225, hipLz: -0.557, hipR: 1.184, kneeR: -1.333, footR: -0.194, hipRz: 0.181 }, 'linear'),
  keyframe(0.195, { rootX: 1.346, rootY: 0, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.384, chestYaw: -0.25, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.198, foreLz: 0.077, shR: 2.286, elR: -0.979, armRz: 0.424, foreRz: 0.077, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.425, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.264 }, 'linear'),
  keyframe(0.255, { rootX: 0.808, rootY: 0, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.244, chestYaw: -0.159, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.135, foreLz: 0.049, shR: 2.076, elR: -1.781, armRz: 0.427, foreRz: 0.049, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.376, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.313 }, 'linear'),
])

const shDiveDrill = makeClip('shDiveDrill', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.259, spine: 0.195, head: -0.419, pelvisYaw: -0.489, chestYaw: -0.318, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.245, foreLz: 0.098, shR: 2.026, elR: -2.57, armRz: -0.85, foreRz: 0.098, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.461, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.227 }, 'linear'),
  keyframe(0.05, { rootX: 1.885, rootY: 59.024, rootRot: 0.895, spine: 0.675, head: -0.668, pelvisYaw: -0.314, chestYaw: -0.449, rootZ: 0, wrL: 0, wrR: 0, shL: 1.705, elL: -2.57, armLz: -0.705, foreLz: 0.112, shR: 1.289, elR: -0.62, armRz: 0.391, foreRz: 0.112, hipL: -1.846, kneeL: -0.181, footL: -2.635, hipLz: 0.118, hipR: -1.951, kneeR: -0.181, footR: -2.771, hipRz: 0.188 }, 'linear'),
  keyframe(0.1, { rootX: 3.769, rootY: 60.609, rootRot: 0.895, spine: 0.675, head: -0.639, pelvisYaw: 0.279, chestYaw: -0.202, rootZ: 0, wrL: 0, wrR: 0, shL: 1.804, elL: -2.57, armLz: -0.881, foreLz: 0.021, shR: 1.254, elR: -0.62, armRz: 0.222, foreRz: 0.021, hipL: -1.881, kneeL: -0.181, footL: -2.68, hipLz: 0.326, hipR: -1.951, kneeR: -0.181, footR: -2.771, hipRz: 0.396 }, 'linear'),
  keyframe(0.15, { rootX: 4.846, rootY: 62.171, rootRot: 0.895, spine: 0.675, head: -0.598, pelvisYaw: -0.419, chestYaw: -0.586, rootZ: 0, wrL: 0, wrR: 0, shL: 1.705, elL: -2.57, armLz: -0.677, foreLz: 0.124, shR: 1.254, elR: -0.62, armRz: 0.384, foreRz: 0.124, hipL: -1.916, kneeL: -0.181, footL: -2.726, hipLz: 0.082, hipR: -1.986, kneeR: -0.181, footR: -2.816, hipRz: 0.152 }, 'linear'),
  keyframe(0.24, { rootX: 6.192, rootY: -4.13, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.279, chestYaw: -0.182, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.151, foreLz: 0.056, shR: 2.076, elR: -1.781, armRz: 0.442, foreRz: 0.056, hipL: 0.502, kneeL: -0.621, footL: 0.06, hipLz: 0.197, hipR: -0.347, kneeR: -0.181, footR: 0.06, hipRz: 0.129 }, 'linear'),
])

const shAirBackfist = makeClip('shAirBackfist', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: -0.234, spine: -0.177, head: 0.445, pelvisYaw: 0.8, chestYaw: 0.767, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: -0.254, foreLz: -0.124, shR: 2.311, elR: -2.464, armRz: 0.981, foreRz: -0.124, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.01, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.678 }, 'linear'),
  keyframe(0.045, { rootX: -1.346, rootY: 0, rootRot: -0.355, spine: -0.268, head: 0.658, pelvisYaw: 0.8, chestYaw: 0.453, rootZ: 0, wrL: 0, wrR: 0, shL: 2.101, elL: -1.578, armLz: 0.043, foreLz: -0.124, shR: 2.005, elR: -0.62, armRz: -0.121, foreRz: -0.124, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.01, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.678 }, 'linear'),
  keyframe(0.12, { rootX: -0.808, rootY: 0, rootRot: 0.179, spine: 0.135, head: -0.28, pelvisYaw: 0.419, chestYaw: 0.272, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: -0.164, foreLz: -0.084, shR: 2.165, elR: -1.223, armRz: 0.059, foreRz: -0.084, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.144, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.545 }, 'linear'),
  keyframe(0.175, { rootX: 0.538, rootY: 0, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.244, chestYaw: -0.159, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.135, foreLz: 0.049, shR: 2.076, elR: -1.781, armRz: 0.427, foreRz: 0.049, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.376, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.313 }, 'linear'),
])

const shAirRush = makeClip('shAirRush', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.215, spine: 0.162, head: -0.342, pelvisYaw: -0.384, chestYaw: -0.25, rootZ: 0, wrL: 0, wrR: 0, shL: 2.124, elL: -1.679, armLz: 0.512, foreLz: 0.077, shR: 2.079, elR: -1.776, armRz: 0.138, foreRz: 0.077, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.425, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.264 }, 'linear'),
  keyframe(0.045, { rootX: 0.808, rootY: 0, rootRot: 0.232, spine: 0.175, head: -0.373, pelvisYaw: -0.593, chestYaw: -0.7, rootZ: 0, wrL: 0, wrR: 0, shL: 1.97, elL: -0.62, armLz: 0.577, foreLz: 0.124, shR: 1.719, elR: -2.309, armRz: 0.046, foreRz: 0.124, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.498, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.19 }, 'linear'),
  keyframe(0.095, { rootX: 1.346, rootY: 0, rootRot: 0.232, spine: 0.175, head: -0.373, pelvisYaw: 0.489, chestYaw: 0.632, rootZ: 0, wrL: 0, wrR: 0, shL: 1.704, elL: -2.323, armLz: -0.478, foreLz: -0.124, shR: 2.075, elR: -0.62, armRz: -0.437, foreRz: -0.124, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.119, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.569 }, 'linear'),
  keyframe(0.145, { rootX: 1.885, rootY: 0, rootRot: 0.252, spine: 0.19, head: -0.407, pelvisYaw: -0.524, chestYaw: -0.689, rootZ: 0, wrL: 0, wrR: 0, shL: 1.708, elL: -0.62, armLz: 0.735, foreLz: 0.124, shR: 1.692, elR: -2.303, armRz: 0.198, foreRz: 0.124, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.473, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.215 }, 'linear'),
  keyframe(0.195, { rootX: 2.423, rootY: 0, rootRot: 0.308, spine: 0.233, head: -0.506, pelvisYaw: -0.768, chestYaw: -0.953, rootZ: 0, wrL: 0, wrR: 0, shL: 1.652, elL: -2.281, armLz: 0.223, foreLz: 0.124, shR: 1.901, elR: -0.62, armRz: 0.384, foreRz: 0.124, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.559, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.129 }, 'linear'),
  keyframe(0.285, { rootX: 1.615, rootY: 0, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.279, chestYaw: -0.182, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.151, foreLz: 0.056, shR: 2.076, elR: -1.781, armRz: 0.442, foreRz: 0.056, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.388, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.3 }, 'linear'),
])

const shAirDash = makeClip('shAirDash', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.429, spine: 0.324, head: -0.718, pelvisYaw: 0.8, chestYaw: 1.081, rootZ: 0, wrL: 0, wrR: 0, shL: 2.111, elL: -1.471, armLz: 0.102, foreLz: -0.124, shR: 1.764, elR: -2.57, armRz: -1.5, foreRz: -0.124, hipL: 1.176, kneeL: -1.255, footL: -0.102, hipLz: -0.007, hipR: -0.572, kneeR: -0.181, footR: -0.979, hipRz: 0.542 }, 'linear'),
  keyframe(0.055, { rootX: 0.538, rootY: -2.972, rootRot: 0.478, spine: 0.36, head: -0.803, pelvisYaw: 0.8, chestYaw: 1.2, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: -0.254, foreLz: -0.124, shR: 0.27, elR: -2.57, armRz: 1.123, foreRz: -0.124, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.01, hipR: 0.422, kneeR: -1.272, footR: -1.105, hipRz: -0.7 }, 'linear'),
  keyframe(0.115, { rootX: 4.308, rootY: 0, rootRot: 0.378, spine: 0.285, head: -0.629, pelvisYaw: 0.314, chestYaw: 0.414, rootZ: 0, wrL: 0, wrR: 0, shL: 2.065, elL: -1.573, armLz: 0.019, foreLz: -0.105, shR: 2.202, elR: -2.57, armRz: -1.392, foreRz: -0.105, hipL: 1.285, kneeL: -1.394, footL: -0.142, hipLz: -0.18, hipR: -0.572, kneeR: -0.181, footR: -0.979, hipRz: 0.372 }, 'linear'),
  keyframe(0.165, { rootX: 7.269, rootY: 0, rootRot: 0.384, spine: 0.29, head: -0.639, pelvisYaw: -0.8, chestYaw: -1.012, rootZ: 0, wrL: 0, wrR: 0, shL: 1.652, elL: -2.281, armLz: 0.223, foreLz: 0.124, shR: 1.936, elR: -0.62, armRz: 0.384, foreRz: 0.124, hipL: 1.143, kneeL: -1.324, footL: -0.235, hipLz: -0.577, hipR: -0.572, kneeR: -0.181, footR: -0.979, hipRz: -0.018 }, 'linear'),
  keyframe(0.26, { rootX: 8.346, rootY: -2.972, rootRot: 0.279, spine: 0.21, head: -0.454, pelvisYaw: -0.593, chestYaw: -0.665, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.304, foreLz: 0.124, shR: 1.689, elR: -0.62, armRz: 0.488, foreRz: 0.124, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.498, hipR: 0.422, kneeR: -1.272, footR: -1.105, hipRz: -0.7 }, 'linear'),
  keyframe(0.32, { rootX: 7.269, rootY: -2.972, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.279, chestYaw: -0.182, rootZ: 0, wrL: 0, wrR: 0, shL: 2.166, elL: -1.945, armLz: 0.151, foreLz: 0.056, shR: 2.076, elR: -1.781, armRz: 0.442, foreRz: 0.056, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.388, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.3 }, 'linear'),
])

export const SHADOW_PUNCH_CLIPS: Record<string, Clip> = {
  shJab,
  shCross,
  shHook,
  shLiver,
  shDeathfist,
  shLowHammer,
  shEwgf,
  shChainRush,
  shSlipDual,
  shSpinBackfist,
  shFwdSpear,
  shBackEvade,
  shDownChin,
  shShoryu,
  shDfShoulder,
  shSuperman,
  shGaleJab,
  shDashHold,
  shPowerDashMax,
  shLowSlide,
  shAirSnapJab,
  shAirFgHook,
  shAirHammer,
  shSkyUpper,
  shDiveDrill,
  shAirBackfist,
  shAirRush,
  shAirDash,
}

const shFrontThrust = makeClip('shFrontThrust', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.05, spine: 0.038, head: -0.053, pelvisYaw: -0.489, chestYaw: -0.178, rootZ: 0, wrL: 0, wrR: 0, shL: 2.19, elL: -1.956, armLz: 0.335, foreLz: 0.07, shR: 2.001, elR: -1.817, armRz: 0.442, foreRz: 0.07, hipL: 0.227, kneeL: -0.339, footL: 0.06, hipLz: 0.682, hipR: 1.943, kneeR: -2.035, footR: -0.12, hipRz: 0.3 }, 'linear'),
  keyframe(0.065, { rootX: 0.808, rootY: -0.172, rootRot: -0.089, spine: -0.067, head: 0.191, pelvisYaw: -0.209, chestYaw: -0.346, rootZ: 0, wrL: 0, wrR: 0, shL: 2.226, elL: -1.959, armLz: 0.467, foreLz: 0.084, shR: 1.813, elR: -2.161, armRz: 0.676, foreRz: 0.084, hipL: 0.189, kneeL: -0.309, footL: 0.06, hipLz: 0.7, hipR: 1.651, kneeR: -0.181, footR: 1.211, hipRz: 0.031 }, 'linear'),
  keyframe(0.15, { rootX: 0.269, rootY: -0.143, rootRot: 0.02, spine: 0.015, head: 0, pelvisYaw: -0.244, chestYaw: -0.159, rootZ: 0, wrL: 0, wrR: 0, shL: 2.099, elL: -1.901, armLz: 0.102, foreLz: 0.049, shR: 2.041, elR: -1.781, armRz: 0.354, foreRz: 0.049, hipL: 0.202, kneeL: -0.31, footL: 0.06, hipLz: 0.459, hipR: 1.214, kneeR: -1.313, footR: -0.128, hipRz: 0.221 }, 'linear'),
])

const shStatureSweep = makeClip('shStatureSweep', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.248, spine: 0.187, head: -0.233, pelvisYaw: 0.8, chestYaw: 0.907, rootZ: 0, wrL: 0, wrR: 0, shL: -0.417, elL: -0.889, armLz: 0.622, foreLz: -0.124, shR: 1.926, elR: -1.851, armRz: -0.657, foreRz: -0.124, hipL: 0.824, kneeL: -1.115, footL: 0.06, hipLz: 0.127, hipR: 0.982, kneeR: -1.047, footR: -0.085, hipRz: -0.608 }, 'linear'),
  keyframe(0.06, { rootX: 0.808, rootY: -0.375, rootRot: -0.296, spine: -0.223, head: 0.654, pelvisYaw: -0.733, chestYaw: -0.058, rootZ: 0, wrL: 0, wrR: 0, shL: 2.071, elL: -1.816, armLz: 0.456, foreLz: 0.063, shR: 1.848, elR: -2.115, armRz: 1.218, foreRz: 0.063, hipL: 0.789, kneeL: -1.115, footL: 0.06, hipLz: -0.494, hipR: 0.91, kneeR: -0.181, footR: 0.948, hipRz: 0.495 }, 'linear'),
  keyframe(0.135, { rootX: 1.077, rootY: -2.649, rootRot: -0.248, spine: -0.187, head: 0.537, pelvisYaw: -0.8, chestYaw: -0.313, rootZ: 0, wrL: 0, wrR: 0, shL: 2.036, elL: -1.815, armLz: 0.533, foreLz: 0.119, shR: 1.8, elR: -2.16, armRz: 1.141, foreRz: 0.119, hipL: 0.68, kneeL: -0.941, footL: 0.06, hipLz: -0.42, hipR: 0.963, kneeR: -0.181, footR: 0.06, hipRz: -0.001 }, 'linear'),
  keyframe(0.205, { rootX: 0.538, rootY: -8.235, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.279, chestYaw: -0.112, rootZ: 0, wrL: 0, wrR: 0, shL: 2.075, elL: -1.837, armLz: 0.104, foreLz: 0.042, shR: 2.006, elR: -1.782, armRz: 0.382, foreRz: 0.042, hipL: 0.22, kneeL: -0.345, footL: 0.06, hipLz: 0.414, hipR: 0.714, kneeR: -0.791, footR: 0.06, hipRz: 0.26 }, 'linear'),
])

const shFlamingo = makeClip('shFlamingo', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.039, spine: 0.029, head: -0.035, pelvisYaw: -0.8, chestYaw: -0.453, rootZ: 0, wrL: 0, wrR: 0, shL: 2.145, elL: -1.781, armLz: 0.447, foreLz: 0.124, shR: 2.095, elR: -1.653, armRz: 0.871, foreRz: 0.124, hipL: 0.258, kneeL: -0.332, footL: 0.06, hipLz: 0.474, hipR: 1.442, kneeR: -1.881, footR: -0.57, hipRz: 0.7 }, 'linear'),
  keyframe(0.065, { rootX: 0.538, rootY: 0.098, rootRot: -0.154, spine: -0.116, head: 0.338, pelvisYaw: -0.384, chestYaw: 0.065, rootZ: 0, wrL: 0, wrR: 0, shL: 2.127, elL: -1.641, armLz: 0.272, foreLz: 0.014, shR: 1.696, elR: -1.886, armRz: 0.809, foreRz: 0.014, hipL: 0.261, kneeL: -0.371, footL: 0.06, hipLz: 0.615, hipR: 1.864, kneeR: -0.533, footR: 0.06, hipRz: 0.7 }, 'linear'),
  keyframe(0.125, { rootX: 1.077, rootY: -0.104, rootRot: -0.275, spine: -0.207, head: 0.587, pelvisYaw: 0.349, chestYaw: 0.471, rootZ: 0, wrL: 0, wrR: 0, shL: 2.077, elL: -1.432, armLz: 0.045, foreLz: -0.119, shR: 1.734, elR: -1.997, armRz: 0.708, foreRz: -0.119, hipL: 0.222, kneeL: -0.343, footL: 0.06, hipLz: 0.7, hipR: 2.28, kneeR: -0.181, footR: 0.06, hipRz: 0.333 }, 'linear'),
  keyframe(0.215, { rootX: 0.538, rootY: -0.203, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.175, chestYaw: -0.113, rootZ: 0, wrL: 0, wrR: 0, shL: 2.086, elL: -1.771, armLz: 0.074, foreLz: 0.035, shR: 1.975, elR: -1.746, armRz: 0.39, foreRz: 0.035, hipL: 0.218, kneeL: -0.309, footL: 0.06, hipLz: 0.374, hipR: 1.341, kneeR: -1.555, footR: -0.278, hipRz: 0.457 }, 'linear'),
])

const shBlackWing = makeClip('shBlackWing', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.196, spine: 0.148, head: -0.243, pelvisYaw: -0.628, chestYaw: -0.164, rootZ: 0, wrL: 0, wrR: 0, shL: -0.565, elL: -0.62, armLz: 0.598, foreLz: 0.077, shR: -0.435, elR: -0.62, armRz: -0.299, foreRz: 0.077, hipL: 0.59, kneeL: -0.9, footL: 0.06, hipLz: 0.7, hipR: 0.747, kneeR: -1.01, footR: 0.06, hipRz: 0.7 }, 'linear'),
  keyframe(0.085, { rootX: 1.346, rootY: 5.629, rootRot: -0.077, spine: -0.058, head: 0.169, pelvisYaw: 0.628, chestYaw: 0.723, rootZ: 0, wrL: 0, wrR: 0, shL: 0.073, elL: -1.034, armLz: 0.708, foreLz: -0.124, shR: 2.11, elR: -1.362, armRz: 0.332, foreRz: -0.124, hipL: 0.181, kneeL: -1.159, footL: -1.271, hipLz: 0.7, hipR: 2.067, kneeR: -1.813, footR: 0.331, hipRz: 0.7 }, 'linear'),
  keyframe(0.16, { rootX: 2.692, rootY: 2.391, rootRot: -0.273, spine: -0.206, head: 0.549, pelvisYaw: -0.489, chestYaw: 0.101, rootZ: 0, wrL: 0, wrR: 0, shL: 2.04, elL: -1.468, armLz: 0.357, foreLz: 0.014, shR: 1.914, elR: -2.095, armRz: 1.28, foreRz: 0.014, hipL: -0.133, kneeL: -0.682, footL: -1.059, hipLz: 0.238, hipR: 2.062, kneeR: -0.181, footR: 1.746, hipRz: 0.093 }, 'linear'),
  keyframe(0.265, { rootX: 2.154, rootY: -0.544, rootRot: 0.159, spine: 0.12, head: -0.175, pelvisYaw: -0.279, chestYaw: -0.182, rootZ: 0, wrL: 0, wrR: 0, shL: 1.212, elL: -1.657, armLz: -0.913, foreLz: 0.056, shR: 1.94, elR: -1.746, armRz: 0.434, foreRz: 0.056, hipL: -0.289, kneeL: -0.28, footL: 0.06, hipLz: 0.124, hipR: 0.638, kneeR: -0.593, footR: 0.06, hipRz: 0.213 }, 'linear'),
])

const shBacklash = makeClip('shBacklash', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.047, spine: 0.036, head: -0.049, pelvisYaw: 0.8, chestYaw: 1.012, rootZ: 0, wrL: 0, wrR: 0, shL: -0.416, elL: -0.62, armLz: 0.633, foreLz: -0.124, shR: 1.961, elR: -1.629, armRz: -0.839, foreRz: -0.124, hipL: 0.254, kneeL: -0.453, footL: 0.06, hipLz: -0.47, hipR: 0.872, kneeR: -1.497, footR: -0.813, hipRz: -0.7 }, 'linear'),
  keyframe(0.08, { rootX: 0.269, rootY: -0.484, rootRot: -0.028, spine: -0.021, head: 0.035, pelvisYaw: 0.8, chestYaw: 1.2, rootZ: 0, wrL: 0, wrR: 0, shL: 1.888, elL: -1.99, armLz: -1.5, foreLz: -0.124, shR: 1.884, elR: -1.885, armRz: -1.353, foreRz: -0.124, hipL: -0.088, kneeL: -0.181, footL: 0.06, hipLz: 0.7, hipR: 0.2, kneeR: -1.603, footR: -1.824, hipRz: 0.7 }, 'linear'),
  keyframe(0.155, { rootX: 0.538, rootY: -0.754, rootRot: -0.148, spine: -0.112, head: 0.292, pelvisYaw: 0.8, chestYaw: 1.2, rootZ: 0, wrL: 0, wrR: 0, shL: 1.911, elL: -1.46, armLz: 0.241, foreLz: -0.124, shR: 1.799, elR: -2.053, armRz: 0.671, foreRz: -0.124, hipL: -0.053, kneeL: -0.181, footL: 0.06, hipLz: 0.13, hipR: 1.833, kneeR: -0.474, footR: 1.067, hipRz: 0.7 }, 'linear'),
  keyframe(0.225, { rootX: 1.077, rootY: -0.154, rootRot: -0.313, spine: -0.236, head: 0.651, pelvisYaw: 0.8, chestYaw: 1.2, rootZ: 0, wrL: 0, wrR: 0, shL: 2.073, elL: -1.508, armLz: 0.009, foreLz: -0.124, shR: 1.922, elR: -2.081, armRz: 0.828, foreRz: -0.124, hipL: 0.3, kneeL: -0.181, footL: 0.06, hipLz: 0.7, hipR: 2.132, kneeR: -0.181, footR: 1.836, hipRz: 0.541 }, 'linear'),
  keyframe(0.32, { rootX: 0.404, rootY: -0.484, rootRot: 0.02, spine: 0.015, head: 0, pelvisYaw: 0.8, chestYaw: 1.2, rootZ: 0, wrL: 0, wrR: 0, shL: 2.07, elL: -1.87, armLz: -0.261, foreLz: -0.124, shR: 2.01, elR: -1.748, armRz: 0.011, foreRz: -0.124, hipL: 0.224, kneeL: -0.341, footL: 0.06, hipLz: 0.7, hipR: 0.645, kneeR: -0.706, footR: 0.06, hipRz: 0.7 }, 'linear'),
])

const shAxeCrescent = makeClip('shAxeCrescent', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.059, spine: 0.044, head: -0.036, pelvisYaw: -0.768, chestYaw: -0.325, rootZ: 0, wrL: 0, wrR: 0, shL: 2.111, elL: -1.782, armLz: 0.447, foreLz: 0.119, shR: 2.031, elR: -1.577, armRz: 0.757, foreRz: 0.119, hipL: 0.263, kneeL: -0.368, footL: 0.06, hipLz: 0.512, hipR: 1.931, kneeR: -1.886, footR: 0.059, hipRz: 0.532 }, 'linear'),
  keyframe(0.075, { rootX: 0.538, rootY: -0.203, rootRot: -0.079, spine: -0.059, head: 0.173, pelvisYaw: -0.489, chestYaw: -0.178, rootZ: 0, wrL: 0, wrR: 0, shL: 2.1, elL: -1.573, armLz: 0.413, foreLz: 0.07, shR: 1.692, elR: -1.907, armRz: 0.898, foreRz: 0.07, hipL: 0.226, kneeL: -0.34, footL: 0.06, hipLz: 0.592, hipR: 2.36, kneeR: -0.181, footR: 0.06, hipRz: 0.633 }, 'linear'),
  keyframe(0.14, { rootX: 1.077, rootY: -0.474, rootRot: -0.179, spine: -0.135, head: 0.384, pelvisYaw: -0.209, chestYaw: -0.031, rootZ: 0, wrL: 0, wrR: 0, shL: 2.008, elL: -1.434, armLz: 0.303, foreLz: 0.021, shR: 1.778, elR: -2.072, armRz: 1.077, foreRz: 0.021, hipL: 0.183, kneeL: -0.275, footL: 0.06, hipLz: 0.459, hipR: 2.9, kneeR: -0.181, footR: 0.06, hipRz: 0.119 }, 'linear'),
  keyframe(0.21, { rootX: 1.077, rootY: 2.375, rootRot: 0.156, spine: 0.118, head: -0.169, pelvisYaw: 0.384, chestYaw: 0.04, rootZ: 0, wrL: 0, wrR: 0, shL: 2.191, elL: -1.716, armLz: 0.21, foreLz: -0.035, shR: 1.657, elR: -2.018, armRz: 0.236, foreRz: -0.035, hipL: 0.432, kneeL: -0.732, footL: 0.06, hipLz: -0.005, hipR: 1.349, kneeR: -0.181, footR: 0.819, hipRz: 0.309 }, 'linear'),
  keyframe(0.31, { rootX: 0, rootY: 3.946, rootRot: 0.179, spine: 0.135, head: -0.175, pelvisYaw: 0.175, chestYaw: 0.113, rootZ: 0, wrL: 0, wrR: 0, shL: 1.17, elL: -1.687, armLz: -1.099, foreLz: -0.035, shR: 1.878, elR: -1.677, armRz: 0.159, foreRz: -0.035, hipL: -0.281, kneeL: -0.302, footL: 0.06, hipLz: 0.144, hipR: 0.638, kneeR: -0.593, footR: 0.06, hipRz: 0.304 }, 'linear'),
])

const shUpFlashKick = makeClip('shUpFlashKick', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.336, spine: 0.253, head: -0.383, pelvisYaw: -0.419, chestYaw: -0.133, rootZ: 0, wrL: 0, wrR: 0, shL: -0.527, elL: -0.62, armLz: 0.488, foreLz: 0.056, shR: -0.452, elR: -0.629, armRz: -0.329, foreRz: 0.056, hipL: 0.867, kneeL: -1.096, footL: 0.06, hipLz: 0.289, hipR: 0.798, kneeR: -0.98, footR: 0.06, hipRz: 0.458 }, 'linear'),
  keyframe(0.055, { rootX: 1.077, rootY: 10.143, rootRot: -0.413, spine: -0.312, head: 0.137, pelvisYaw: -0.244, chestYaw: 0.016, rootZ: 0, wrL: 0, wrR: 0, shL: -1.293, elL: -0.738, armLz: 0.684, foreLz: 0.014, shR: -1.204, elR: -0.981, armRz: -0.622, foreRz: 0.014, hipL: 1.285, kneeL: -1.394, footL: -0.142, hipLz: -0.41, hipR: 2.49, kneeR: -0.697, footR: 0.06, hipRz: 0.159 }, 'linear'),
  keyframe(0.115, { rootX: 3.231, rootY: 13.037, rootRot: -0.895, spine: -0.675, head: 0, pelvisYaw: 0.419, chestYaw: 0.552, rootZ: 0, wrL: 0, wrR: 0, shL: -0.796, elL: -1.436, armLz: 0.14, foreLz: -0.124, shR: -0.831, elR: -1.471, armRz: -0.702, foreRz: -0.124, hipL: 1.395, kneeL: -1.568, footL: -0.225, hipLz: -0.149, hipR: 2.969, kneeR: -0.181, footR: 2.925, hipRz: 0.338 }, 'linear'),
  keyframe(0.21, { rootX: 2.154, rootY: 5.827, rootRot: 0.179, spine: 0.135, head: -0.21, pelvisYaw: -0.175, chestYaw: -0.113, rootZ: 0, wrL: 0, wrR: 0, shL: 2.093, elL: -1.743, armLz: 0.055, foreLz: 0.035, shR: 2.019, elR: -1.679, armRz: 0.409, foreRz: 0.035, hipL: 1.104, kneeL: -1.15, footL: -0.06, hipLz: -0.236, hipR: 1.939, kneeR: -2.01, footR: -0.092, hipRz: 0.169 }, 'linear'),
  keyframe(0.28, { rootX: 1.077, rootY: -5.201, rootRot: 0.119, spine: 0.09, head: -0.14, pelvisYaw: -0.244, chestYaw: -0.159, rootZ: 0, wrL: 0, wrR: 0, shL: 2.081, elL: -1.804, armLz: 0.113, foreLz: 0.049, shR: 1.975, elR: -1.748, armRz: 0.397, foreRz: 0.049, hipL: 0.436, kneeL: -0.619, footL: 0.06, hipLz: 0.357, hipR: 0.645, kneeR: -0.753, footR: 0.06, hipRz: 0.316 }, 'linear'),
])

const shBackCounterThrust = makeClip('shBackCounterThrust', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: -0.215, spine: -0.162, head: 0.444, pelvisYaw: 0.8, chestYaw: 0.767, rootZ: 0, wrL: 0, wrR: 0, shL: 2.161, elL: -1.922, armLz: 0.015, foreLz: -0.124, shR: 1.892, elR: -2.231, armRz: 0.394, foreRz: -0.124, hipL: 0.393, kneeL: -0.523, footL: 0.06, hipLz: -0.069, hipR: 2.159, kneeR: -2.13, footR: 0.037, hipRz: 0.7 }, 'linear'),
  keyframe(0.055, { rootX: 0.538, rootY: 0.86, rootRot: -0.416, spine: -0.314, head: 0.833, pelvisYaw: 0.8, chestYaw: 0.732, rootZ: 0, wrL: 0, wrR: 0, shL: 2.206, elL: -1.851, armLz: -0.026, foreLz: -0.124, shR: 1.851, elR: -2.243, armRz: 0.545, foreRz: -0.124, hipL: 0.465, kneeL: -0.627, footL: 0.06, hipLz: -0.196, hipR: 1.748, kneeR: -0.181, footR: 1.337, hipRz: 0.385 }, 'linear'),
  keyframe(0.14, { rootX: 1.346, rootY: -0.617, rootRot: -0.237, spine: -0.179, head: 0.484, pelvisYaw: 0.733, chestYaw: 0.407, rootZ: 0, wrL: 0, wrR: 0, shL: 2.136, elL: -1.85, armLz: -0.079, foreLz: -0.124, shR: 1.913, elR: -2.258, armRz: 0.463, foreRz: -0.124, hipL: 0.322, kneeL: -0.453, footL: 0.06, hipLz: -0.011, hipR: 1.646, kneeR: -2.011, footR: -0.474, hipRz: 0.7 }, 'linear'),
  keyframe(0.205, { rootX: 2.692, rootY: -1.317, rootRot: 0.04, spine: 0.03, head: -0.035, pelvisYaw: -0.209, chestYaw: -0.136, rootZ: 0, wrL: 0, wrR: 0, shL: 2.075, elL: -1.837, armLz: 0.104, foreLz: 0.042, shR: 2.006, elR: -1.782, armRz: 0.382, foreRz: 0.042, hipL: 0.221, kneeL: -0.344, footL: 0.06, hipLz: 0.508, hipR: 0.749, kneeR: -0.826, footR: 0.06, hipRz: 0.281 }, 'linear'),
])

const shMeteorHeel = makeClip('shMeteorHeel', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.313, spine: 0.236, head: -0.243, pelvisYaw: -0.593, chestYaw: -0.141, rootZ: 0, wrL: 0, wrR: 0, shL: -1.321, elL: -0.74, armLz: 0.773, foreLz: 0.07, shR: 2.124, elR: -0.837, armRz: 0.772, foreRz: 0.07, hipL: 0.822, kneeL: -1.008, footL: -0.242, hipLz: -0.7, hipR: 2.606, kneeR: -2.574, footR: 0.042, hipRz: 0.7 }, 'linear'),
  keyframe(0.06, { rootX: 1.346, rootY: 0.182, rootRot: -0.251, spine: -0.189, head: 0.682, pelvisYaw: -0.244, chestYaw: -0.298, rootZ: 0, wrL: 0, wrR: 0, shL: 2.151, elL: -0.947, armLz: 0.546, foreLz: 0.077, shR: -0.8, elR: -2.081, armRz: -1.24, foreRz: 0.077, hipL: -0.175, kneeL: -0.677, footL: -1.108, hipLz: 0.324, hipR: 1.173, kneeR: -0.181, footR: 0.589, hipRz: 0.178 }, 'linear'),
  keyframe(0.125, { rootX: 2.154, rootY: 2.042, rootRot: -0.195, spine: -0.147, head: 0.62, pelvisYaw: 0.209, chestYaw: -0.073, rootZ: 0, wrL: 0, wrR: 0, shL: 2.106, elL: -1.086, armLz: 0.336, foreLz: 0, shR: -0.58, elR: -2.137, armRz: 1.5, foreRz: 0, hipL: -0.174, kneeL: -0.778, footL: -1.237, hipLz: 0.411, hipR: 0.875, kneeR: -0.181, footR: 0.202, hipRz: 0.248 }, 'linear'),
  keyframe(0.225, { rootX: 1.346, rootY: -1.017, rootRot: 0.159, spine: 0.12, head: -0.14, pelvisYaw: -0.175, chestYaw: -0.113, rootZ: 0, wrL: 0, wrR: 0, shL: 2.093, elL: -1.743, armLz: 0.055, foreLz: 0.035, shR: 2.019, elR: -1.679, armRz: 0.374, foreRz: 0.035, hipL: 0.783, kneeL: -0.871, footL: -0.114, hipLz: -0.386, hipR: 1.107, kneeR: -1.205, footR: -0.126, hipRz: 0.294 }, 'linear'),
])

const shTornado540 = makeClip('shTornado540', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.153, spine: 0.116, head: -0.136, pelvisYaw: 0.8, chestYaw: 1.151, rootZ: 0, wrL: 0, wrR: 0, shL: -0.46, elL: -0.637, armLz: 0.583, foreLz: -0.124, shR: 1.966, elR: -1.595, armRz: -0.827, foreRz: -0.124, hipL: 0.75, kneeL: -0.94, footL: -0.247, hipLz: -0.249, hipR: 1.012, kneeR: -1.422, footR: -0.533, hipRz: -0.7 }, 'linear'),
  keyframe(0.055, { rootX: 0.808, rootY: -0.978, rootRot: -0.155, spine: -0.117, head: 0.174, pelvisYaw: 0.8, chestYaw: 1.2, rootZ: 0, wrL: 0, wrR: 0, shL: 1.906, elL: -1.975, armLz: -1.5, foreLz: -0.124, shR: 1.912, elR: -1.854, armRz: -1.471, foreRz: -0.124, hipL: -0.26, kneeL: -0.42, footL: -0.883, hipLz: 0.7, hipR: 0.509, kneeR: -2.079, footR: -2.041, hipRz: 0.7 }, 'linear'),
  keyframe(0.115, { rootX: 1.615, rootY: -1.703, rootRot: -0.27, spine: -0.203, head: 0.603, pelvisYaw: 0.8, chestYaw: 1.2, rootZ: 0, wrL: 0, wrR: 0, shL: 1.915, elL: -1.382, armLz: 0.221, foreLz: -0.124, shR: 1.816, elR: -2.085, armRz: 0.791, foreRz: -0.124, hipL: -0.225, kneeL: -0.419, footL: -0.838, hipLz: -0.017, hipR: 1.784, kneeR: -0.181, footR: 1.385, hipRz: 0.7 }, 'linear'),
  keyframe(0.175, { rootX: 2.423, rootY: -2.038, rootRot: -0.372, spine: -0.281, head: 0.789, pelvisYaw: 0.8, chestYaw: 1.2, rootZ: 0, wrL: 0, wrR: 0, shL: 2.047, elL: -1.401, armLz: -0.004, foreLz: -0.124, shR: 1.931, elR: -2.109, armRz: 0.903, foreRz: -0.124, hipL: 0.599, kneeL: -0.349, footL: 0.326, hipLz: 0.7, hipR: 2.01, kneeR: -0.181, footR: 1.678, hipRz: 0.455 }, 'linear'),
  keyframe(0.27, { rootX: 1.615, rootY: -1.16, rootRot: -0.237, spine: -0.179, head: 0.518, pelvisYaw: 0.8, chestYaw: 1.2, rootZ: 0, wrL: 0, wrR: 0, shL: 2.076, elL: -1.657, armLz: -0.307, foreLz: -0.124, shR: 1.895, elR: -2.064, armRz: 0.683, foreRz: -0.124, hipL: 0.685, kneeL: -0.854, footL: -0.22, hipLz: 0.7, hipR: 1.491, kneeR: -1.602, footR: -0.144, hipRz: -0.7 }, 'linear'),
  keyframe(0.34, { rootX: 1.077, rootY: -2.501, rootRot: 0.139, spine: 0.105, head: -0.175, pelvisYaw: 0.8, chestYaw: 1.2, rootZ: 0, wrL: 0, wrR: 0, shL: 2.075, elL: -1.837, armLz: -0.269, foreLz: -0.124, shR: 2.01, elR: -1.748, armRz: 0.011, foreRz: -0.124, hipL: 0.609, kneeL: -0.722, footL: -0.147, hipLz: 0.603, hipR: 0.93, kneeR: -1.024, footR: -0.122, hipRz: 0.7 }, 'linear'),
])

const shUpScissor = makeClip('shUpScissor', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.218, spine: 0.164, head: -0.245, pelvisYaw: -0.384, chestYaw: -0.11, rootZ: 0, wrL: 0, wrR: 0, shL: -0.549, elL: -0.641, armLz: 0.614, foreLz: 0.049, shR: 2.019, elR: -1.681, armRz: 0.488, foreRz: 0.049, hipL: 2.163, kneeL: -2.502, footL: -0.44, hipLz: -0.226, hipR: 0.758, kneeR: -0.915, footR: -0.203, hipRz: 0.405 }, 'linear'),
  keyframe(0.055, { rootX: 0.808, rootY: 5.132, rootRot: -0.278, spine: -0.21, head: 0.626, pelvisYaw: 0.314, chestYaw: -0.005, rootZ: 0, wrL: 0, wrR: 0, shL: 1.784, elL: -2.1, armLz: 0.813, foreLz: -0.021, shR: 2.065, elR: -1.575, armRz: 0.257, foreRz: -0.021, hipL: 2.185, kneeL: -0.181, footL: 1.905, hipLz: -0.03, hipR: 1.034, kneeR: -1.102, footR: -0.088, hipRz: 0.485 }, 'linear'),
  keyframe(0.12, { rootX: 1.346, rootY: 8.695, rootRot: -0.318, spine: -0.24, head: 0.732, pelvisYaw: -0.209, chestYaw: 0.038, rootZ: 0, wrL: 0, wrR: 0, shL: 2.103, elL: -1.538, armLz: 0.273, foreLz: 0.007, shR: 1.848, elR: -2.152, armRz: 0.942, foreRz: 0.007, hipL: 1.179, kneeL: -1.359, footL: -0.235, hipLz: -0.318, hipR: 2.582, kneeR: -2.515, footR: 0.088, hipRz: 0.7 }, 'linear'),
  keyframe(0.175, { rootX: 2.154, rootY: 1.759, rootRot: -0.415, spine: -0.313, head: 0.937, pelvisYaw: -0.384, chestYaw: 0.03, rootZ: 0, wrL: 0, wrR: 0, shL: 2.082, elL: -1.402, armLz: 0.394, foreLz: 0.021, shR: 1.865, elR: -2.146, armRz: 1.202, foreRz: 0.021, hipL: -0.129, kneeL: -0.75, footL: -1.143, hipLz: 0.375, hipR: 2.464, kneeR: -0.181, footR: 2.268, hipRz: 0.058 }, 'linear'),
  keyframe(0.265, { rootX: 1.077, rootY: -1.44, rootRot: 0.159, spine: 0.12, head: -0.175, pelvisYaw: -0.244, chestYaw: -0.159, rootZ: 0, wrL: 0, wrR: 0, shL: 2.091, elL: -1.738, armLz: 0.1, foreLz: 0.049, shR: 2.015, elR: -1.713, armRz: 0.403, foreRz: 0.049, hipL: 0.677, kneeL: -0.802, footL: -0.162, hipLz: -0.339, hipR: 1.036, kneeR: -1.133, footR: -0.126, hipRz: 0.313 }, 'linear'),
])

const shDiveDrillKick = makeClip('shDiveDrillKick', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.273, spine: 0.206, head: -0.242, pelvisYaw: -0.559, chestYaw: -0.119, rootZ: 0, wrL: 0, wrR: 0, shL: -0.703, elL: -0.62, armLz: 0.623, foreLz: 0.063, shR: -0.616, elR: -0.62, armRz: -0.307, foreRz: 0.063, hipL: 0.822, kneeL: -1.01, footL: -0.245, hipLz: -0.651, hipR: 2.195, kneeR: -2.258, footR: -0.082, hipRz: 0.666 }, 'linear'),
  keyframe(0.06, { rootX: 4.308, rootY: 13.958, rootRot: -0.511, spine: -0.386, head: 0.656, pelvisYaw: -0.314, chestYaw: 0.005, rootZ: 0, wrL: 0, wrR: 0, shL: -1.181, elL: -0.636, armLz: 0.485, foreLz: 0.021, shR: -1.251, elR: -0.637, armRz: -0.392, foreRz: 0.021, hipL: -0.396, kneeL: -1.554, footL: -2.535, hipLz: 0.202, hipR: 1.084, kneeR: -0.181, footR: 0.06, hipRz: 0.03 }, 'linear'),
  keyframe(0.115, { rootX: 7.269, rootY: 12.54, rootRot: -0.549, spine: -0.414, head: 0.76, pelvisYaw: -0.8, chestYaw: -1.2, rootZ: 0, wrL: 0, wrR: 0, shL: -1.149, elL: -0.701, armLz: 0.804, foreLz: 0.124, shR: -1.183, elR: -0.701, armRz: -0.246, foreRz: 0.124, hipL: -0.381, kneeL: -1.637, footL: -2.624, hipLz: -0.01, hipR: 1.049, kneeR: -0.181, footR: 0.06, hipRz: -0.087 }, 'linear'),
  keyframe(0.17, { rootX: 9.154, rootY: 12.869, rootRot: -0.535, spine: -0.403, head: 0.8, pelvisYaw: -0.209, chestYaw: -0.276, rootZ: 0, wrL: 0, wrR: 0, shL: -1.149, elL: -0.667, armLz: 0.612, foreLz: 0.07, shR: -1.218, elR: -0.632, armRz: -0.298, foreRz: 0.07, hipL: -0.39, kneeL: -1.522, footL: -2.487, hipLz: 0.24, hipR: 1.058, kneeR: -0.181, footR: 0.06, hipRz: 0.031 }, 'linear'),
  keyframe(0.265, { rootX: 7, rootY: -3.852, rootRot: 0.139, spine: 0.105, head: -0.14, pelvisYaw: -0.244, chestYaw: -0.159, rootZ: 0, wrL: 0, wrR: 0, shL: -0.52, elL: -0.666, armLz: 0.492, foreLz: 0.049, shR: 1.975, elR: -1.748, armRz: 0.397, foreRz: 0.049, hipL: -0.289, kneeL: -0.28, footL: 0.06, hipLz: 0.137, hipR: 0.602, kneeR: -0.488, footR: 0.06, hipRz: 0.189 }, 'linear'),
])

const shDashSlashKick = makeClip('shDashSlashKick', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.529, spine: 0.399, head: -0.486, pelvisYaw: -0.593, chestYaw: -0.072, rootZ: 0, wrL: 0, wrR: 0, shL: -0.081, elL: -1.055, armLz: 0.518, foreLz: 0.056, shR: -0.267, elR: -1.417, armRz: 0.715, foreRz: 0.056, hipL: 1.004, kneeL: -1.169, footL: 0.06, hipLz: 0.116, hipR: -0.464, kneeR: -0.354, footR: -1.063, hipRz: 0.069 }, 'linear'),
  keyframe(0.095, { rootX: 2.423, rootY: 4.815, rootRot: 0.404, spine: 0.305, head: -0.471, pelvisYaw: -0.384, chestYaw: 0.169, rootZ: 0, wrL: 0, wrR: 0, shL: 2.185, elL: -1.749, armLz: 0.36, foreLz: -0.007, shR: -0.644, elR: -1.248, armRz: -1.026, foreRz: -0.007, hipL: -0.716, kneeL: -0.181, footL: -1.166, hipLz: 0.148, hipR: 1.921, kneeR: -2.075, footR: -0.2, hipRz: 0.356 }, 'linear'),
  keyframe(0.145, { rootX: 5.654, rootY: 27.295, rootRot: -0.397, spine: -0.299, head: 0.729, pelvisYaw: 0.244, chestYaw: 0.613, rootZ: 0, wrL: 0, wrR: 0, shL: 2.144, elL: -1.509, armLz: 0.12, foreLz: -0.124, shR: 1.749, elR: -0.62, armRz: 1.079, foreRz: -0.124, hipL: -0.42, kneeL: -1.644, footL: -2.683, hipLz: 0.308, hipR: 1.573, kneeR: -0.181, footR: 1.11, hipRz: 0.244 }, 'linear'),
  keyframe(0.2, { rootX: 7.808, rootY: 25.284, rootRot: -0.332, spine: -0.251, head: 0.687, pelvisYaw: 0.489, chestYaw: 0.003, rootZ: 0, wrL: 0, wrR: 0, shL: -0.759, elL: -1.197, armLz: -0.646, foreLz: -0.035, shR: 1.685, elR: -0.62, armRz: 0.36, foreRz: -0.035, hipL: -0.381, kneeL: -1.607, footL: -2.585, hipLz: 0.459, hipR: 1.713, kneeR: -0.181, footR: 1.291, hipRz: 0.276 }, 'linear'),
  keyframe(0.295, { rootX: 10.769, rootY: -4.402, rootRot: 0.308, spine: 0.233, head: -0.402, pelvisYaw: -0.314, chestYaw: -0.449, rootZ: 0, wrL: 0, wrR: 0, shL: 2.085, elL: -1.716, armLz: 0.564, foreLz: 0.112, shR: -0.903, elR: -0.62, armRz: 0.978, foreRz: 0.112, hipL: -0.291, kneeL: -0.351, footL: 0.06, hipLz: 0.138, hipR: 0.744, kneeR: -0.627, footR: 0.06, hipRz: 0.134 }, 'linear'),
  keyframe(0.37, { rootX: 9.692, rootY: -9.242, rootRot: 0.06, spine: 0.045, head: -0.07, pelvisYaw: -0.244, chestYaw: -0.159, rootZ: 0, wrL: 0, wrR: 0, shL: 2.106, elL: -1.816, armLz: 0.358, foreLz: 0.049, shR: 2.071, elR: -1.816, armRz: -0.135, foreRz: 0.049, hipL: 0.257, kneeL: -0.377, footL: 0.06, hipLz: 0.478, hipR: 0.643, kneeR: -0.72, footR: 0.06, hipRz: 0.321 }, 'linear'),
])

export const SHADOW_KICK_CLIPS: Record<string, Clip> = {
  shFrontThrust,
  shStatureSweep,
  shFlamingo,
  shBlackWing,
  shBacklash,
  shAxeCrescent,
  shUpFlashKick,
  shBackCounterThrust,
  shMeteorHeel,
  shTornado540,
  shUpScissor,
  shDiveDrillKick,
  shDashSlashKick,
}

const smIdleCombat = makeClip('smIdleCombat', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.117, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.92, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.646, kneeL: -0.985, footL: 0.06, hipLz: -0.326, hipR: 0.314, kneeR: -1.033, footR: 0.06, hipRz: -0.364 }, 'linear'),
  keyframe(0.22, { rootX: 0.589, rootY: 3.063, rootRot: 0.191, spine: 0.144, head: -0.335, pelvisYaw: -0.559, chestYaw: -0.503, rootZ: 0, wrL: 0, wrR: 0, shL: 2.15, elL: -2.056, armLz: 1.057, foreLz: 0.124, shR: 1.862, elR: -2.42, armRz: 0.946, foreRz: 0.124, hipL: 0.747, kneeL: -1.236, footL: 0.06, hipLz: -0.424, hipR: 0.396, kneeR: -1.288, footR: 0.06, hipRz: -0.392 }, 'linear'),
  keyframe(0.48, { rootX: -0.118, rootY: -0.471, rootRot: 0.1, spine: 0.076, head: -0.147, pelvisYaw: -0.384, chestYaw: -0.319, rootZ: 0, wrL: 0, wrR: 0, shL: 2.104, elL: -2.151, armLz: 0.748, foreLz: 0.091, shR: 1.981, elR: -2.559, armRz: 0.623, foreRz: 0.091, hipL: 0.63, kneeL: -0.939, footL: 0.06, hipLz: -0.285, hipR: 0.294, kneeR: -0.983, footR: 0.06, hipRz: -0.334 }, 'linear'),
  keyframe(0.72, { rootX: -0.471, rootY: 2.28, rootRot: 0.17, spine: 0.129, head: -0.285, pelvisYaw: -0.489, chestYaw: -0.44, rootZ: 0, wrL: 0, wrR: 0, shL: 2.109, elL: -2.07, armLz: 0.968, foreLz: 0.122, shR: 1.902, elR: -2.467, armRz: 0.854, foreRz: 0.122, hipL: 0.758, kneeL: -1.153, footL: 0.06, hipLz: -0.325, hipR: 0.399, kneeR: -1.175, footR: 0.06, hipRz: -0.411 }, 'linear'),
  keyframe(1, { rootX: 0, rootY: 0, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.117, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.92, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.646, kneeL: -0.985, footL: 0.06, hipLz: -0.326, hipR: 0.314, kneeR: -1.033, footR: 0.06, hipRz: -0.364 }, 'linear'),
], true)
smIdleCombat.interpolation = 'monotone'

const smRunForward = makeClip('smRunForward', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.391, spine: 0.295, head: -0.592, pelvisYaw: -0.279, chestYaw: -0.426, rootZ: 0, wrL: 0, wrR: 0, shL: -0.274, elL: -2.129, armLz: 0.776, foreLz: 0.105, shR: 1.912, elR: -1.955, armRz: 0.71, foreRz: 0.105, hipL: 0.863, kneeL: -1.133, footL: 0.06, hipLz: -0.18, hipR: 0.195, kneeR: -1.491, footR: 0.06, hipRz: -0.18 }, 'linear'),
  keyframe(0.1, { rootX: -0.471, rootY: 2.128, rootRot: 0.457, spine: 0.345, head: -0.698, pelvisYaw: -0.384, chestYaw: -0.25, rootZ: 0, wrL: 0, wrR: 0, shL: 0.381, elL: -2.238, armLz: 0.645, foreLz: 0.077, shR: 1.302, elR: -2.321, armRz: 0.479, foreRz: 0.077, hipL: 0.729, kneeL: -1.413, footL: 0.06, hipLz: -0.7, hipR: 0.816, kneeR: -2.225, footR: 0.06, hipRz: -0.428 }, 'linear'),
  keyframe(0.2, { rootX: 0.707, rootY: 0.19, rootRot: 0.43, spine: 0.324, head: -0.63, pelvisYaw: -0.489, chestYaw: -0.003, rootZ: 0, wrL: 0, wrR: 0, shL: 1.807, elL: -2.188, armLz: 0.276, foreLz: 0.035, shR: -0.161, elR: -2.219, armRz: 0.234, foreRz: 0.035, hipL: 0.085, kneeL: -1.018, footL: 0.06, hipLz: -0.1, hipR: 1.304, kneeR: -1.678, footR: 0.06, hipRz: -0.061 }, 'linear'),
  keyframe(0.3, { rootX: 0.942, rootY: 0.607, rootRot: 0.394, spine: 0.298, head: -0.585, pelvisYaw: -0.524, chestYaw: 0.079, rootZ: 0, wrL: 0, wrR: 0, shL: 1.915, elL: -1.892, armLz: 0.198, foreLz: 0.021, shR: -0.388, elR: -2.058, armRz: 0.137, foreRz: 0.021, hipL: 0.046, kneeL: -1.275, footL: 0.06, hipLz: -0.125, hipR: 0.935, kneeR: -1.014, footR: 0.06, hipRz: -0.088 }, 'linear'),
  keyframe(0.4, { rootX: 0, rootY: 0, rootRot: 0.401, spine: 0.303, head: -0.622, pelvisYaw: -0.489, chestYaw: 0.031, rootZ: 0, wrL: 0, wrR: 0, shL: 1.912, elL: -1.955, armLz: 0.251, foreLz: 0.028, shR: -0.274, elR: -2.129, armRz: 0.186, foreRz: 0.028, hipL: 0.128, kneeL: -1.435, footL: 0.06, hipLz: -0.11, hipR: 0.882, kneeR: -1.088, footR: 0.06, hipRz: -0.053 }, 'linear'),
  keyframe(0.5, { rootX: -0.471, rootY: 2.128, rootRot: 0.461, spine: 0.348, head: -0.705, pelvisYaw: -0.384, chestYaw: -0.18, rootZ: 0, wrL: 0, wrR: 0, shL: 1.302, elL: -2.321, armLz: 0.533, foreLz: 0.063, shR: 0.381, elR: -2.238, armRz: 0.367, foreRz: 0.063, hipL: 0.736, kneeL: -2.203, footL: 0.06, hipLz: 0.023, hipR: 0.771, kneeR: -1.406, footR: 0.06, hipRz: 0.386 }, 'linear'),
  keyframe(0.6, { rootX: 0.707, rootY: 0.19, rootRot: 0.421, spine: 0.318, head: -0.597, pelvisYaw: -0.279, chestYaw: -0.426, rootZ: 0, wrL: 0, wrR: 0, shL: -0.161, elL: -2.219, armLz: 0.778, foreLz: 0.105, shR: 1.807, elR: -2.188, armRz: 0.736, foreRz: 0.105, hipL: 1.274, kneeL: -1.722, footL: 0.06, hipLz: -0.174, hipR: 0.149, kneeR: -1.073, footR: 0.06, hipRz: -0.195 }, 'linear'),
  keyframe(0.7, { rootX: 0.942, rootY: 0.607, rootRot: 0.381, spine: 0.288, head: -0.541, pelvisYaw: -0.244, chestYaw: -0.508, rootZ: 0, wrL: 0, wrR: 0, shL: -0.388, elL: -2.058, armLz: 0.876, foreLz: 0.119, shR: 1.915, elR: -1.892, armRz: 0.815, foreRz: 0.119, hipL: 0.925, kneeL: -1.074, footL: 0.06, hipLz: -0.147, hipR: 0.113, kneeR: -1.337, footR: 0.06, hipRz: -0.161 }, 'linear'),
  keyframe(0.8, { rootX: 0, rootY: 0, rootRot: 0.391, spine: 0.295, head: -0.592, pelvisYaw: -0.279, chestYaw: -0.426, rootZ: 0, wrL: 0, wrR: 0, shL: -0.274, elL: -2.129, armLz: 0.776, foreLz: 0.105, shR: 1.912, elR: -1.955, armRz: 0.71, foreRz: 0.105, hipL: 0.863, kneeL: -1.133, footL: 0.06, hipLz: -0.18, hipR: 0.195, kneeR: -1.491, footR: 0.06, hipRz: -0.18 }, 'linear'),
], true)
smRunForward.interpolation = 'monotone'

const smWalkRetreat = makeClip('smWalkRetreat', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.097, spine: 0.073, head: -0.159, pelvisYaw: -0.663, chestYaw: -0.536, rootZ: 0, wrL: 0, wrR: 0, shL: 2.351, elL: -2.203, armLz: 1.134, foreLz: 0.124, shR: 2.262, elR: -2.544, armRz: 0.962, foreRz: 0.124, hipL: 0.661, kneeL: -1.03, footL: 0.06, hipLz: -0.448, hipR: 0.318, kneeR: -1.075, footR: 0.06, hipRz: -0.455 }, 'linear'),
  keyframe(0.176, { rootX: -0.471, rootY: 3.049, rootRot: 0.054, spine: 0.04, head: -0.094, pelvisYaw: -0.768, chestYaw: -0.604, rootZ: 0, wrL: 0, wrR: 0, shL: 2.407, elL: -2.139, armLz: 1.232, foreLz: 0.124, shR: 2.319, elR: -2.482, armRz: 1.076, foreRz: 0.124, hipL: 0.871, kneeL: -1.166, footL: 0.06, hipLz: -0.401, hipR: 0.28, kneeR: -1.384, footR: 0.06, hipRz: -0.412 }, 'linear'),
  keyframe(0.384, { rootX: -0.471, rootY: 1.885, rootRot: 0.074, spine: 0.056, head: -0.13, pelvisYaw: -0.8, chestYaw: -0.628, rootZ: 0, wrL: 0, wrR: 0, shL: 2.335, elL: -2.196, armLz: 1.273, foreLz: 0.124, shR: 2.243, elR: -2.501, armRz: 1.106, foreRz: 0.124, hipL: 0.854, kneeL: -1.46, footL: 0.06, hipLz: -0.607, hipR: 0.234, kneeR: -1.08, footR: 0.06, hipRz: -0.456 }, 'linear'),
  keyframe(0.608, { rootX: 0.236, rootY: -0.471, rootRot: 0.101, spine: 0.077, head: -0.167, pelvisYaw: -0.698, chestYaw: -0.559, rootZ: 0, wrL: 0, wrR: 0, shL: 2.349, elL: -2.237, armLz: 1.172, foreLz: 0.124, shR: 2.247, elR: -2.559, armRz: 0.994, foreRz: 0.124, hipL: 0.647, kneeL: -0.985, footL: 0.06, hipLz: -0.456, hipR: 0.361, kneeR: -1.045, footR: 0.06, hipRz: -0.56 }, 'linear'),
  keyframe(0.72, { rootX: 0.118, rootY: -0.236, rootRot: 0.105, spine: 0.079, head: -0.16, pelvisYaw: -0.663, chestYaw: -0.536, rootZ: 0, wrL: 0, wrR: 0, shL: 2.345, elL: -2.22, armLz: 1.136, foreLz: 0.124, shR: 2.253, elR: -2.544, armRz: 0.961, foreRz: 0.124, hipL: 0.655, kneeL: -1.007, footL: 0.06, hipLz: -0.441, hipR: 0.404, kneeR: -1.254, footR: 0.06, hipRz: -0.468 }, 'linear'),
  keyframe(0.8, { rootX: 0, rootY: 0, rootRot: 0.097, spine: 0.073, head: -0.159, pelvisYaw: -0.663, chestYaw: -0.536, rootZ: 0, wrL: 0, wrR: 0, shL: 2.351, elL: -2.203, armLz: 1.134, foreLz: 0.124, shR: 2.262, elR: -2.544, armRz: 0.962, foreRz: 0.124, hipL: 0.661, kneeL: -1.03, footL: 0.06, hipLz: -0.448, hipR: 0.318, kneeR: -1.075, footR: 0.06, hipRz: -0.455 }, 'linear'),
], true)
smWalkRetreat.interpolation = 'monotone'

const smCrouchDrop = makeClip('smCrouchDrop', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.117, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.92, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.646, kneeL: -0.985, footL: 0.06, hipLz: -0.326, hipR: 0.314, kneeR: -1.033, footR: 0.06, hipRz: -0.364 }, 'inQuad'),
  keyframe(0.168, { rootX: 0, rootY: 11.308, rootRot: 0.232, spine: 0.175, head: -0.356, pelvisYaw: -0.559, chestYaw: -0.468, rootZ: 0, wrL: 0, wrR: 0, shL: 1.935, elL: -2.171, armLz: 1.003, foreLz: 0.124, shR: 1.638, elR: -2.503, armRz: 0.99, foreRz: 0.124, hipL: 1.074, kneeL: -1.706, footL: 0.06, hipLz: -0.363, hipR: 0.568, kneeR: -1.813, footR: 0.06, hipRz: -0.387 }, 'outExpo'),
  keyframe(0.35, { rootX: 0.236, rootY: 18.846, rootRot: 0.277, spine: 0.209, head: -0.486, pelvisYaw: -0.628, chestYaw: -0.548, rootZ: 0, wrL: 0, wrR: 0, shL: 1.785, elL: -2.039, armLz: 1.067, foreLz: 0.124, shR: 1.394, elR: -2.399, armRz: 1.252, foreRz: 0.124, hipL: 1.357, kneeL: -2.051, footL: 0.06, hipLz: -0.374, hipR: 0.541, kneeR: -2.202, footR: 0.06, hipRz: -0.39 }, 'outBack'),
  keyframe(0.532, { rootX: 0.236, rootY: 16.49, rootRot: 0.235, spine: 0.178, head: -0.413, pelvisYaw: -0.593, chestYaw: -0.49, rootZ: 0, wrL: 0, wrR: 0, shL: 1.912, elL: -2.123, armLz: 1.036, foreLz: 0.124, shR: 1.576, elR: -2.45, armRz: 1.026, foreRz: 0.124, hipL: 1.266, kneeL: -1.95, footL: 0.06, hipLz: -0.363, hipR: 0.585, kneeR: -2.105, footR: 0.06, hipRz: -0.388 }, 'inOutSine'),
  keyframe(0.7, { rootX: 0.236, rootY: 16.962, rootRot: 0.244, spine: 0.184, head: -0.416, pelvisYaw: -0.593, chestYaw: -0.49, rootZ: 0, wrL: 0, wrR: 0, shL: 1.903, elL: -2.123, armLz: 1.036, foreLz: 0.124, shR: 1.566, elR: -2.45, armRz: 1.027, foreRz: 0.124, hipL: 1.282, kneeL: -1.972, footL: 0.06, hipLz: -0.363, hipR: 0.586, kneeR: -2.125, footR: 0.06, hipRz: -0.388 }, 'inOutSine'),
])

const smCrouchWalk = makeClip('smCrouchWalk', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.275, spine: 0.208, head: -0.456, pelvisYaw: -0.489, chestYaw: -0.457, rootZ: 0, wrL: 0, wrR: 0, shL: 1.7, elL: -2.219, armLz: 0.934, foreLz: 0.124, shR: 1.919, elR: -2.075, armRz: 0.852, foreRz: 0.124, hipL: 1.318, kneeL: -1.938, footL: 0.06, hipLz: -0.29, hipR: 0.507, kneeR: -2.18, footR: 0.06, hipRz: -0.315 }, 'linear'),
  keyframe(0.2, { rootX: 0, rootY: 1.41, rootRot: 0.316, spine: 0.238, head: -0.529, pelvisYaw: -0.559, chestYaw: -0.293, rootZ: 0, wrL: 0, wrR: 0, shL: 1.78, elL: -2.178, armLz: 0.732, foreLz: 0.098, shR: 1.507, elR: -2.31, armRz: 0.751, foreRz: 0.098, hipL: 1.111, kneeL: -2.095, footL: 0.06, hipLz: -0.7, hipR: 1.43, kneeR: -2.509, footR: 0.06, hipRz: 0.319 }, 'linear'),
  keyframe(0.4, { rootX: 0, rootY: 0, rootRot: 0.288, spine: 0.217, head: -0.48, pelvisYaw: -0.628, chestYaw: -0.129, rootZ: 0, wrL: 0, wrR: 0, shL: 1.919, elL: -2.075, armLz: 0.561, foreLz: 0.07, shR: 1.7, elR: -2.219, armRz: 0.479, foreRz: 0.07, hipL: 0.391, kneeL: -2.117, footL: 0.06, hipLz: -0.122, hipR: 1.376, kneeR: -1.885, footR: 0.06, hipRz: -0.074 }, 'linear'),
  keyframe(0.6, { rootX: 0, rootY: 1.41, rootRot: 0.316, spine: 0.238, head: -0.529, pelvisYaw: -0.559, chestYaw: -0.293, rootZ: 0, wrL: 0, wrR: 0, shL: 1.507, elL: -2.31, armLz: 0.666, foreLz: 0.098, shR: 1.78, elR: -2.178, armRz: 0.685, foreRz: 0.098, hipL: 1.295, kneeL: -2.524, footL: 0.06, hipLz: -0.7, hipR: 1.202, kneeR: -2.078, footR: 0.06, hipRz: 0.176 }, 'linear'),
  keyframe(0.8, { rootX: 0, rootY: 0, rootRot: 0.275, spine: 0.208, head: -0.456, pelvisYaw: -0.489, chestYaw: -0.457, rootZ: 0, wrL: 0, wrR: 0, shL: 1.7, elL: -2.219, armLz: 0.934, foreLz: 0.124, shR: 1.919, elR: -2.075, armRz: 0.852, foreRz: 0.124, hipL: 1.318, kneeL: -1.938, footL: 0.06, hipLz: -0.29, hipR: 0.507, kneeR: -2.18, footR: 0.06, hipRz: -0.315 }, 'linear'),
], true)
smCrouchWalk.interpolation = 'monotone'

const smJumpVertical = makeClip('smJumpVertical', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.117, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.92, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.646, kneeL: -0.985, footL: 0.06, hipLz: -0.326, hipR: 0.314, kneeR: -1.033, footR: 0.06, hipRz: -0.364 }, 'inQuad'),
  keyframe(0.176, { rootX: -0.236, rootY: 16.019, rootRot: 0.393, spine: 0.297, head: -0.635, pelvisYaw: -0.489, chestYaw: -0.422, rootZ: 0, wrL: 0, wrR: 0, shL: 0.118, elL: -2.214, armLz: 0.882, foreLz: 0.119, shR: -0.03, elR: -2.147, armRz: 0.842, foreRz: 0.119, hipL: 1.23, kneeL: -1.939, footL: 0.06, hipLz: -0.325, hipR: 0.654, kneeR: -2.066, footR: 0.06, hipRz: -0.371 }, 'outQuad'),
  keyframe(0.304, { rootX: 0, rootY: -1.248, rootRot: 0.045, spine: 0.034, head: -0.08, pelvisYaw: -0.384, chestYaw: -0.319, rootZ: 0, wrL: 0, wrR: 0, shL: 3.523, elL: -2.058, armLz: 0.686, foreLz: 0.091, shR: 3.617, elR: -2.203, armRz: 0.625, foreRz: 0.091, hipL: 0.519, kneeL: -0.916, footL: 0.06, hipLz: -0.503, hipR: 0.338, kneeR: -0.904, footR: 0.06, hipRz: -0.488 }, 'outExpo'),
  keyframe(0.528, { rootX: 0.236, rootY: 9.45, rootRot: 0.229, spine: 0.173, head: -0.376, pelvisYaw: -0.559, chestYaw: -0.503, rootZ: 0, wrL: 0, wrR: 0, shL: 2.203, elL: -2.189, armLz: 1.067, foreLz: 0.124, shR: 1.953, elR: -2.542, armRz: 0.942, foreRz: 0.124, hipL: 1.505, kneeL: -2.169, footL: 0.06, hipLz: -0.324, hipR: 0.683, kneeR: -1.644, footR: 0.06, hipRz: -0.668 }, 'linear'),
  keyframe(0.688, { rootX: 0.471, rootY: 8.117, rootRot: 0.202, spine: 0.152, head: -0.328, pelvisYaw: -0.559, chestYaw: -0.468, rootZ: 0, wrL: 0, wrR: 0, shL: 2.151, elL: -2.17, armLz: 1.032, foreLz: 0.124, shR: 1.948, elR: -2.496, armRz: 0.91, foreRz: 0.124, hipL: 1.457, kneeL: -2.092, footL: 0.06, hipLz: -0.318, hipR: 0.665, kneeR: -1.571, footR: 0.06, hipRz: -0.7 }, 'linear'),
  keyframe(0.8, { rootX: 0.471, rootY: 6.291, rootRot: 0.171, spine: 0.129, head: -0.273, pelvisYaw: -0.489, chestYaw: -0.422, rootZ: 0, wrL: 0, wrR: 0, shL: 2.101, elL: -2.18, armLz: 0.953, foreLz: 0.119, shR: 1.901, elR: -2.503, armRz: 0.826, foreRz: 0.119, hipL: 1.278, kneeL: -1.957, footL: 0.06, hipLz: -0.309, hipR: 0.562, kneeR: -1.45, footR: 0.06, hipRz: -0.496 }, 'inOutSine'),
])
smJumpVertical.interpolation = 'monotone'

const smJumpForward = makeClip('smJumpForward', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.151, spine: 0.114, head: -0.207, pelvisYaw: -0.419, chestYaw: -0.377, rootZ: 0, wrL: 0, wrR: 0, shL: 2.098, elL: -2.114, armLz: 0.846, foreLz: 0.105, shR: 1.901, elR: -2.503, armRz: 0.725, foreRz: 0.105, hipL: 0.668, kneeL: -1.024, footL: 0.06, hipLz: -0.308, hipR: 0.328, kneeR: -1.069, footR: 0.06, hipRz: -0.346 }, 'inQuad'),
  keyframe(0.15, { rootX: 1.178, rootY: 14.606, rootRot: 0.449, spine: 0.339, head: -0.705, pelvisYaw: -0.489, chestYaw: -0.457, rootZ: 0, wrL: 0, wrR: 0, shL: -0.09, elL: -2.144, armLz: 0.816, foreLz: 0.124, shR: 1.909, elR: -2.216, armRz: 0.885, foreRz: 0.124, hipL: 1.187, kneeL: -1.9, footL: 0.06, hipLz: -0.335, hipR: 0.629, kneeR: -2.034, footR: 0.06, hipRz: -0.361 }, 'outQuad'),
  keyframe(0.27, { rootX: 5.183, rootY: 0.636, rootRot: 0.419, spine: 0.316, head: -0.616, pelvisYaw: -0.384, chestYaw: -0.215, rootZ: 0, wrL: 0, wrR: 0, shL: 2.044, elL: -2.093, armLz: 0.593, foreLz: 0.07, shR: -0.19, elR: -2.262, armRz: 0.525, foreRz: 0.07, hipL: 0.943, kneeL: -1.517, footL: 0.06, hipLz: -0.289, hipR: 0.217, kneeR: -0.997, footR: 0.06, hipRz: -0.273 }, 'outExpo'),
  keyframe(0.495, { rootX: 14.37, rootY: 9.199, rootRot: 0.327, spine: 0.247, head: -0.489, pelvisYaw: -0.454, chestYaw: -0.33, rootZ: 0, wrL: 0, wrR: 0, shL: 2.088, elL: -2.086, armLz: 0.793, foreLz: 0.098, shR: -0.189, elR: -2.274, armRz: 0.728, foreRz: 0.098, hipL: 1.672, kneeL: -2.205, footL: 0.06, hipLz: -0.252, hipR: 0.203, kneeR: -1.415, footR: 0.06, hipRz: -0.254 }, 'linear'),
  keyframe(0.75, { rootX: 20.966, rootY: 13.615, rootRot: 0.222, spine: 0.167, head: -0.304, pelvisYaw: -0.454, chestYaw: -0.365, rootZ: 0, wrL: 0, wrR: 0, shL: 2.044, elL: -2.18, armLz: 0.855, foreLz: 0.105, shR: 1.757, elR: -2.57, armRz: 0.713, foreRz: 0.105, hipL: 1.358, kneeL: -2.035, footL: 0.06, hipLz: -0.285, hipR: 0.636, kneeR: -1.85, footR: 0.06, hipRz: -0.377 }, 'inOutSine'),
])
smJumpForward.interpolation = 'monotone'

const smDoubleJumpFlip = makeClip('smDoubleJumpFlip', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.193, spine: 0.146, head: -0.282, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.101, elL: -2.18, armLz: 0.903, foreLz: 0.112, shR: 1.901, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.325, kneeL: -0.363, footL: 0.06, hipLz: -0.326, hipR: 0.063, kneeR: -0.477, footR: 0.06, hipRz: -0.364 }, 'inQuad'),
  keyframe(0.147, { rootX: 2.356, rootY: -0.743, rootRot: 0.722, spine: 0.545, head: -0.39, pelvisYaw: -0.628, chestYaw: -0.513, rootZ: 0, wrL: 0, wrR: 0, shL: 1.298, elL: -2.166, armLz: 1.288, foreLz: 0.124, shR: 1.223, elR: -2.186, armRz: 0.936, foreRz: 0.124, hipL: 0.215, kneeL: -0.181, footL: 0.06, hipLz: -0.427, hipR: -0.058, kneeR: -0.181, footR: 0.06, hipRz: -0.461 }, 'outQuad'),
  keyframe(0.352, { rootX: 6.596, rootY: -0.86, rootRot: -0.895, spine: -0.675, head: 0, pelvisYaw: -0.8, chestYaw: -0.593, rootZ: 0, wrL: 0, wrR: 0, shL: -0.133, elL: -2.189, armLz: 1.059, foreLz: 0.124, shR: -0.198, elR: -2.207, armRz: 1.17, foreRz: 0.124, hipL: 0.194, kneeL: -0.181, footL: 0.06, hipLz: -0.537, hipR: -0.035, kneeR: -0.181, footR: 0.06, hipRz: -0.566 }, 'linear'),
  keyframe(0.557, { rootX: 10.365, rootY: -0.802, rootRot: 0.043, spine: 0.033, head: -0.206, pelvisYaw: -0.559, chestYaw: -0.433, rootZ: 0, wrL: 0, wrR: 0, shL: -1.396, elL: -2.189, armLz: 0.784, foreLz: 0.124, shR: -1.529, elR: -2.315, armRz: 0.943, foreRz: 0.124, hipL: 0.205, kneeL: -0.181, footL: 0.06, hipLz: -0.385, hipR: -0.046, kneeR: -0.181, footR: 0.06, hipRz: -0.421 }, 'outQuad'),
  keyframe(0.733, { rootX: 12.25, rootY: -0.692, rootRot: 0.148, spine: 0.112, head: -0.232, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: -1.3, elL: -2.159, armLz: 0.702, foreLz: 0.112, shR: -1.513, elR: -2.477, armRz: 0.856, foreRz: 0.112, hipL: 0.223, kneeL: -0.181, footL: 0.06, hipLz: -0.326, hipR: -0.067, kneeR: -0.181, footR: 0.06, hipRz: -0.364 }, 'outBack'),
])

const smLandingImpact = makeClip('smLandingImpact', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.201, spine: 0.152, head: -0.126, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.259, elL: -2.426, armLz: 0.928, foreLz: 0.112, shR: -0.015, elR: -2.57, armRz: 0.852, foreRz: 0.112, hipL: 0.838, kneeL: -1.406, footL: 0.06, hipLz: -0.368, hipR: 0.589, kneeR: -1.661, footR: 0.06, hipRz: -0.391 }, 'inQuad'),
  keyframe(0.15, { rootX: 0.236, rootY: -5.162, rootRot: 0.275, spine: 0.208, head: -0.373, pelvisYaw: -0.489, chestYaw: -0.457, rootZ: 0, wrL: 0, wrR: 0, shL: 1.807, elL: -2.146, armLz: 1.017, foreLz: 0.124, shR: 0.116, elR: -2.506, armRz: 0.936, foreRz: 0.124, hipL: 0.674, kneeL: -1.019, footL: 0.06, hipLz: -0.335, hipR: 0.368, kneeR: -1.184, footR: 0.06, hipRz: -0.371 }, 'inQuad'),
  keyframe(0.315, { rootX: 0.471, rootY: 14.155, rootRot: 0.308, spine: 0.232, head: -0.516, pelvisYaw: -0.628, chestYaw: -0.583, rootZ: 0, wrL: 0, wrR: 0, shL: 1.453, elL: -1.889, armLz: 1.058, foreLz: 0.124, shR: -0.276, elR: -2.086, armRz: 1.001, foreRz: 0.124, hipL: 1.404, kneeL: -2.085, footL: 0.06, hipLz: -0.366, hipR: 0.514, kneeR: -2.223, footR: 0.06, hipRz: -0.383 }, 'outBack'),
  keyframe(0.525, { rootX: 0.471, rootY: 1.434, rootRot: 0.189, spine: 0.143, head: -0.305, pelvisYaw: -0.524, chestYaw: -0.445, rootZ: 0, wrL: 0, wrR: 0, shL: 1.907, elL: -2.106, armLz: 0.965, foreLz: 0.124, shR: 1.474, elR: -2.57, armRz: 0.989, foreRz: 0.124, hipL: 0.934, kneeL: -1.468, footL: 0.06, hipLz: -0.344, hipR: 0.482, kneeR: -1.542, footR: 0.06, hipRz: -0.369 }, 'linear'),
  keyframe(0.66, { rootX: 0.471, rootY: -6.576, rootRot: 0.102, spine: 0.077, head: -0.15, pelvisYaw: -0.419, chestYaw: -0.377, rootZ: 0, wrL: 0, wrR: 0, shL: 2.17, elL: -2.126, armLz: 0.844, foreLz: 0.105, shR: 1.984, elR: -2.523, armRz: 0.727, foreRz: 0.105, hipL: 0.603, kneeL: -0.901, footL: 0.06, hipLz: -0.308, hipR: 0.277, kneeR: -0.952, footR: 0.06, hipRz: -0.346 }, 'linear'),
  keyframe(0.75, { rootX: 0.471, rootY: -5.633, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.117, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.92, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.646, kneeL: -0.985, footL: 0.06, hipLz: -0.326, hipR: 0.314, kneeR: -1.033, footR: 0.06, hipRz: -0.364 }, 'inOutSine'),
])
smLandingImpact.interpolation = 'monotone'

const smDashThunderclap = makeClip('smDashThunderclap', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.117, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.92, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.646, kneeL: -0.985, footL: 0.06, hipLz: -0.326, hipR: 0.314, kneeR: -1.033, footR: 0.06, hipRz: -0.364 }, 'inQuad'),
  keyframe(0.133, { rootX: 0.707, rootY: 19.317, rootRot: 0.293, spine: 0.221, head: -0.485, pelvisYaw: -0.733, chestYaw: -0.686, rootZ: 0, wrL: 0, wrR: 0, shL: 1.734, elL: -2.206, armLz: 1.298, foreLz: 0.124, shR: -0.23, elR: -2.079, armRz: 1.173, foreRz: 0.124, hipL: 1.369, kneeL: -2.075, footL: 0.06, hipLz: -0.431, hipR: 0.522, kneeR: -2.224, footR: 0.06, hipRz: -0.436 }, 'outQuad'),
  keyframe(0.253, { rootX: 11.779, rootY: 17.89, rootRot: 0.605, spine: 0.456, head: -0.907, pelvisYaw: -0.384, chestYaw: -0.075, rootZ: 15.6, wrL: 0, wrR: 0, shL: 1.887, elL: -1.88, armLz: 0.4, foreLz: 0.042, shR: -0.724, elR: -1.83, armRz: 0.294, foreRz: 0.042, hipL: 1.441, kneeL: -1.883, footL: 0.06, hipLz: -0.219, hipR: -0.118, kneeR: -1.578, footR: 0.06, hipRz: -0.198 }, 'outExpo'),
  keyframe(0.4, { rootX: 21.438, rootY: 10.478, rootRot: 0.507, spine: 0.382, head: -0.73, pelvisYaw: -0.454, chestYaw: -0.155, rootZ: 6, wrL: 0, wrR: 0, shL: 1.892, elL: -1.954, armLz: 0.562, foreLz: 0.063, shR: -0.448, elR: -2.057, armRz: 0.459, foreRz: 0.063, hipL: 1.174, kneeL: -1.519, footL: 0.06, hipLz: -0.241, hipR: 0.171, kneeR: -1.814, footR: 0.06, hipRz: -0.245 }, 'outQuad'),
  keyframe(0.533, { rootX: 24.029, rootY: 7.712, rootRot: -0.061, spine: -0.046, head: 0.055, pelvisYaw: -0.593, chestYaw: -0.56, rootZ: 0, wrL: 0, wrR: 0, shL: 2.201, elL: -2.184, armLz: 1.136, foreLz: 0.124, shR: 0.315, elR: -2.318, armRz: 1.018, foreRz: 0.124, hipL: 0.999, kneeL: -1.473, footL: 0.06, hipLz: -0.342, hipR: 0.465, kneeR: -1.523, footR: 0.06, hipRz: -0.396 }, 'outBack'),
  keyframe(0.667, { rootX: 24.264, rootY: 0, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.117, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.92, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.646, kneeL: -0.985, footL: 0.06, hipLz: -0.326, hipR: 0.314, kneeR: -1.033, footR: 0.06, hipRz: -0.364 }, 'inOutSine'),
])

const smDashBackslip = makeClip('smDashBackslip', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.117, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.92, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.646, kneeL: -0.985, footL: 0.06, hipLz: -0.326, hipR: 0.314, kneeR: -1.033, footR: 0.06, hipRz: -0.364 }, 'inQuad'),
  keyframe(0.114, { rootX: -1.885, rootY: 10.156, rootRot: 0.146, spine: 0.11, head: -0.217, pelvisYaw: -0.8, chestYaw: -0.662, rootZ: -22.8, wrL: 0, wrR: 0, shL: 2.451, elL: -2.16, armLz: 1.343, foreLz: 0.124, shR: 0.156, elR: -2.284, armRz: 1.073, foreRz: 0.124, hipL: 1.12, kneeL: -1.613, footL: 0.06, hipLz: -0.436, hipR: 0.511, kneeR: -1.678, footR: 0.06, hipRz: -0.506 }, 'outQuad'),
  keyframe(0.304, { rootX: -13.663, rootY: 7.49, rootRot: 0.09, spine: 0.068, head: -0.197, pelvisYaw: -0.8, chestYaw: -0.802, rootZ: -28.8, wrL: 0, wrR: 0, shL: 2.653, elL: -2.233, armLz: 1.5, foreLz: 0.124, shR: 0.15, elR: -2.125, armRz: 1.166, foreRz: 0.124, hipL: 1.096, kneeL: -1.356, footL: 0.06, hipLz: -0.411, hipR: 0.522, kneeR: -1.651, footR: 0.06, hipRz: -0.562 }, 'outExpo'),
  keyframe(0.469, { rootX: -20.024, rootY: 7.85, rootRot: 0.126, spine: 0.095, head: -0.202, pelvisYaw: -0.628, chestYaw: -0.513, rootZ: -8.4, wrL: 0, wrR: 0, shL: 2.243, elL: -2.168, armLz: 1.109, foreLz: 0.124, shR: 1.735, elR: -2.57, armRz: 1.11, foreRz: 0.124, hipL: 1.009, kneeL: -1.491, footL: 0.06, hipLz: -0.359, hipR: 0.48, kneeR: -1.524, footR: 0.06, hipRz: -0.424 }, 'outQuad'),
  keyframe(0.633, { rootX: -21.437, rootY: 0, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.117, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.92, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.646, kneeL: -0.985, footL: 0.06, hipLz: -0.326, hipR: 0.314, kneeR: -1.033, footR: 0.06, hipRz: -0.364 }, 'outBack'),
])

const smDashAirCorkscrew = makeClip('smDashAirCorkscrew', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.163, spine: 0.123, head: -0.229, pelvisYaw: -0.489, chestYaw: -0.422, rootZ: 0, wrL: 0, wrR: 0, shL: 2.118, elL: -2.192, armLz: 0.954, foreLz: 0.119, shR: 1.882, elR: -2.503, armRz: 0.826, foreRz: 0.119, hipL: 1.588, kneeL: -2.274, footL: 0.06, hipLz: -0.296, hipR: 0.768, kneeR: -1.904, footR: 0.06, hipRz: -0.564 }, 'inQuad'),
  keyframe(0.12, { rootX: 0.707, rootY: 6.614, rootRot: 0.238, spine: 0.18, head: -0.355, pelvisYaw: -0.8, chestYaw: -0.732, rootZ: 0, wrL: 0, wrR: 0, shL: 0.144, elL: -2.293, armLz: -1, foreLz: 0.124, shR: 1.859, elR: -2.23, armRz: 0.35, foreRz: 0.124, hipL: 1.758, kneeL: -2.403, footL: 0.06, hipLz: -0.459, hipR: 1.306, kneeR: -2.217, footR: 0.06, hipRz: 0.176 }, 'outQuad'),
  keyframe(0.293, { rootX: 12.957, rootY: 1.204, rootRot: 0.647, spine: 0.488, head: -0.9, pelvisYaw: 0.349, chestYaw: 0.367, rootZ: 19.2, wrL: 0, wrR: 0, shL: 1.874, elL: -1.914, armLz: -0.584, foreLz: -0.098, shR: -0.669, elR: -2.061, armRz: -0.759, foreRz: -0.098, hipL: 1.788, kneeL: -2.303, footL: 0.06, hipLz: 0.043, hipR: -0.247, kneeR: -1.23, footR: 0.06, hipRz: 0.073 }, 'outExpo'),
  keyframe(0.467, { rootX: 21.909, rootY: 3.656, rootRot: 0.435, spine: 0.328, head: -0.594, pelvisYaw: -0.419, chestYaw: -0.412, rootZ: 4.8, wrL: 0, wrR: 0, shL: 1.964, elL: -2.037, armLz: 0.785, foreLz: 0.112, shR: -0.315, elR: -2.323, armRz: 0.651, foreRz: 0.112, hipL: 1.675, kneeL: -2.23, footL: 0.06, hipLz: -0.244, hipR: 0.286, kneeR: -1.844, footR: 0.06, hipRz: -0.245 }, 'outQuad'),
  keyframe(0.667, { rootX: 24.264, rootY: 1.204, rootRot: 0.121, spine: 0.091, head: -0.184, pelvisYaw: -0.489, chestYaw: -0.387, rootZ: 0, wrL: 0, wrR: 0, shL: 2.144, elL: -2.386, armLz: 0.498, foreLz: 0.112, shR: 1.876, elR: -2.57, armRz: 1.384, foreRz: 0.112, hipL: 1.576, kneeL: -2.236, footL: 0.06, hipLz: -0.29, hipR: 0.753, kneeR: -1.956, footR: 0.06, hipRz: -0.496 }, 'outBack'),
])

const smDashZShunpo = makeClip('smDashZShunpo', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.117, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.92, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.646, kneeL: -0.985, footL: 0.06, hipLz: -0.326, hipR: 0.314, kneeR: -1.033, footR: 0.06, hipRz: -0.364 }, 'inQuad'),
  keyframe(0.191, { rootX: 6.125, rootY: 14.135, rootRot: 0.288, spine: 0.217, head: -0.365, pelvisYaw: 0.593, chestYaw: 0.56, rootZ: -40, wrL: 0, wrR: 0, shL: 1.85, elL: -2.113, armLz: -0.914, foreLz: -0.124, shR: -0.092, elR: -2.275, armRz: -1.215, foreRz: -0.124, hipL: 1.296, kneeL: -1.794, footL: 0.06, hipLz: 0.006, hipR: 0.447, kneeR: -1.964, footR: 0.06, hipRz: -0.022 }, 'outExpo'),
  keyframe(0.455, { rootX: 16.255, rootY: 14.886, rootRot: 0.14, spine: 0.106, head: -0.145, pelvisYaw: -0.8, chestYaw: -0.837, rootZ: 50, wrL: 0, wrR: 0, shL: 1.885, elL: -1.972, armLz: 1.424, foreLz: 0.124, shR: -0.357, elR: -2.166, armRz: 1.389, foreRz: 0.124, hipL: 1.276, kneeL: -1.779, footL: 0.06, hipLz: -0.622, hipR: 0.418, kneeR: -1.965, footR: 0.06, hipRz: -0.62 }, 'outExpo'),
  keyframe(0.616, { rootX: 19.553, rootY: 4.24, rootRot: 0.165, spine: 0.125, head: -0.242, pelvisYaw: -0.524, chestYaw: -0.445, rootZ: 4.8, wrL: 0, wrR: 0, shL: 2.072, elL: -2.116, armLz: 0.988, foreLz: 0.124, shR: 1.766, elR: -2.554, armRz: 0.843, foreRz: 0.124, hipL: 0.846, kneeL: -1.272, footL: 0.06, hipLz: -0.328, hipR: 0.433, kneeR: -1.372, footR: 0.06, hipRz: -0.38 }, 'outBack'),
  keyframe(0.733, { rootX: 19.788, rootY: 0, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.117, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.92, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.646, kneeL: -0.985, footL: 0.06, hipLz: -0.326, hipR: 0.314, kneeR: -1.033, footR: 0.06, hipRz: -0.364 }, 'inOutSine'),
])

const smCombatRoll = makeClip('smCombatRoll', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.166, spine: 0.125, head: -0.206, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.082, elL: -2.18, armLz: 0.904, foreLz: 0.112, shR: 1.882, elR: -2.503, armRz: 0.775, foreRz: 0.112, hipL: 0.667, kneeL: -1.025, footL: 0.06, hipLz: -0.326, hipR: 0.33, kneeR: -1.07, footR: 0.06, hipRz: -0.364 }, 'inQuad'),
  keyframe(0.126, { rootX: 2.827, rootY: 16.019, rootRot: 0.865, spine: 0.653, head: -0.497, pelvisYaw: -0.698, chestYaw: -0.524, rootZ: 19.2, wrL: 0, wrR: 0, shL: 1.22, elL: -2.21, armLz: 0.742, foreLz: 0.124, shR: 1.155, elR: -2.2, armRz: -0.44, foreRz: 0.124, hipL: 1.186, kneeL: -1.96, footL: 0.06, hipLz: -0.567, hipR: 0.689, kneeR: -2.024, footR: 0.06, hipRz: -0.587 }, 'outQuad'),
  keyframe(0.322, { rootX: 11.543, rootY: 24.5, rootRot: -0.895, spine: -0.675, head: 0, pelvisYaw: -0.733, chestYaw: -0.546, rootZ: 28.8, wrL: 0, wrR: 0, shL: -0.003, elL: -2.372, armLz: 1.198, foreLz: 0.124, shR: -0.238, elR: -2.018, armRz: 1.223, foreRz: 0.124, hipL: 1.528, kneeL: -2.387, footL: 0.06, hipLz: -0.496, hipR: 0.701, kneeR: -2.328, footR: 0.06, hipRz: -0.526 }, 'linear'),
  keyframe(0.504, { rootX: 19.788, rootY: 18.846, rootRot: -0.06, spine: -0.045, head: -0.196, pelvisYaw: -0.559, chestYaw: -0.433, rootZ: 10.8, wrL: 0, wrR: 0, shL: -1.255, elL: -2.185, armLz: 0.863, foreLz: 0.124, shR: -1.655, elR: -2.276, armRz: 1.072, foreRz: 0.124, hipL: 1.3, kneeL: -2.091, footL: 0.06, hipLz: -0.373, hipR: 0.684, kneeR: -2.135, footR: 0.06, hipRz: -0.41 }, 'outQuad'),
  keyframe(0.616, { rootX: 21.909, rootY: 11.308, rootRot: 0.227, spine: 0.171, head: -0.371, pelvisYaw: -0.489, chestYaw: -0.387, rootZ: 1.2, wrL: 0, wrR: 0, shL: -1.511, elL: -2.09, armLz: 0.686, foreLz: 0.112, shR: -1.786, elR: -2.456, armRz: 0.898, foreRz: 0.112, hipL: 1.07, kneeL: -1.74, footL: 0.06, hipLz: -0.346, hipR: 0.597, kneeR: -1.766, footR: 0.06, hipRz: -0.383 }, 'outBack'),
  keyframe(0.7, { rootX: 22.38, rootY: 0, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: -1.337, elL: -2.114, armLz: 0.704, foreLz: 0.112, shR: -1.535, elR: -2.503, armRz: 0.861, foreRz: 0.112, hipL: 0.667, kneeL: -1.025, footL: 0.06, hipLz: -0.326, hipR: 0.33, kneeR: -1.07, footR: 0.06, hipRz: -0.364 }, 'inOutSine'),
])

const smBrakeSkid = makeClip('smBrakeSkid', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.552, spine: 0.416, head: -0.79, pelvisYaw: -0.384, chestYaw: -0.18, rootZ: 0, wrL: 0, wrR: 0, shL: -0.485, elL: -2.107, armLz: 0.44, foreLz: 0.063, shR: -0.408, elR: -2.149, armRz: 0.439, foreRz: 0.063, hipL: 1.258, kneeL: -1.754, footL: 0.06, hipLz: -0.225, hipR: 0.202, kneeR: -1.814, footR: 0.06, hipRz: -0.218 }, 'linear'),
  keyframe(0.15, { rootX: 11.543, rootY: -1.63, rootRot: 0.257, spine: 0.194, head: -0.368, pelvisYaw: -0.489, chestYaw: -0.353, rootZ: 0, wrL: 0, wrR: 0, shL: 0.026, elL: -2.501, armLz: 0.842, foreLz: 0.105, shR: -0.148, elR: -2.317, armRz: 0.657, foreRz: 0.105, hipL: 1.243, kneeL: -1.614, footL: 0.06, hipLz: -0.253, hipR: 0.438, kneeR: -1.763, footR: 0.06, hipRz: -0.305 }, 'outQuad'),
  keyframe(0.315, { rootX: 16.962, rootY: -0.17, rootRot: -0.295, spine: -0.222, head: 0.371, pelvisYaw: -0.628, chestYaw: -0.548, rootZ: 0, wrL: 0, wrR: 0, shL: -0.055, elL: -2.113, armLz: 1.248, foreLz: 0.124, shR: -0.087, elR: -1.935, armRz: 0.834, foreRz: 0.124, hipL: 1.3, kneeL: -1.681, footL: 0.06, hipLz: -0.312, hipR: 0.54, kneeR: -1.814, footR: 0.06, hipRz: -0.406 }, 'outExpo'),
  keyframe(0.48, { rootX: 18.611, rootY: -3.856, rootRot: -0.172, spine: -0.13, head: 0.224, pelvisYaw: -0.559, chestYaw: -0.468, rootZ: 0, wrL: 0, wrR: 0, shL: 0.211, elL: -2.391, armLz: 1.08, foreLz: 0.124, shR: 0.108, elR: -2.209, armRz: 0.79, foreRz: 0.124, hipL: 1.114, kneeL: -1.563, footL: 0.06, hipLz: -0.304, hipR: 0.502, kneeR: -1.639, footR: 0.06, hipRz: -0.378 }, 'outBack'),
  keyframe(0.615, { rootX: 19.082, rootY: -11.443, rootRot: 0.175, spine: 0.132, head: -0.25, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.028, elL: -2.324, armLz: 0.88, foreLz: 0.112, shR: 1.676, elR: -2.57, armRz: 0.863, foreRz: 0.112, hipL: 0.762, kneeL: -1.157, footL: 0.06, hipLz: -0.307, hipR: 0.379, kneeR: -1.216, footR: 0.06, hipRz: -0.353 }, 'linear'),
  keyframe(0.75, { rootX: 19.082, rootY: -13.799, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.117, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.92, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.646, kneeL: -0.985, footL: 0.06, hipLz: -0.326, hipR: 0.314, kneeR: -1.033, footR: 0.06, hipRz: -0.364 }, 'inOutSine'),
])
smBrakeSkid.interpolation = 'monotone'

const smTurn_180 = makeClip('smTurn_180', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.415, spine: 0.313, head: -0.603, pelvisYaw: -0.314, chestYaw: -0.344, rootZ: 0, wrL: 0, wrR: 0, shL: -0.276, elL: -2.223, armLz: 0.568, foreLz: 0.091, shR: 1.907, elR: -2.027, armRz: 0.64, foreRz: 0.091, hipL: 0.927, kneeL: -1.328, footL: 0.06, hipLz: -0.21, hipR: 0.317, kneeR: -1.621, footR: 0.06, hipRz: -0.21 }, 'linear'),
  keyframe(0.161, { rootX: 10.365, rootY: 3.929, rootRot: 0.228, spine: 0.172, head: -0.354, pelvisYaw: -0.628, chestYaw: -0.723, rootZ: 0, wrL: 0, wrR: 0, shL: 0.292, elL: -2.492, armLz: 1.057, foreLz: 0.124, shR: 1.969, elR: -2.138, armRz: 1.202, foreRz: 0.124, hipL: 1.04, kneeL: -1.586, footL: 0.06, hipLz: -0.374, hipR: 0.504, kneeR: -1.735, footR: 0.06, hipRz: -0.397 }, 'outQuad'),
  keyframe(0.352, { rootX: 12.721, rootY: 4.871, rootRot: -0.069, spine: -0.052, head: 0.107, pelvisYaw: -0.8, chestYaw: -1.2, rootZ: 0, wrL: 0, wrR: 0, shL: 0.109, elL: -2.288, armLz: -0.688, foreLz: 0.124, shR: 2.072, elR: -2.384, armRz: -0.779, foreRz: 0.124, hipL: 0.945, kneeL: -1.693, footL: 0.06, hipLz: -0.7, hipR: 0.737, kneeR: -1.923, footR: 0.06, hipRz: -0.7 }, 'linear'),
  keyframe(0.543, { rootX: 8.245, rootY: 1.957, rootRot: -0.433, spine: -0.326, head: 0.588, pelvisYaw: -0.8, chestYaw: -1.2, rootZ: 0, wrL: 0, wrR: 0, shL: 0.011, elL: -2.047, armLz: 0.196, foreLz: 0.124, shR: 2.321, elR: -2.168, armRz: 0.121, foreRz: 0.124, hipL: 0.264, kneeL: -1.678, footL: 0.06, hipLz: 0.048, hipR: 1.066, kneeR: -1.349, footR: 0.06, hipRz: 0.128 }, 'outExpo'),
  keyframe(0.733, { rootX: 0.707, rootY: 4.495, rootRot: -0.435, spine: -0.328, head: 0.625, pelvisYaw: -0.8, chestYaw: -1.2, rootZ: 0, wrL: 0, wrR: 0, shL: -0.058, elL: -1.989, armLz: 0.224, foreLz: 0.124, shR: 2.295, elR: -2.089, armRz: 0.155, foreRz: 0.124, hipL: 0.273, kneeL: -1.625, footL: 0.06, hipLz: 0.06, hipR: 1.125, kneeR: -1.554, footR: 0.06, hipRz: 0.221 }, 'outQuad'),
])
smTurn_180.interpolation = 'monotone'

const smCrouchSlide = makeClip('smCrouchSlide', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.354, spine: 0.267, head: -0.228, pelvisYaw: -0.384, chestYaw: -0.424, rootZ: 0, wrL: 0, wrR: 0, shL: -0.214, elL: -2.279, armLz: 0.713, foreLz: 0.112, shR: 1.887, elR: -2.118, armRz: 0.79, foreRz: 0.112, hipL: 0.973, kneeL: -1.368, footL: 0.06, hipLz: -0.232, hipR: 0.364, kneeR: -1.671, footR: 0.06, hipRz: -0.246 }, 'inQuad'),
  keyframe(0.154, { rootX: 6.596, rootY: 21.724, rootRot: -0.046, spine: -0.034, head: 0.03, pelvisYaw: -0.593, chestYaw: -0.49, rootZ: 0, wrL: 0, wrR: 0, shL: 2.354, elL: -2.322, armLz: 1.077, foreLz: 0.124, shR: 0.213, elR: -2.008, armRz: 0.999, foreRz: 0.124, hipL: 1.935, kneeL: -2.158, footL: 0.06, hipLz: -0.282, hipR: 0.664, kneeR: -2.658, footR: 0.06, hipRz: -0.492 }, 'outExpo'),
  keyframe(0.378, { rootX: 16.49, rootY: 23.711, rootRot: -0.08, spine: -0.061, head: 0.047, pelvisYaw: -0.663, chestYaw: -0.536, rootZ: 0, wrL: 0, wrR: 0, shL: 2.482, elL: -2.244, armLz: 1.136, foreLz: 0.124, shR: 0.244, elR: -1.926, armRz: 1.069, foreRz: 0.124, hipL: 2.04, kneeL: -2.164, footL: 0.06, hipLz: -0.307, hipR: 0.51, kneeR: -2.704, footR: 0.06, hipRz: -0.498 }, 'outQuad'),
  keyframe(0.56, { rootX: 21.202, rootY: 4.475, rootRot: 0.242, spine: 0.183, head: -0.398, pelvisYaw: -0.489, chestYaw: -0.422, rootZ: 0, wrL: 0, wrR: 0, shL: 1.955, elL: -2.168, armLz: 0.961, foreLz: 0.119, shR: 1.547, elR: -2.56, armRz: 0.796, foreRz: 0.119, hipL: 1.093, kneeL: -1.659, footL: 0.06, hipLz: -0.302, hipR: 0.572, kneeR: -1.784, footR: 0.06, hipRz: -0.361 }, 'outBack'),
  keyframe(0.7, { rootX: 21.673, rootY: -6.362, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.117, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.92, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.646, kneeL: -0.985, footL: 0.06, hipLz: -0.326, hipR: 0.314, kneeR: -1.033, footR: 0.06, hipRz: -0.364 }, 'inOutSine'),
])

const smWallKick = makeClip('smWallKick', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.009, spine: 0.007, head: -0.173, pelvisYaw: -0.559, chestYaw: -0.433, rootZ: 0, wrL: 0, wrR: 0, shL: 2.241, elL: -2.337, armLz: 1.013, foreLz: 0.124, shR: 0.281, elR: -2.549, armRz: 0.942, foreRz: 0.124, hipL: 0.968, kneeL: -1.672, footL: 0.06, hipLz: -0.456, hipR: 0.663, kneeR: -1.922, footR: 0.06, hipRz: -0.436 }, 'inQuad'),
  keyframe(0.191, { rootX: -2.12, rootY: 20.928, rootRot: 0.328, spine: 0.247, head: -0.529, pelvisYaw: -0.663, chestYaw: -0.536, rootZ: 0, wrL: 0, wrR: 0, shL: 1.929, elL: -2.23, armLz: 1.157, foreLz: 0.124, shR: 0.043, elR: -2.342, armRz: 1.07, foreRz: 0.124, hipL: 1.886, kneeL: -2.523, footL: 0.06, hipLz: -0.385, hipR: -0.571, kneeR: -2.712, footR: 0.06, hipRz: -0.455 }, 'outQuad'),
  keyframe(0.396, { rootX: 8.481, rootY: 3.791, rootRot: 0.36, spine: 0.272, head: -0.545, pelvisYaw: -0.419, chestYaw: -0.307, rootZ: 0, wrL: 0, wrR: 0, shL: 2.054, elL: -2.058, armLz: 0.741, foreLz: 0.091, shR: -0.342, elR: -2.138, armRz: 0.674, foreRz: 0.091, hipL: 1.781, kneeL: -2.267, footL: 0.06, hipLz: -0.233, hipR: 0.265, kneeR: -1.645, footR: 0.06, hipRz: -0.242 }, 'outExpo'),
  keyframe(0.587, { rootX: 15.548, rootY: -0.589, rootRot: 0.254, spine: 0.191, head: -0.392, pelvisYaw: -0.524, chestYaw: -0.41, rootZ: 0, wrL: 0, wrR: 0, shL: 2.094, elL: -2.17, armLz: 0.953, foreLz: 0.119, shR: 1.661, elR: -2.57, armRz: 0.807, foreRz: 0.119, hipL: 1.504, kneeL: -2.141, footL: 0.06, hipLz: -0.301, hipR: 0.514, kneeR: -1.595, footR: 0.06, hipRz: -0.379 }, 'linear'),
  keyframe(0.733, { rootX: 18.375, rootY: 0.411, rootRot: 0.184, spine: 0.139, head: -0.266, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.082, elL: -2.18, armLz: 0.904, foreLz: 0.112, shR: 1.882, elR: -2.503, armRz: 0.775, foreRz: 0.112, hipL: 1.288, kneeL: -1.967, footL: 0.06, hipLz: -0.291, hipR: 0.626, kneeR: -1.683, footR: 0.06, hipRz: -0.426 }, 'inOutSine'),
])
smWallKick.interpolation = 'monotone'

const smWavedash = makeClip('smWavedash', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.148, spine: 0.112, head: -0.204, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.098, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.901, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.667, kneeL: -1.025, footL: 0.06, hipLz: -0.326, hipR: 0.322, kneeR: -1.077, footR: 0.06, hipRz: -0.353 }, 'inQuad'),
  keyframe(0.12, { rootX: 4.24, rootY: 7.49, rootRot: 0.225, spine: 0.17, head: -0.249, pelvisYaw: -0.628, chestYaw: -0.513, rootZ: 8.4, wrL: 0, wrR: 0, shL: 1.95, elL: -2.067, armLz: 1.062, foreLz: 0.124, shR: 1.651, elR: -2.548, armRz: 0.838, foreRz: 0.124, hipL: 0.994, kneeL: -1.471, footL: 0.06, hipLz: -0.373, hipR: 0.451, kneeR: -1.51, footR: 0.06, hipRz: -0.419 }, 'outQuad'),
  keyframe(0.276, { rootX: 11.779, rootY: 16.49, rootRot: 0.18, spine: 0.136, head: -0.37, pelvisYaw: -0.8, chestYaw: -0.662, rootZ: 28.8, wrL: 0, wrR: 0, shL: 1.71, elL: -2.001, armLz: 1.214, foreLz: 0.124, shR: 0.002, elR: -2.404, armRz: 1.345, foreRz: 0.124, hipL: 1.333, kneeL: -1.894, footL: 0.06, hipLz: -0.448, hipR: 0.491, kneeR: -2.164, footR: 0.06, hipRz: -0.48 }, 'outExpo'),
  keyframe(0.444, { rootX: 16.962, rootY: 5.654, rootRot: 0.233, spine: 0.176, head: -0.36, pelvisYaw: -0.559, chestYaw: -0.468, rootZ: 9.6, wrL: 0, wrR: 0, shL: 1.949, elL: -2.111, armLz: 1.011, foreLz: 0.124, shR: 1.715, elR: -2.552, armRz: 0.831, foreRz: 0.124, hipL: 0.925, kneeL: -1.371, footL: 0.06, hipLz: -0.337, hipR: 0.483, kneeR: -1.574, footR: 0.06, hipRz: -0.385 }, 'outExpo'),
  keyframe(0.6, { rootX: 18.611, rootY: -0.471, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.117, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.92, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.646, kneeL: -0.985, footL: 0.06, hipLz: -0.326, hipR: 0.306, kneeR: -1.039, footR: 0.06, hipRz: -0.353 }, 'outBack'),
])

const smFeintCancel = makeClip('smFeintCancel', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.148, spine: 0.112, head: -0.204, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.098, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.901, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.667, kneeL: -1.025, footL: 0.06, hipLz: -0.326, hipR: 0.322, kneeR: -1.077, footR: 0.06, hipRz: -0.353 }, 'inQuad'),
  keyframe(0.213, { rootX: 10.13, rootY: 9.423, rootRot: 0.452, spine: 0.341, head: -0.668, pelvisYaw: -0.593, chestYaw: -0.56, rootZ: 0, wrL: 0, wrR: 0, shL: 1.867, elL: -1.89, armLz: 1.125, foreLz: 0.124, shR: -0.128, elR: -2.341, armRz: 1.068, foreRz: 0.124, hipL: 1.119, kneeL: -1.552, footL: 0.06, hipLz: -0.316, hipR: 0.399, kneeR: -1.783, footR: 0.06, hipRz: -0.339 }, 'outExpo'),
  keyframe(0.4, { rootX: 0.942, rootY: 4.376, rootRot: -0.139, spine: -0.105, head: 0.188, pelvisYaw: -0.8, chestYaw: -0.662, rootZ: 0, wrL: 0, wrR: 0, shL: 2.478, elL: -2.12, armLz: 1.3, foreLz: 0.124, shR: 2.309, elR: -2.43, armRz: 1.198, foreRz: 0.124, hipL: 1.095, kneeL: -1.556, footL: 0.06, hipLz: -0.429, hipR: 0.396, kneeR: -1.309, footR: 0.06, hipRz: -0.517 }, 'outExpo'),
  keyframe(0.533, { rootX: -1.178, rootY: 2.356, rootRot: 0.089, spine: 0.067, head: -0.131, pelvisYaw: -0.593, chestYaw: -0.456, rootZ: 0, wrL: 0, wrR: 0, shL: 2.157, elL: -2.147, armLz: 1.03, foreLz: 0.124, shR: 1.959, elR: -2.431, armRz: 0.914, foreRz: 0.124, hipL: 0.768, kneeL: -1.201, footL: 0.06, hipLz: -0.393, hipR: 0.392, kneeR: -1.261, footR: 0.06, hipRz: -0.416 }, 'outBack'),
  keyframe(0.667, { rootX: -0.942, rootY: -0.471, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.117, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.92, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.646, kneeL: -0.985, footL: 0.06, hipLz: -0.326, hipR: 0.306, kneeR: -1.039, footR: 0.06, hipRz: -0.353 }, 'inOutSine'),
])

const smFastFallCancel = makeClip('smFastFallCancel', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.184, spine: 0.139, head: -0.237, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.118, elL: -2.192, armLz: 0.903, foreLz: 0.112, shR: 1.882, elR: -2.503, armRz: 0.775, foreRz: 0.112, hipL: 1.381, kneeL: -2.064, footL: 0.06, hipLz: -0.285, hipR: 0.625, kneeR: -1.576, footR: 0.06, hipRz: -0.502 }, 'inQuad'),
  keyframe(0.132, { rootX: 0.236, rootY: 8.133, rootRot: 0.417, spine: 0.315, head: -0.587, pelvisYaw: -0.419, chestYaw: -0.342, rootZ: 0, wrL: 0, wrR: 0, shL: 0.055, elL: -2.337, armLz: 0.592, foreLz: 0.098, shR: 0.004, elR: -2.27, armRz: 0.73, foreRz: 0.098, hipL: 1.361, kneeL: -2.086, footL: 0.06, hipLz: -0.281, hipR: 0.76, kneeR: -1.993, footR: 0.06, hipRz: -0.45 }, 'inQuad'),
  keyframe(0.3, { rootX: 0.471, rootY: 8.106, rootRot: 0.302, spine: 0.228, head: -0.505, pelvisYaw: -0.593, chestYaw: -0.525, rootZ: 0, wrL: 0, wrR: 0, shL: 1.629, elL: -2.011, armLz: 1.124, foreLz: 0.124, shR: -0.004, elR: -2.245, armRz: 1.033, foreRz: 0.124, hipL: 1.279, kneeL: -1.943, footL: 0.06, hipLz: -0.355, hipR: 0.585, kneeR: -2.105, footR: 0.06, hipRz: -0.388 }, 'outExpo'),
  keyframe(0.432, { rootX: 0.471, rootY: 10.462, rootRot: 0.275, spine: 0.207, head: -0.457, pelvisYaw: -0.593, chestYaw: -0.49, rootZ: 0, wrL: 0, wrR: 0, shL: 1.591, elL: -1.935, armLz: 1.083, foreLz: 0.124, shR: 0.151, elR: -2.267, armRz: 1.001, foreRz: 0.124, hipL: 1.359, kneeL: -2.05, footL: 0.06, hipLz: -0.355, hipR: 0.562, kneeR: -2.2, footR: 0.06, hipRz: -0.38 }, 'outBack'),
  keyframe(0.6, { rootX: 0.471, rootY: -8.385, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.117, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.92, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.646, kneeL: -0.985, footL: 0.06, hipLz: -0.326, hipR: 0.314, kneeR: -1.033, footR: 0.06, hipRz: -0.364 }, 'outBack'),
])

const smZWeaveBlitz = makeClip('smZWeaveBlitz', [
  keyframe(0, { rootX: 0, rootY: 0, rootRot: 0.148, spine: 0.112, head: -0.204, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.098, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.901, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.667, kneeL: -1.025, footL: 0.06, hipLz: -0.326, hipR: 0.33, kneeR: -1.07, footR: 0.06, hipRz: -0.364 }, 'inQuad'),
  keyframe(0.21, { rootX: 5.183, rootY: 8.01, rootRot: 0.22, spine: 0.166, head: -0.045, pelvisYaw: 0.663, chestYaw: 0.571, rootZ: -40, wrL: 0, wrR: 0, shL: 1.985, elL: -2.032, armLz: -0.953, foreLz: -0.124, shR: 0.178, elR: -2.432, armRz: -1.224, foreRz: -0.124, hipL: 1.1, kneeL: -1.498, footL: 0.06, hipLz: -0.05, hipR: 0.388, kneeR: -1.56, footR: 0.06, hipRz: -0.096 }, 'outExpo'),
  keyframe(0.45, { rootX: 12.014, rootY: 7.538, rootRot: 0.054, spine: 0.041, head: 0.227, pelvisYaw: -0.8, chestYaw: -0.837, rootZ: 50, wrL: 0, wrR: 0, shL: 1.896, elL: -2.091, armLz: 1.406, foreLz: 0.124, shR: 0.153, elR: -2.555, armRz: 1.5, foreRz: 0.124, hipL: 1.005, kneeL: -1.429, footL: 0.06, hipLz: -0.7, hipR: 0.481, kneeR: -1.658, footR: 0.06, hipRz: -0.7 }, 'outExpo'),
  keyframe(0.645, { rootX: 13.428, rootY: 0.942, rootRot: 0.17, spine: 0.128, head: -0.221, pelvisYaw: -0.489, chestYaw: -0.422, rootZ: 6, wrL: 0, wrR: 0, shL: 2.072, elL: -2.116, armLz: 0.941, foreLz: 0.119, shR: 1.892, elR: -2.503, armRz: 0.811, foreRz: 0.119, hipL: 0.711, kneeL: -1.088, footL: 0.06, hipLz: -0.336, hipR: 0.371, kneeR: -1.162, footR: 0.06, hipRz: -0.385 }, 'outBack'),
  keyframe(0.75, { rootX: 13.428, rootY: -0.471, rootRot: 0.131, spine: 0.099, head: -0.201, pelvisYaw: -0.454, chestYaw: -0.4, rootZ: 0, wrL: 0, wrR: 0, shL: 2.117, elL: -2.114, armLz: 0.896, foreLz: 0.112, shR: 1.92, elR: -2.503, armRz: 0.776, foreRz: 0.112, hipL: 0.646, kneeL: -0.985, footL: 0.06, hipLz: -0.326, hipR: 0.314, kneeR: -1.033, footR: 0.06, hipRz: -0.364 }, 'inOutSine'),
])

export const SHADOW_MOVE_CLIPS: Record<string, Clip> = {
  smIdleCombat,
  smRunForward,
  smWalkRetreat,
  smCrouchDrop,
  smCrouchWalk,
  smJumpVertical,
  smJumpForward,
  smDoubleJumpFlip,
  smLandingImpact,
  smDashThunderclap,
  smDashBackslip,
  smDashAirCorkscrew,
  smDashZShunpo,
  smCombatRoll,
  smBrakeSkid,
  smTurn_180,
  smCrouchSlide,
  smWallKick,
  smWavedash,
  smFeintCancel,
  smFastFallCancel,
  smZWeaveBlitz,
}

/* ---- the player locomotion swap set (house clip names) ---- */
function rename(base: Clip, name: string): Clip {
  return { ...base, name }
}

export const SHADOW_Idle_CLIP: Clip = rename(smIdleCombat, 'idle')
export const SHADOW_CombatIdle_CLIP: Clip = rename(smIdleCombat, 'combatIdle')
export const SHADOW_Run_CLIP: Clip = rename(smRunForward, 'run')
export const SHADOW_Backpedal_CLIP: Clip = rename(smWalkRetreat, 'backpedal')
export const SHADOW_Jump_CLIP: Clip = rename(smJumpVertical, 'jump')
export const SHADOW_JumpLeap_CLIP: Clip = rename(smJumpForward, 'jumpLeap')
export const SHADOW_AirJump_CLIP: Clip = rename(smDoubleJumpFlip, 'airJump')
export const SHADOW_Land_CLIP: Clip = rename(smLandingImpact, 'land')
export const SHADOW_Brake_CLIP: Clip = rename(smBrakeSkid, 'brake')

export interface ShadowMetaEntry { refId: string; dur: number; window: { start: number; end: number }; hitstop: number; nContact: number; rootTravel: number }
export const SHADOW_META: Record<string, ShadowMetaEntry> = {
  shJab: { refId: 'punch_01_combo_jab', dur: 0.16, window: { start: 0.02, end: 0.13 }, hitstop: 0.05, nContact: 1, rootTravel: 2.154 },
  shCross: { refId: 'punch_02_combo_cross', dur: 0.175, window: { start: 0.02, end: 0.135 }, hitstop: 0.055, nContact: 1, rootTravel: 2.692 },
  shHook: { refId: 'punch_03_combo_fg_hook', dur: 0.24, window: { start: 0.06, end: 0.19 }, hitstop: 0.065, nContact: 1, rootTravel: 2.154 },
  shLiver: { refId: 'punch_04_combo_liver_blow', dur: 0.26, window: { start: 0.07, end: 0.2 }, hitstop: 0.075, nContact: 1, rootTravel: 3.769 },
  shDeathfist: { refId: 'punch_05_combo_deathfist', dur: 0.37, window: { start: 0.08, end: 0.21 }, hitstop: 0.105, nContact: 1, rootTravel: 8.077 },
  shLowHammer: { refId: 'punch_06_skill_low_hammer', dur: 0.255, window: { start: 0.02, end: 0.145 }, hitstop: 0.06, nContact: 1, rootTravel: 3.231 },
  shEwgf: { refId: 'punch_07_skill_ewgf_upper', dur: 0.265, window: { start: 0.06, end: 0.19 }, hitstop: 0.09, nContact: 1, rootTravel: 4.308 },
  shChainRush: { refId: 'punch_08_skill_chain_rush', dur: 0.345, window: { start: 0.02, end: 0.285 }, hitstop: 0.075, nContact: 4, rootTravel: 4.846 },
  shSlipDual: { refId: 'punch_09_skill_slip_dual', dur: 0.315, window: { start: 0.07, end: 0.2 }, hitstop: 0.08, nContact: 1, rootTravel: 1.615 },
  shSpinBackfist: { refId: 'punch_10_skill_spin_backfist', dur: 0.355, window: { start: 0.08, end: 0.27 }, hitstop: 0.095, nContact: 2, rootTravel: 3.231 },
  shFwdSpear: { refId: 'punch_11_arrow_fwd_spear', dur: 0.25, window: { start: 0.02, end: 0.14 }, hitstop: 0.07, nContact: 1, rootTravel: 4.308 },
  shBackEvade: { refId: 'punch_12_arrow_back_evade', dur: 0.235, window: { start: 0.02, end: 0.135 }, hitstop: 0.06, nContact: 1, rootTravel: 5.923 },
  shDownChin: { refId: 'punch_13_arrow_down_chin', dur: 0.25, window: { start: 0.02, end: 0.14 }, hitstop: 0.065, nContact: 1, rootTravel: 1.615 },
  shShoryu: { refId: 'punch_14_arrow_up_shoryu', dur: 0.34, window: { start: 0.065, end: 0.195 }, hitstop: 0.095, nContact: 1, rootTravel: 2.692 },
  shDfShoulder: { refId: 'punch_15_arrow_df_shoulder', dur: 0.27, window: { start: 0.07, end: 0.2 }, hitstop: 0.085, nContact: 1, rootTravel: 8.077 },
  shSuperman: { refId: 'punch_16_arrow_run_superman', dur: 0.34, window: { start: 0.075, end: 0.205 }, hitstop: 0.095, nContact: 1, rootTravel: 11.846 },
  shGaleJab: { refId: 'punch_17_dash_gale_jab', dur: 0.24, window: { start: 0.02, end: 0.135 }, hitstop: 0.06, nContact: 1, rootTravel: 11.846 },
  shDashHold: { refId: 'punch_18_dash_hold_lv1', dur: 0.355, window: { start: 0.09, end: 0.22 }, hitstop: 0.095, nContact: 1, rootTravel: 11.846 },
  shPowerDashMax: { refId: 'punch_19_power_dash_max', dur: 0.46, window: { start: 0.17, end: 0.3 }, hitstop: 0.125, nContact: 1, rootTravel: 13.462 },
  shLowSlide: { refId: 'punch_20_dash_low_slide', dur: 0.25, window: { start: 0.02, end: 0.135 }, hitstop: 0.07, nContact: 1, rootTravel: 12.385 },
  shAirSnapJab: { refId: 'punch_21_air_snap_jab', dur: 0.16, window: { start: 0.02, end: 0.13 }, hitstop: 0.05, nContact: 1, rootTravel: 1.077 },
  shAirFgHook: { refId: 'punch_22_air_fg_hook', dur: 0.24, window: { start: 0.06, end: 0.19 }, hitstop: 0.065, nContact: 1, rootTravel: 1.615 },
  shAirHammer: { refId: 'punch_23_air_double_hammer', dur: 0.265, window: { start: 0.065, end: 0.195 }, hitstop: 0.1, nContact: 1, rootTravel: 2.154 },
  shSkyUpper: { refId: 'punch_24_djump_sky_upper', dur: 0.32, window: { start: 0.065, end: 0.195 }, hitstop: 0.085, nContact: 1, rootTravel: 1.615 },
  shDiveDrill: { refId: 'punch_25_air_dive_drill', dur: 0.315, window: { start: 0.11, end: 0.24 }, hitstop: 0.095, nContact: 1, rootTravel: 12.385 },
  shAirBackfist: { refId: 'punch_26_air_back_backfist', dur: 0.235, window: { start: 0.02, end: 0.135 }, hitstop: 0.065, nContact: 1, rootTravel: 1.077 },
  shAirRush: { refId: 'punch_27_djump_air_rush', dur: 0.35, window: { start: 0.02, end: 0.285 }, hitstop: 0.09, nContact: 4, rootTravel: 3.231 },
  shAirDash: { refId: 'punch_28_djump_air_dash', dur: 0.39, window: { start: 0.125, end: 0.255 }, hitstop: 0.115, nContact: 1, rootTravel: 14.538 },
  shFrontThrust: { refId: 'kick_01_light_front_thrust', dur: 0.225, window: { start: 0.025, end: 0.155 }, hitstop: 0.055, nContact: 1, rootTravel: 0.538 },
  shStatureSweep: { refId: 'kick_02_light_stature_sweep', dur: 0.275, window: { start: 0.02, end: 0.225 }, hitstop: 0.055, nContact: 2, rootTravel: 1.077 },
  shFlamingo: { refId: 'kick_03_light_flamingo_roundhouse', dur: 0.29, window: { start: 0.025, end: 0.215 }, hitstop: 0.06, nContact: 2, rootTravel: 1.077 },
  shBlackWing: { refId: 'kick_04_heavy_air_black_wing', dur: 0.375, window: { start: 0.045, end: 0.25 }, hitstop: 0.085, nContact: 2, rootTravel: 4.308 },
  shBacklash: { refId: 'kick_05_heavy_backlash_360', dur: 0.415, window: { start: 0.115, end: 0.315 }, hitstop: 0.095, nContact: 2, rootTravel: 0.808 },
  shAxeCrescent: { refId: 'kick_06_heavy_axe_crescent', dur: 0.42, window: { start: 0.035, end: 0.3 }, hitstop: 0.095, nContact: 3, rootTravel: 0 },
  shUpFlashKick: { refId: 'kick_07_pos_up_flash_kick', dur: 0.36, window: { start: 0.075, end: 0.205 }, hitstop: 0.085, nContact: 1, rootTravel: 2.154 },
  shBackCounterThrust: { refId: 'kick_08_pos_back_counter_thrust', dur: 0.275, window: { start: 0.02, end: 0.145 }, hitstop: 0.07, nContact: 1, rootTravel: 5.385 },
  shMeteorHeel: { refId: 'kick_09_air_neutral_meteor_heel', dur: 0.305, window: { start: 0.085, end: 0.215 }, hitstop: 0.09, nContact: 1, rootTravel: 2.692 },
  shTornado540: { refId: 'kick_10_double_jump_tornado_540', dur: 0.415, window: { start: 0.075, end: 0.265 }, hitstop: 0.095, nContact: 2, rootTravel: 2.154 },
  shUpScissor: { refId: 'kick_11_double_jump_up_scissor', dur: 0.34, window: { start: 0.02, end: 0.265 }, hitstop: 0.09, nContact: 2, rootTravel: 2.154 },
  shDiveDrillKick: { refId: 'kick_12_air_dive_drill_kick', dur: 0.35, window: { start: 0.075, end: 0.26 }, hitstop: 0.1, nContact: 2, rootTravel: 14 },
  shDashSlashKick: { refId: 'kick_13_special_dash_slash_kick', dur: 0.465, window: { start: 0.16, end: 0.29 }, hitstop: 0.115, nContact: 1, rootTravel: 19.385 },
}
