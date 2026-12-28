import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ペルシアン" },
	illustrator: "NC Empire",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "気性が 激しく 尻尾を まっすぐ 立てたら 要注意。 とびかかって 噛みつく 前触れだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニャース" },

	attacks: [
		{
			name: { ja: "みだれひっかき" },
			damage: "50×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×50ダメージ。" },
		},
		{
			name: { ja: "スラッシュクロー" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801335,
				tcgplayer: 630246,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [53],
}

export default card
