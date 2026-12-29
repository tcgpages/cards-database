import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ドダイトス" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "ハヤシガメ" },
	level: 47,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "たいようのうた" },
			effect: {
				ja: "自分の番に、このカードを手札から出してポケモンを進化させたとき、1回使える。自分の場の草ポケモンを好きなだけ選ぶ。自分の山札から、選んだポケモンから進化する進化カードをそれぞれ1枚ずつ選び、進化させる。その後、山札を切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "げきとつ" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分にも20ダメージ。相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
		{
			name: { ja: "だいちをゆらす" },
			damage: 80,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、相手プレイヤーは、手札から「たねポケモン」をベンチに出すとき、そのポケモンにダメージカウンターを2個のせる。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690618,
				tcgplayer: 608230,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690618,
				tcgplayer: 608230,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [389],
}

export default card
