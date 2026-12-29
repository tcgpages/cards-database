import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "ペリッパー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "おおきな クチバシを うみに いれて ひとすくいすると エサが たくさん はいっているという すんぽうだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "キャモメ" },
	level: 45,

	attacks: [
		{
			name: { ja: "がぶのみ" },
			cost: [],
			effect: { ja: "自分の手札から、水の基本エネルギーを2枚まで選び、自分につける。その後、つけたエネルギーの枚数×2個ぶんのダメージカウンターを、自分からとる。" },
		},
		{
			name: { ja: "ジェットリターン" },
			damage: "30×",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "自分のエネルギーの枚数×30ダメージ。その後、自分のエネルギーをすべて山札にもどし、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698612,
				tcgplayer: 606862,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698612,
				tcgplayer: 606862,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [279],
}

export default card
