import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "カイオーガ" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "おおあめを ふらせる のうりょくで うみを ひろげたと いわれている。 かいこうの そこで ねむっていた。" },
	stage: "Basic",
	level: 47,

	attacks: [
		{
			name: { ja: "あめふらし" },
			cost: [],
			effect: { ja: "自分の手札の水の基本エネルギーを2枚まで選び、自分のポケモン1匹につける。" },
		},
		{
			name: { ja: "ハイタイド" },
			damage: 60,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "自分の水エネルギーを2個トラッシュし、相手のベンチポケモン全員にも、それぞれ20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698476,
				tcgplayer: 606906,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698476,
				tcgplayer: 606906,
			},
		},
	],
	rarity: "Rare",
	dexId: [382],
}

export default card
