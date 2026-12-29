import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "オコリザル" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "マンキー" },
	level: 45,

	attacks: [
		{
			name: { ja: "マウントドロップ" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手の山札のカードを上から1枚トラッシュ。トラッシュしたカードがポケモンなら、そのポケモンに書いてあるHPと同じダメージを、相手に与える。" },
		},
		{
			name: { ja: "かわらわり" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "このワザは、相手の抵抗力・すべての効果に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677606,
				tcgplayer: 607426,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677606 },
		},
	],
	rarity: "Rare",
	dexId: [57],
}

export default card
