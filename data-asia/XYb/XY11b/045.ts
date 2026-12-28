import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ペルシアン" },
	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "しなやかな 筋肉の おかげで 足音ひとつ 立てずに 歩ける。 獲物を 狩るときは 一瞬。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニャース" },

	attacks: [
		{
			name: { ja: "しゅうげき" },
			damage: "30+",
			cost: ["Colorless"],
			effect: { ja: "この番、このポケモンが「ニャース」から進化していたなら、30ダメージを追加。" },
		},
		{
			name: { ja: "みだれひっかき" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562604,
				tcgplayer: 603304,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562604,
				tcgplayer: 603304,
			},
		},
	],
	rarity: "Common",
	dexId: [53],
}

export default card
