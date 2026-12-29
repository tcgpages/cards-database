import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "イシツブテ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "やまみちに おおく せいそくする。 からだの はんぶんを じめんに うめ とざんしゃの ようすを みている。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "いしをなげる" },
			cost: ["Fighting"],
			effect: { ja: "相手のベンチポケモン2匹に、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+10" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699070,
				tcgplayer: 605764,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699070,
				tcgplayer: 605764,
			},
		},
	],
	rarity: "Common",
	dexId: [74],
}

export default card
