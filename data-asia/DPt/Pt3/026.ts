import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "アズマオウ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "トサキント" },
	level: 43,

	attacks: [
		{
			name: { ja: "つのでつらぬく" },
			damage: 90,
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、1回でもウラなら、このワザは失敗。" },
		},
		{
			name: { ja: "こらえる" },
			damage: 30,
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、ワザのダメージで自分の残りHPがなくなった場合、自分はきぜつせず、残りHPが「10」になる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677564,
				tcgplayer: 607428,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677564 },
		},
	],
	rarity: "Rare",
	dexId: [119],
}

export default card
