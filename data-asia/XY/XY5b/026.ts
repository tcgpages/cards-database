import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "トドゼルガ" },
	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],

	description: { ja: "たくましい キバで 流氷を 粉砕する。 分厚い 脂肪が 敵の 攻撃を 跳ね返す。" },
	stage: "Stage2",
	evolveFrom: { ja: "トドグラー" },

	attacks: [
		{
			name: { ja: "つきくずす" },
			damage: 50,
			cost: ["Water", "Colorless"],
			effect: { ja: "のぞむなら、場に出ているスタジアムをトラッシュしてよい。" },
		},
		{
			name: { ja: "ひょうけつスプラッシュ" },
			damage: "70+",
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが闘タイプなら、70ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563780,
				tcgplayer: 603799,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563780,
				tcgplayer: 603799,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [365],
}

export default card
