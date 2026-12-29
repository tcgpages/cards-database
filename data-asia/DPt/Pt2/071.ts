import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ビブラーバ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ナックラー" },
	level: 36,

	attacks: [
		{
			name: { ja: "エネタイフーン" },
			damage: "20×",
			cost: ["Colorless"],
			effect: { ja: "相手のトラッシュのエネルギーの枚数×20ダメージ。その後、そのエネルギーをすべて相手の山札にもどし、切る。" },
		},
		{
			name: { ja: "でんこうせっか" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678151,
				tcgplayer: 607224,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678151,
				tcgplayer: 607224,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [329],
}

export default card
