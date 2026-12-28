import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "サンドパン" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "すごい いきおいで じめんをほると トゲや ツメが おれてしまうが つぎのひには はえそろっている。" },
	stage: "Stage1",
	evolveFrom: { ja: "サンド" },

	attacks: [
		{
			name: { ja: "どくばり" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
		{
			name: { ja: "みだれひっかき" },
			damage: "30×",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670039,
				tcgplayer: 608281,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670039,
				tcgplayer: 608352,
			},
		},
	],
	rarity: "Rare",
	dexId: [28],
}

export default card
