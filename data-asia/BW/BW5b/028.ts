import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ガントル" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "体内に 収まりきらず 漏れ出した エネルギーが かたまり オレンジ色の 結晶になった。" },
	stage: "Stage1",
	evolveFrom: { ja: "ダンゴロ" },

	attacks: [
		{
			name: { ja: "れんぞくいわなげ" },
			damage: "30×",
			cost: ["Fighting"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数×30ダメージ。" },
		},
		{
			name: { ja: "じしん" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569102,
				tcgplayer: 601491,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569102 },
		},
	],
	rarity: "Common",
	dexId: [525],
}

export default card
