import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ドラピオン" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "スコルピ" },
	level: 44,

	attacks: [
		{
			name: { ja: "さそりがため" },
			damage: 10,
			cost: [],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。ウラなら、次の相手の番、相手はにげるができない。" },
		},
		{
			name: { ja: "クロスポイズン" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテ×20ダメージ。オモテが2回以上なら、相手をどくにする。" },
		},
		{
			name: { ja: "くつがえす" },
			damage: 60,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "相手の特殊エネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690624,
				tcgplayer: 608130,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690624,
				tcgplayer: 608130,
			},
		},
	],
	rarity: "Rare",
	dexId: [452],
}

export default card
