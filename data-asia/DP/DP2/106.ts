import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "コドラ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "てっこうせきを ほりだして たべる。 はがねの からだを ぶつけあって なわばりあらそいをする しゅうせい。" },
	stage: "Stage1",
	evolveFrom: { ja: "ココドラ" },
	level: 32,

	attacks: [
		{
			name: { ja: "じこしゅうふく" },
			cost: ["Metal"],
			effect: { ja: "自分のトラッシュの鋼エネルギーを1枚、自分につける。その後、自分のダメージカウンターを2個とる。" },
		},
		{
			name: { ja: "がちんこ" },
			damage: 50,
			cost: ["Metal", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699100,
				tcgplayer: 605860,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699100,
				tcgplayer: 605860,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [305],
}

export default card
