import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "カビゴン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "カビが はえていても くさっていても だいじょうぶ。カビゴンの いぶくろは なんでも しょうか できるのだ。" },
	stage: "Basic",
	level: 35,

	attacks: [
		{
			name: { ja: "とおせんぼ" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
		{
			name: { ja: "ねころがる" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分をねむりにする。自分が「ゴンベ」から進化しているなら、、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [143],
}

export default card
