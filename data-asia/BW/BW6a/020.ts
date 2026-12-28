import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "デリバード" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "１日中 エサを 運ぶ。 山で 遭難した 人がいると エサを わけあたえ 助けている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "プレゼント" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札から好きなカードを1枚選び、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "こごえるかぜ" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568558,
				tcgplayer: 601554,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568558,
				tcgplayer: 601554,
			},
		},
	],
	rarity: "Common",
	dexId: [225],
}

export default card
