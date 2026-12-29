import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ボスゴドラ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 140,
	types: ["Metal"],

	description: { ja: "山を まるごと 縄張りに する。 キズが 多い ボスゴドラほど 戦っているので 侮れない。" },
	stage: "Stage2",
	evolveFrom: { ja: "コドラ" },

	attacks: [
		{
			name: { ja: "なぐりとばす" },
			damage: 50,
			cost: ["Metal", "Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "だいちのはどう" },
			damage: 80,
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "おたがいのベンチポケモン全員にも、それぞれ20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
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
				cardmarket: 567562,
				tcgplayer: 602704,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567562,
				tcgplayer: 602704,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [306],
}

export default card
