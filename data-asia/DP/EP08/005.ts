import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ヒポポタス" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "ぜんしんに すなを まとうことで ばいきんから からだを まもる。みずに ぬれることが にがて。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すなつぶ" },
			damage: "10+",
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
		{
			name: { ja: "すてみタックル" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690686,
				tcgplayer: 609355,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690686,
				tcgplayer: 609355,
			},
		},
	],
	rarity: "None",
	dexId: [449],
}

export default card
