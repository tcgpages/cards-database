import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "プロトーガ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "化石から 復活した ポケモン。 達者に 泳いで 深さ １０００メートルまで 潜っていた。" },
	stage: "RESTORED",
	evolveFrom: { ja: "ふたの化石" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "たいこのよびごえ" },
			effect: { ja: "この特性は、このカードがトラッシュにあるなら、自分の番に1回使える。このカードを、自分の山札の下にもどす。" },
		},
	],

	attacks: [
		{
			name: { ja: "たたきつける" },
			damage: "30×",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567533,
				tcgplayer: 602779,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567533,
				tcgplayer: 602779,
			},
		},
	],
	rarity: "Common",
	dexId: [564],
}

export default card
