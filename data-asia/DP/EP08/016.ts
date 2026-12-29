import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ポッタイシ" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "つばさの いちげきは きょうれつ。たいぼくも ボキリと おれるほどだ。こおりの うみで えものを さがす。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポッチャマ" },
	level: "24",

	attacks: [
		{
			name: { ja: "こおりのやいば" },
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、30ダメージ。" },
		},
		{
			name: { ja: "オーバーウェーブ" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690697,
				tcgplayer: 609366,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690697,
				tcgplayer: 609366,
			},
		},
	],
	rarity: "None",
	dexId: [394],
}

export default card
