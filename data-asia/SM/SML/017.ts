import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ナマコブシ" },
	illustrator: "OOYAMA",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "ナマコブシ投げ という 文化は 打ち上げられた ナマコブシを 海に 投げ返す 習慣が 始まり。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を1枚引く。" },
		},
		{
			name: { ja: "みずかけ" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564711 },
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [771],
}

export default card
