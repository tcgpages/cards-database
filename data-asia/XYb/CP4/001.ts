import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "スピアーEX" },
	illustrator: "hatachu",
	category: "Pokemon",
	hp: 160,
	types: ["Grass"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ダブルスクラップ" },
			cost: ["Colorless"],
			effect: { ja: "相手の場のポケモンについている「ポケモンのどうぐ」を2枚まで選び、トラッシュする。" },
		},
		{
			name: { ja: "ミサイルばり" },
			damage: "40×",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562678,
				tcgplayer: 605498,
			},
		},
	],
	rarity: "None",
	dexId: [15],
}

export default card
