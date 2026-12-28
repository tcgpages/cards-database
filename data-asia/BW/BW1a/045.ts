import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "チラチーノ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "白い 体毛は 特別な 脂で コーティングされているので 敵の 攻撃を 受け流すのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "チラーミィ" },

	attacks: [
		{
			name: { ja: "スイープビンタ" },
			damage: "20×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
		{
			name: { ja: "ともだちのわ" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモンの数×20ダメージ。" },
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
				cardmarket: 570035,
				tcgplayer: 600794,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570035,
				tcgplayer: 600794,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [573],
}

export default card
