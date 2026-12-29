import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "カイリキー" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "ゴーリキー" },

	attacks: [
		{
			name: { ja: "かわらわり" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "このワザは、相手の抵抗力・すべての効果に関係なく、ダメージを与える。" },
		},
		{
			name: { ja: "クロスチョップ" },
			damage: "60+",
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784059 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784059 },
		},
	],
	rarity: "Holo Rare",
	dexId: [68],
}

export default card
