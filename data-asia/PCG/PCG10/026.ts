import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "レアコイル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "コイル" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "じきコントロール" },
			effect: {
				ja: "このパワーは、自分の番に、自分のトラッシュに基本エネルギーがあるなら、1回使うことができる。自分の手札からカードを1枚選び出し、トラッシュする。その後、自分のトラッシュから、基本エネルギーを2枚まで選び出し、相手プレイヤーに見せてから、手札に加える（トラッシュしたカードを選ぶことはできない）。このポケモンが特殊状態なら、このパワーを使うことはできない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "マグネットフォース" },
			damage: "10×",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分の場のエネルギーの合計×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765701 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765701 },
		},
	],
	rarity: "Rare",
	dexId: [82],
}

export default card
