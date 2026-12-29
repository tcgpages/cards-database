import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "タテトプス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "たての化石" },
	level: 21,

	attacks: [
		{
			name: { ja: "こらえる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、ワザのダメージで自分の残りHPがなくなった場合、自分はきぜつせず、残りHPが「10」になる。" },
		},
		{
			name: { ja: "いわなだれ" },
			damage: 30,
			cost: ["Metal", "Colorless"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678656,
				tcgplayer: 607104,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678656,
				tcgplayer: 607104,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [410],
}

export default card
