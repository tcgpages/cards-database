import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ボスゴドラ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 110,
	types: ["Metal"],
	stage: "Stage2",
	evolveFrom: { ja: "コドラ" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "やまならし" },
			effect: {
				ja: "このパワーは、自分の番に1回使うことができる。自分の山札の上からカードを5枚見て、好きな順番に入れ替え、その山札の上にもどす。このポケモンが特殊状態なら、このパワーを使うことはできない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "メタルクロー" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "かきみだす" },
			damage: 70,
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "相手の山札の上からカードを1枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765740 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765740 },
		},
	],
	rarity: "Rare",
	dexId: [306],
}

export default card
