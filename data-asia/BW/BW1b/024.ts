import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "シンボラー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "古代都市の 守り神だった。 縄張りに 侵入した 敵を サイコパワーで 攻撃する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "リフレクター" },
			cost: ["Psychic"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-40」される。" },
		},
		{
			name: { ja: "テレキネシス" },
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモンを1匹選び、50ダメージ。このワザのダメージは弱点・抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569958,
				tcgplayer: 600884,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569958,
				tcgplayer: 600884,
			},
		},
	],
	rarity: "Common",
	dexId: [561],
}

export default card
