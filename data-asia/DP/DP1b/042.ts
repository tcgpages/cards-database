import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "コリンク" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "きけんを かんじると ぜんしんの たいもうが ひかる。あいてが めを くらませている あいだに にげる。" },
	stage: "Basic",
	level: 7,

	attacks: [
		{
			name: { ja: "スパーク" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Common",
	dexId: [403],
}

export default card
