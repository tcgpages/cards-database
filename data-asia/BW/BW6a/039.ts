import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "コジョンド" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "両手の 体毛を ムチのように 使いこなし 連続攻撃を はじめると だれにも 止められない。" },
	stage: "Stage1",
	evolveFrom: { ja: "コジョフー" },

	attacks: [
		{
			name: { ja: "はたきおとす" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選び、トラッシュする。" },
		},
		{
			name: { ja: "ダブルウィップ" },
			damage: "70×",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×70ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568687,
				tcgplayer: 601562,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568687,
				tcgplayer: 601562,
			},
		},
	],
	rarity: "Common",
	dexId: [620],
}

export default card
