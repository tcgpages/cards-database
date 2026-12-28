import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "バクーダ" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ドンメル" },
	level: 49,

	attacks: [
		{
			name: { ja: "うつりび" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分のベンチポケモンの炎エネルギーを1個、自分につけ替えてよい。" },
		},
		{
			name: { ja: "ボルカニクラッシュ" },
			damage: 100,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、ウラの数ぶんのカードを、自分の山札の上からトラッシュ。相手の場に水ポケモンがいるなら、この効果はなくなる。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677554,
				tcgplayer: 607414,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677554 },
		},
	],
	rarity: "Rare",
	dexId: [323],
}

export default card
