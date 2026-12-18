import { BirdMain } from "../objectScripts/bird.js";
import { PillarMain } from "../objectScripts/pillar.js";

export const canvas = document.getElementById('gameCanvas');
export const ctx = canvas.getContext('2d');
PillarMain()
BirdMain()
