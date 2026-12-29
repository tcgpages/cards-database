import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ミルタンク" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "こどもが うまれたときに しぼられた ミルクには いつもより えいようが たっぷり つまっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "モーモーしぼり" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の「モーモーミルク」を1枚、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "のしかかり" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670055,
				tcgplayer: 608297,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670055,
				tcgplayer: 608368,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [241],
}

export default card
