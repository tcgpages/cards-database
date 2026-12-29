import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "エイパム" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "てを のばしても とどかない えだに はえる くだものを しっぽで とる。 ほんものの うでよりも きよう。" },
	stage: "Basic",
	level: 17,

	attacks: [
		{
			name: { ja: "しっぽではたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "すてさる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、20ダメージ。ダメージを与える前に、そのポケモンについている「ポケモンのどうぐ」を、すべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699084,
				tcgplayer: 605780,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699084,
				tcgplayer: 605780,
			},
		},
	],
	rarity: "Common",
	dexId: [190],
}

export default card
