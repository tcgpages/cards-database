import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ワシボン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "強い 相手にも 見境なく 戦いを 挑む。 戦いを 繰り返す ことで 強くなるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とつげき" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562605,
				tcgplayer: 603308,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562605 },
		},
	],
	rarity: "Common",
	dexId: [627],
}

export default card
