import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "コドラ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "縄張り 争いのため コドラが 鋼の体を ぶつけあうと 文字通り 火花が 飛び散るのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ココドラ" },

	attacks: [
		{
			name: { ja: "メタルクロー" },
			damage: 20,
			cost: ["Metal"],
		},
		{
			name: { ja: "アイアンヘッド" },
			damage: "50×",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567561,
				tcgplayer: 602742,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567561,
				tcgplayer: 602742,
			},
		},
	],
	rarity: "Common",
	dexId: [305],
}

export default card
