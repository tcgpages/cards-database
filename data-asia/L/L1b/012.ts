import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ロコン" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],

	description: { ja: "じぶんより つよい あいてに おそわれると キズついた ふりをして まどわせ そのすきに にげてしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こがす" },
			cost: ["Fire"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをやけどにする。" },
		},
		{
			name: { ja: "ひのこ" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンについている炎エネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670005,
				tcgplayer: 608247,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670005 },
		},
	],
	rarity: "Common",
	dexId: [37],
}

export default card
