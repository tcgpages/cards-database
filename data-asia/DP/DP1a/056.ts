import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ヨマワル" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "どこまでも えものを おいつづける しゅうねんぶかい せいかくだが あさひが のぼると あきらめる。" },
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "かなしばり" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のワザを1つ選ぶ。次の相手の番、その相手は、そのワザを使えない。" },
		},
		{
			name: { ja: "ナイトヘッド" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+10" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Common",
	dexId: [355],
}

export default card
