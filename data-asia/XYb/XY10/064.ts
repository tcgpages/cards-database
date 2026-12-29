import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "チラーミィ" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "きれい好きな 性格の ポケモン。 尻尾を ほうきがわりに いつも 住処の ほこりを 払っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おそうじ" },
			cost: ["Colorless"],
			effect: { ja: "相手の場のポケモンについている「ポケモンのどうぐ」を1枚選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563006,
				tcgplayer: 602948,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563006 },
		},
	],
	rarity: "Common",
	dexId: [572],
}

export default card
