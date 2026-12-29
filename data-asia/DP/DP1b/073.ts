import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "アサナン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],

	description: { ja: "1にち 1こだけ きのみを たべる。くうふくに たえることで こころが とぎすまされていく。" },
	stage: "Basic",
	level: 19,

	attacks: [
		{
			name: { ja: "みきり" },
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザによるダメージや効果を受けない。" },
		},
		{
			name: { ja: "ヨガのポーズ" },
			damage: "10+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のダメージカウンター×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Common",
	dexId: [307],
}

export default card
