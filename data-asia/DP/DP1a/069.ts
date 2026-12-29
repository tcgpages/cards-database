import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ドサイドン" },
	illustrator: "Nakaoka",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],

	description: { ja: "いわを てのひらの あなに つめて きんにくの ちからで はっしゃする。まれに イシツブテを とばす。" },
	stage: "Stage2",
	evolveFrom: { ja: "サイドン" },
	level: 61,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "じわり" },
			effect: { ja: "自分の番に、このカードを手札から出してポケモンを進化させたとき、1回使える。相手の山札のカードを上から3枚トラッシュ。" },
		},
	],

	attacks: [
		{
			name: { ja: "がんせきほう" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "このワザは、相手の弱点・抵抗力に関係なく、ダメージを与える。次の自分の番、自分はワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{ type: "holo" },
	],
	rarity: "Holo Rare",
	dexId: [464],
}

export default card
