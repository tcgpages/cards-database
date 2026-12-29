import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "マタドガス" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "どちらかが ふくらむと かたほうは しぼむ ふたごの ドガース。 いつも たいないの どくガスを まぜている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドガース" },

	attacks: [
		{
			name: { ja: "どくのいき" },
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
		{
			name: { ja: "ちょうばくはつ" },
			damage: 90,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにも90ダメージ。このポケモンへのダメージは、弱点の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669950,
				tcgplayer: 608039,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669950 },
		},
	],
	rarity: "Rare",
	dexId: [110],
}

export default card
