import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],
	stage: "Basic",
	level: 17,

	attacks: [
		{
			name: { ja: "ピカボール" },
			damage: 10,
			cost: ["Lightning"],
		},
		{
			name: { ja: "メガショット" },
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "自分の雷エネルギーをすべてトラッシュし、相手のポケモン1匹に40ダメージ。" },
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
				cardmarket: 676164,
				tcgplayer: 607704,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676164 },
		},
	],
	rarity: "Common",
	dexId: [25],
}

export default card
