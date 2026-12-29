import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "アメモース" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "４枚の 羽で 浮かび上がり 前後 左右 自由自在に 飛び回る ことが できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "アメタマ" },

	attacks: [
		{
			name: { ja: "うずまきせんかい" },
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "エアスラッシュ" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563762,
				tcgplayer: 603772,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563762,
				tcgplayer: 603772,
			},
		},
	],
	rarity: "Common",
	dexId: [284],
}

export default card
