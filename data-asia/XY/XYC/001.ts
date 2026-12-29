import { Card } from "../../../interfaces"
import Set from "../XYC"

const card: Card = {
	set: Set,
	name: { ja: "ヤンチャム" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "敵に なめられないよう がんばって にらみつけるが 効果は 薄い。 くわえた 葉っぱが トレードマーク。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶんなぐる" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563915,
				tcgplayer: 605135,
			},
		},
	],
	rarity: "None",
	dexId: [674],
}

export default card
