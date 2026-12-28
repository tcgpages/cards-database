import { Card } from "../../../interfaces"
import Set from "../Ran"

const card: Card = {
	set: Set,
	name: { ja: "ヒードラン" },
	illustrator: "Ransen! PokémonScramble",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],
	stage: "Basic",
	level: 60,

	attacks: [
		{
			name: { ja: "ヒートボイラー" },
			damage: "60+",
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手が水ポケモンなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675945 },
		},
	],
	rarity: "None",
	dexId: [485],
}

export default card
