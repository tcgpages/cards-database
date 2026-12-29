import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "エネコロロ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "エネコ" },
	level: 53,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "パワーサーキュレート" },
			effect: {
				ja: "自分の番に1回使える。自分のトラッシュの基本エネルギーを2枚まで選び、相手プレイヤーに見せる。その後、それらのカードを好きな順番にして山札の上にもどし、このポケモンにダメージカウンターを2個のせる。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "パワーヒール" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージを追加。その後、自分のダメージカウンターを2個とる。" },
		},
		{
			name: { ja: "うしろげり" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678676,
				tcgplayer: 607052,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678676,
				tcgplayer: 607052,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [301],
}

export default card
