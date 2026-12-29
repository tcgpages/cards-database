import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "キレイハナ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "大雨の 季節が 終わると 暖かい 日差しに 誘われた キレイハナが 踊りはじめる。" },
	stage: "Stage2",
	evolveFrom: { ja: "クサイハナ" },

	attacks: [
		{
			name: { ja: "くさむすび" },
			damage: "10+",
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンのにげるために必要なエネルギーの数×20ダメージを追加。" },
		},
		{
			name: { ja: "はなびらのまい" },
			damage: "50×",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×50ダメージ。このポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568540,
				tcgplayer: 601594,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568540,
				tcgplayer: 601594,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [182],
}

export default card
