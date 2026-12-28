import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "フワンテ" },
	illustrator: "kodama",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "魂の 道標と いわれる。 フワンテを 持っていた 子供は 突然 消えて いなくなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いたみをうつす" },
			cost: ["Colorless"],
			effect: { ja: "自分の場のポケモンにのっているダメカンを1個選び、相手の場のポケモンにのせ替える。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562641,
				tcgplayer: 603218,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562641 },
		},
	],
	rarity: "Common",
	dexId: [425],
}

export default card
