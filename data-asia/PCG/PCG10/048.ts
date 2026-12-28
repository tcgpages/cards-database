import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "アサナン" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 40,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねんりき" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "クロスチョップ" },
			damage: "10+",
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765723 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765723 },
		},
	],
	rarity: "Common",
	dexId: [307],
}

export default card
