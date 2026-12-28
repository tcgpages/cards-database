import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ラクライ" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],
	stage: "Basic",
	level: 22,

	attacks: [
		{
			name: { ja: "エレキック" },
			damage: 10,
			cost: ["Lightning"],
		},
		{
			name: { ja: "でんげき" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676167,
				tcgplayer: 607672,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676167,
				tcgplayer: 607672,
			},
		},
	],
	rarity: "Common",
	dexId: [309],
}

export default card
