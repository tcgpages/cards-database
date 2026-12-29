import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "イノムー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "ウリムー" },
	level: 34,

	attacks: [
		{
			name: { ja: "はっぷん" },
			damage: "20+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージを追加。その後、自分のダメージカウンターを4個とる。" },
		},
		{
			name: { ja: "かけぬける" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690614,
				tcgplayer: 608198,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690614,
				tcgplayer: 608198,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [221],
}

export default card
