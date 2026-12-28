import { Card } from "../../../interfaces"
import Set from "../SMA"

const card: Card = {
	set: Set,
	name: { ja: "コータス" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "石炭が エネルギーの 源。 コータスの 棲んでいる 山には 多くの 石炭が 眠っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こがす" },
			cost: ["Fire"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
		{
			name: { ja: "のしかかり" },
			damage: 50,
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 565160,
				tcgplayer: 597565,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [324],
}

export default card
