import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ワンリキー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スマッシュパンチ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗する。" },
		},
		{
			name: { ja: "じごくぐるま" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765718 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765718 },
		},
	],
	rarity: "Common",
	dexId: [66],
}

export default card
