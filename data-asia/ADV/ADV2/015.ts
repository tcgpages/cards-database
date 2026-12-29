import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "ゴルダック" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "コダック" },

	attacks: [
		{
			name: { ja: "スペシャルブロー" },
			damage: "30+",
			cost: ["Water", "Psychic"],
			effect: { ja: "相手に特殊エネルギーがついているなら、40ダメージを追加" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784389,
				tcgplayer: 613548,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784389,
				tcgplayer: 613548,
			},
		},
	],
	rarity: "Rare",
	dexId: [55],
}

export default card
