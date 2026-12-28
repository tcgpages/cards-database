import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "カバルドン" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "ちょっけい ２メートルの おおぐち。 じどうしゃを ペシャンコに つぶしてしまう はかいりょくだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒポポタス" },
	level: "44",

	attacks: [
		{
			name: { ja: "すなをすいこむ" },
			damage: 20,
			cost: [],
			effect: { ja: "自分のトラッシュの闘エネルギーを1枚、自分につける。" },
		},
		{
			name: { ja: "サンドインパクト" },
			damage: "50+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分の闘エネルギーの数ぶんコインを投げ、オモテ×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690687,
				tcgplayer: 609356,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690687,
				tcgplayer: 609356,
			},
		},
	],
	rarity: "None",
	dexId: [450],
}

export default card
