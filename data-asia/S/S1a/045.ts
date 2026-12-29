import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ガメノデス" },
	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "７匹の カメテテが １匹分の 体を つくっている。 頭が 手足に 命令する 仕組み。" },
	stage: "Stage1",
	evolveFrom: { ja: "カメテテ" },

	attacks: [
		{
			name: { ja: "いわとばし" },
			damage: 50,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力を計算しない。" },
		},
		{
			name: { ja: "ハンドプレス" },
			damage: "80+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分の手札の枚数が、相手の手札の枚数より多いなら、80ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570228 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [689],
}

export default card
