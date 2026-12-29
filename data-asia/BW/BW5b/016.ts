import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ライボルト" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "たてがみから 放電している。 頭上に 雷雲を 作り 稲妻を 落として 攻撃する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラクライ" },

	attacks: [
		{
			name: { ja: "エナジークラッシュ" },
			damage: "20×",
			cost: ["Lightning"],
			effect: { ja: "相手の場のポケモンについているエネルギーの合計×20ダメージ。" },
		},
		{
			name: { ja: "フラッシュインパクト" },
			damage: 80,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "自分のポケモンを1匹選び、そのポケモンにも20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569090,
				tcgplayer: 601538,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569090 },
		},
	],
	rarity: "Uncommon",
	dexId: [310],
}

export default card
