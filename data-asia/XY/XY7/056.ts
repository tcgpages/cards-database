import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "エルフーン" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "どんなに 細い すきまでも 風のように 潜り抜けてしまう。 白い 毛玉を 残していく。" },
	stage: "Stage1",
	evolveFrom: { ja: "モンメン" },

	attacks: [
		{
			name: { ja: "かぜのいたずら" },
			cost: ["Fairy"],
			effect: { ja: "自分のベンチポケモンを1匹選び、のっているダメカンをすべて、相手のバトルポケモンにのせ替える。" },
		},
		{
			name: { ja: "ころがりタックル" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563568,
				tcgplayer: 603993,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563568,
				tcgplayer: 603993,
			},
		},
	],
	rarity: "Common",
	dexId: [547],
}

export default card
