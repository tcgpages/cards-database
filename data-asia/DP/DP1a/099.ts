import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ビーダル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "かわを きのみきや どろの ダムで せきとめて すみかを つくる。はたらきものとして しられている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビッパ" },
	level: 26,

	attacks: [
		{
			name: { ja: "ねむる" },
			cost: ["Colorless"],
			effect: { ja: "自分の特殊状態をすべて回復し、自分のダメージカウンターを4個とる。その後、自分をねむりにする。" },
		},
		{
			name: { ja: "とっしん" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [400],
}

export default card
