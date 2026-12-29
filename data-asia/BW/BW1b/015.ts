import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ヒヤッキー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "しっぽから 高圧の 水を 発射すると コンクリートの 壁も 破壊する 威力。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒヤップ" },

	attacks: [
		{
			name: { ja: "ねっとう" },
			damage: 20,
			cost: ["Water"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
		{
			name: { ja: "みだれひっかき" },
			damage: "40×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569933,
				tcgplayer: 600885,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569933,
				tcgplayer: 600885,
			},
		},
	],
	rarity: "Common",
	dexId: [516],
}

export default card
