import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "サマヨール" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "からだの なかみは くうどうに なっていて のぞきこんだ あいてを すいこんでしまうと いわれている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヨマワル" },
	level: 38,

	attacks: [
		{
			name: { ja: "さまよう" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のポケモン全員に、ダメージカウンターを、それぞれ2個ずつのせる。ウラなら、自分のポケモン1匹に、ダメージカウンターを2個のせる。" },
		},
		{
			name: { ja: "じゅうりょくは" },
			damage: 30,
			cost: ["Psychic", "Psychic"],
			effect: { ja: "相手のベンチの、にげるエネルギーのないポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [356],
}

export default card
