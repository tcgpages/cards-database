import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ラッキー" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "しあわせを はこぶと いわれている。 きずついた ひとに タマゴを わけてあげる やさしい ポケモン。" },
	stage: "Basic",
	level: 31,

	attacks: [
		{
			name: { ja: "まるまる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザによるダメージを受けない。" },
		},
		{
			name: { ja: "すてみタックル" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分にも60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699081,
				tcgplayer: 605776,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699081,
				tcgplayer: 605776,
			},
		},
	],
	rarity: "Common",
	dexId: [113],
}

export default card
