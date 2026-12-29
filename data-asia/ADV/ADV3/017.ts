import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "ナマズン" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ドジョッチ" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "もぐる" },
			effect: { ja: "このポケモンは、ベンチにいるかぎり、ワザによるダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "なみのり" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "マグニチュード" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "おたがいのベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784337 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784337 },
		},
	],
	rarity: "Rare",
	dexId: [340],
}

export default card
