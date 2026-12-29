import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "バシャーモ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],
	stage: "Stage2",
	evolveFrom: { ja: "ワカシャモ" },
	level: 59,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "バーニングブレス" },
			effect: { ja: "自分の番に1回使える。相手のバトルポケモン1匹をやけどにする。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "わしづかみ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
		{
			name: { ja: "ほのおのうず" },
			damage: 100,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分のエネルギーを2個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678604,
				tcgplayer: 607051,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678604,
				tcgplayer: 607051,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [257],
}

export default card
