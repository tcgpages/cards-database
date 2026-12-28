import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "リオル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "感情で 形が 変わる 波動を だしあって 仲間同士 コミュニケーションを とっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ワンツーパンチ" },
			damage: "10+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567928 },
		},
	],
	rarity: "None",
	dexId: [447],
}

export default card
