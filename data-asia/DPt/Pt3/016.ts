import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ヌケニン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ツチニン" },
	level: 40,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ふしぎなから" },
			effect: { ja: "このポケモンは、ポケパワーまたはポケボディーを持っている相手のポケモンから、ワザのダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "きずにつきさす" },
			cost: ["Colorless"],
			effect: { ja: "ダメージカウンターがのっている相手のポケモン1匹に、30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677541,
				tcgplayer: 607429,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677541 },
		},
	],
	rarity: "Rare",
	dexId: [292],
}

export default card
