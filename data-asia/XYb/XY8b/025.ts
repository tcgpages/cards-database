import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ジバコイル" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 140,
	types: ["Lightning"],

	description: { ja: "特殊な 磁場の 影響で レアコイルが 進化した。 ３つの ユニットから 磁力を 出す。" },
	stage: "Stage2",
	evolveFrom: { ja: "レアコイル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "マグネサーキット" },
			effect: { ja: "自分の手札から雷エネルギーを1枚選び、自分のポケモンにつける。この特性は、自分の番に何回でも使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "サンダーブラスト" },
			damage: 100,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンについている雷エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563408,
				tcgplayer: 604090,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563408 },
		},
	],
	rarity: "Rare",
	dexId: [462],
}

export default card
