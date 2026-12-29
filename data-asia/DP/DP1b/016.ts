import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "チェリンボ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "しんかに ひつような えいようぶんが ちいさい たまに ためられている。とても あまくて おいしい らしい。" },
	stage: "Basic",
	level: 7,

	attacks: [
		{
			name: { ja: "ねむりごな" },
			cost: ["Grass"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "やどりぎのタネ" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手にダメージを与えたなら、自分のダメージカウンターを1個とる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Common",
	dexId: [420],
}

export default card
