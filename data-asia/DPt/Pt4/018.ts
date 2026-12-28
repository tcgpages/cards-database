import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ポニータ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 40,
	types: ["Fire"],
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "かくせい" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から、自分から進化する「進化カード」を1枚選び、自分の上にのせ、進化させる。その後、山札を切る。" },
		},
		{
			name: { ja: "かえん" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676151,
				tcgplayer: 607706,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676151,
				tcgplayer: 607706,
			},
		},
	],
	rarity: "Common",
	dexId: [77],
}

export default card
