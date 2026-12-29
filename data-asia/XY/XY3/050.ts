import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ハリテヤマ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "両足で 地面を 踏み鳴らして パワーを ためる。 張り手 １発で １０トン トラックを 吹っ飛ばす。" },
	stage: "Stage1",
	evolveFrom: { ja: "マクノシタ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "あついしぼう" },
			effect: { ja: "このポケモンが、相手の炎または水ポケモンから受けるワザのダメージは、「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ロケットはりて" },
			damage: 80,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564105,
				tcgplayer: 603473,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564105 },
		},
	],
	rarity: "Uncommon",
	dexId: [297],
}

export default card
