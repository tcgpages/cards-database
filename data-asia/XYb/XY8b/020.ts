import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "エンペルト" },
	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "クチバシから 伸びている ３本の ツノは 強さの 象徴。 リーダーが 一番 大きい。" },
	stage: "Stage2",
	evolveFrom: { ja: "ポッタイシ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "けだかきとうし" },
			effect: { ja: "このポケモンがいるかぎり、自分のたねポケモンが使うワザの、相手のバトルポケモンへのダメージは、「 20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ハイドロスプラッシュ" },
			damage: 70,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563403,
				tcgplayer: 604074,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563403 },
		},
	],
	rarity: "Rare",
	dexId: [395],
}

export default card
