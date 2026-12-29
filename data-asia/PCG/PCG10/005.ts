import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ユレイドル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "リリーラ" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "しんかのまねき" },
			effect: {
				ja: "このパワーは、自分の番に、このカードを手札から出して、自分のポケモンを進化させたとき、1回使うことができる。自分の山札から、「ポケモンのカード」を3枚まで選び出し、相手プレイヤーに見せてから、手札に加える。その後、その山札を切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ポイズンサークル" },
			damage: 50,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "相手をどくにする。次の相手の番、このワザを受けた相手はにげるができない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765680 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765680 },
		},
	],
	rarity: "Rare",
	dexId: [346],
}

export default card
