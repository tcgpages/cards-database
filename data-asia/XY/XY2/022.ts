import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ラブカス" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "暖かい 海に 生息する。 ラブカスを 見つけた カップルは 永遠の 愛が 続くという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ハートウインク" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番のはじめに、相手は山札を引けない。" },
		},
		{
			name: { ja: "スパイクドロー" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "自分の山札を1枚引く。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564325,
				tcgplayer: 603368,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564325 },
		},
	],
	rarity: "Common",
	dexId: [370],
}

export default card
