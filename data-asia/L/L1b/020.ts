import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ニョロボン" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "きんにくを すべて つかった ダイナミックな およぎが とくいだが なぜか ちじょうで せいかつする。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニョロゾ" },

	attacks: [
		{
			name: { ja: "つきとおす" },
			damage: 40,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "ばくれつパンチ" },
			damage: "60+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加し、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670013,
				tcgplayer: 608255,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670013,
				tcgplayer: 608326,
			},
		},
	],
	rarity: "Rare",
	dexId: [62],
}

export default card
